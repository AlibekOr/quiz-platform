"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import type { ActionResult } from "@/lib/action-result";
import {
  finalizeAttempt,
  finalizeExpiredAttempts,
  lockAttempt,
} from "@/lib/attempts";
import { requireStudent } from "@/lib/auth/guards";
import { db } from "@/lib/db";
import { isWithinDeadline, shuffle } from "@/lib/grading";
import { tabLeaveOutcome } from "@/lib/tests/integrity";
import { attemptDeadline, openTestWhere } from "@/lib/tests/schedule";
import { msg } from "@/lib/i18n/locale";

const idSchema = z.string().min(1).max(64);

export async function startAttempt(testId: string): Promise<ActionResult> {
  const student = await requireStudent();
  const id = idSchema.parse(testId);
  if (!student.groupId)
    return {
      ok: false,
      error: msg("Siz hech qaysi guruhga biriktirilmagansiz"),
    };
  const groupId = student.groupId;

  await finalizeExpiredAttempts({ testId: id, userId: student.id });

  const result = await db.$transaction(async (tx) => {
    // Bir user+test uchun parallel boshlashlar navbatga turadi: isFirst va "bitta IN_PROGRESS" kafolatlanadi
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${`attempt:${student.id}:${id}`}))`;

    const now = new Date();
    const test = await tx.test.findFirst({
      where: {
        id,
        groups: { some: { id: groupId } },
        ...openTestWhere(now),
      },
      select: {
        durationMin: true,
        endsAt: true,
        allowRetake: true,
        shuffleQuestions: true,
        shuffleOptions: true,
        questions: { orderBy: { order: "asc" }, select: { id: true } },
      },
    });
    if (!test || test.questions.length === 0)
      return {
        ok: false,
        error: msg("Test topilmadi yoki hozir ochiq emas"),
      } as const;

    const attempts = await tx.attempt.findMany({
      where: { userId: student.id, testId: id },
      select: { id: true, status: true },
    });
    if (attempts.some((a) => a.status === "IN_PROGRESS"))
      return { ok: true } as const;
    if (attempts.length > 0 && !test.allowRetake)
      return {
        ok: false,
        error: msg("Bu testni qayta ishlab bo'lmaydi"),
      } as const;

    const ids = test.questions.map((q) => q.id);
    await tx.attempt.create({
      data: {
        userId: student.id,
        testId: id,
        isFirst: attempts.length === 0,
        startedAt: now,
        // Test yopilishiga oz qolgan bo'lsa, urinish ham yopilish vaqtida tugaydi
        deadlineAt: attemptDeadline(now, test.durationMin, test.endsAt),
        questionOrder: test.shuffleQuestions ? shuffle(ids) : ids,
        shuffleOptions: test.shuffleOptions,
      },
    });
    return { ok: true } as const;
  });

  if (!result.ok) return result;
  redirect(`/test/${id}`);
}

export type SaveAnswerResult =
  | { ok: true }
  | {
      ok: false;
      error: string;
      expired?: boolean;
      /** Urinish yo'q (o'qituvchi bekor qilgan) */
      missing?: boolean;
    };

const ATTEMPT_MISSING = {
  ok: false,
  error: msg("Urinish bekor qilingan"),
  missing: true,
} as const;

export async function saveAnswer(
  attemptId: string,
  questionId: string,
  optionIds: string[],
): Promise<SaveAnswerResult> {
  const student = await requireStudent();
  const parsed = z
    .object({
      attemptId: idSchema,
      questionId: idSchema,
      optionIds: z.array(idSchema).max(10),
    })
    .safeParse({ attemptId, questionId, optionIds });
  if (!parsed.success) return { ok: false, error: msg("Noto'g'ri so'rov") };
  const data = parsed.data;

  const attempt = await db.attempt.findFirst({
    where: { id: data.attemptId, userId: student.id },
    select: { testId: true },
  });
  if (!attempt) return ATTEMPT_MISSING;

  const question = await db.question.findFirst({
    where: { id: data.questionId, testId: attempt.testId },
    select: { type: true, options: { select: { id: true } } },
  });
  if (!question) return { ok: false, error: msg("Savol topilmadi") };

  const selected = [...new Set(data.optionIds)];
  const valid = new Set(question.options.map((o) => o.id));
  if (selected.some((o) => !valid.has(o)))
    return { ok: false, error: msg("Noto'g'ri variant") };
  if (question.type === "SINGLE" && selected.length > 1)
    return { ok: false, error: msg("Faqat bitta variant tanlanadi") };

  return db.$transaction(async (tx): Promise<SaveAnswerResult> => {
    // finalizeAttempt bilan navbat: holat qulf ostida qayta tekshiriladi
    await lockAttempt(tx, data.attemptId);
    const current = await tx.attempt.findUnique({
      where: { id: data.attemptId },
      select: { status: true, deadlineAt: true },
    });
    if (!current) return ATTEMPT_MISSING;
    if (current.status !== "IN_PROGRESS")
      return { ok: false, error: msg("Test yakunlangan"), expired: true };
    if (!isWithinDeadline(current.deadlineAt, new Date()))
      return { ok: false, error: msg("Vaqt tugadi"), expired: true };

    await tx.answer.upsert({
      where: {
        attemptId_questionId: {
          attemptId: data.attemptId,
          questionId: data.questionId,
        },
      },
      create: {
        attemptId: data.attemptId,
        questionId: data.questionId,
        selectedOptionIds: selected,
      },
      update: { selectedOptionIds: selected },
    });
    return { ok: true };
  });
}

export type TabLeaveResult =
  | {
      ok: true;
      leaves: number;
      /** Yopilishgacha qolgan chiqishlar */
      remaining: number;
      /** Shu chiqish bilan test yopildi */
      closed: boolean;
    }
  | { ok: false; error: string; ended?: boolean };

/**
 * O'quvchi test davomida boshqa tab/ilovaga chiqdi. TAB_LEAVE_LIMIT ga yetganda
 * urinish saqlangan javoblar bo'yicha baholanib yopiladi
 */
export async function reportTabLeave(
  attemptId: string,
): Promise<TabLeaveResult> {
  const student = await requireStudent();
  const parsed = idSchema.safeParse(attemptId);
  if (!parsed.success) return { ok: false, error: msg("Noto'g'ri so'rov") };
  const id = parsed.data;

  const owned = await db.attempt.findFirst({
    where: { id, userId: student.id },
    select: { id: true },
  });
  if (!owned)
    return { ok: false, error: msg("Urinish topilmadi"), ended: true };

  return db.$transaction(async (tx): Promise<TabLeaveResult> => {
    await lockAttempt(tx, id);
    const current = await tx.attempt.findUnique({
      where: { id },
      select: { status: true, deadlineAt: true, tabLeaves: true },
    });
    if (!current || current.status !== "IN_PROGRESS")
      return { ok: false, error: msg("Test yakunlangan"), ended: true };
    // Vaqt tugagan bo'lsa chiqish hisoblanmaydi: urinish EXPIRED bo'lib yopiladi
    if (!isWithinDeadline(current.deadlineAt, new Date()))
      return { ok: false, error: msg("Vaqt tugadi"), ended: true };

    const leaves = current.tabLeaves + 1;
    const { close, remaining } = tabLeaveOutcome(leaves);
    await tx.attempt.update({
      where: { id },
      data: { tabLeaves: leaves, closedForLeaving: close },
    });
    if (close) await finalizeAttempt(tx, id, "FINISHED", new Date());
    return { ok: true, leaves, remaining, closed: close };
  });
}

export async function submitAttempt(attemptId: string): Promise<ActionResult> {
  const student = await requireStudent();
  const id = idSchema.parse(attemptId);

  const attempt = await db.attempt.findFirst({
    where: { id, userId: student.id },
    select: { status: true, deadlineAt: true },
  });
  // O'qituvchi bekor qilgan bo'lsa — testlar ro'yxatiga
  if (!attempt) redirect("/dashboard");

  if (attempt.status === "IN_PROGRESS") {
    const now = new Date();
    // Deadline + 5s dan keyin kelgan topshirish EXPIRED: vaqt to'liq hisoblanadi
    const status = isWithinDeadline(attempt.deadlineAt, now)
      ? "FINISHED"
      : "EXPIRED";
    await db.$transaction((tx) => finalizeAttempt(tx, id, status, now));
  }
  redirect(`/result/${id}`);
}
