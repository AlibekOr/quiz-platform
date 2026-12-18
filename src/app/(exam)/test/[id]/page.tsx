import type { Metadata } from "next";
import { redirect } from "next/navigation";
import {
  TestRunner,
  type RunnerQuestion,
} from "@/components/student/test-runner";
import { finalizeExpiredAttempts } from "@/lib/attempts";
import { requireStudent } from "@/lib/auth/guards";
import { db } from "@/lib/db";
import { optionOrderFor } from "@/lib/grading";
import { pickLocalized } from "@/lib/i18n/locale";
import { getLocale, getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("Test") };
}

// Har bir so'rovda serverning joriy vaqti (taymer klient soatiga bog'liq bo'lmasligi uchun)
function requestTime(): number {
  return Date.now();
}

export default async function TestPage({ params }: PageProps<"/test/[id]">) {
  const student = await requireStudent();
  const { id } = await params;
  await finalizeExpiredAttempts({ testId: id, userId: student.id });

  const attempt = await db.attempt.findFirst({
    where: { userId: student.id, testId: id, status: "IN_PROGRESS" },
    select: {
      id: true,
      deadlineAt: true,
      questionOrder: true,
      shuffleOptions: true,
      test: { select: { title: true, titleRu: true } },
      answers: { select: { questionId: true, selectedOptionIds: true } },
    },
  });
  if (!attempt) redirect("/dashboard");

  // isCorrect bu yerda TANLANMAYDI — klientga hech qachon yuborilmaydi
  const rows = await db.question.findMany({
    where: { testId: id },
    orderBy: { order: "asc" },
    select: {
      id: true,
      text: true,
      textRu: true,
      imageUrl: true,
      type: true,
      points: true,
      options: {
        orderBy: { order: "asc" },
        select: { id: true, text: true, textRu: true },
      },
    },
  });

  // Attempt boshlangandagi tartib; keyin qo'shilgan savollar oxirida
  const position = new Map(attempt.questionOrder.map((qid, i) => [qid, i]));
  // Tanlangan tilda (ruscha tarjima bo'lmasa — o'zbekchasi)
  const locale = await getLocale();
  // Variantlar ham o'quvchining o'z tartibida (A/B/C harflari shu tartib bo'yicha)
  const questions: RunnerQuestion[] = rows
    .sort(
      (a, b) =>
        (position.get(a.id) ?? Infinity) - (position.get(b.id) ?? Infinity),
    )
    .map((q) => ({
      id: q.id,
      type: q.type,
      points: q.points,
      text: pickLocalized(locale, q.text, q.textRu),
      imageUrl: q.imageUrl,
      options: optionOrderFor(attempt, q.id, q.options).map((o) => ({
        id: o.id,
        text: pickLocalized(locale, o.text, o.textRu),
      })),
    }));
  if (questions.length === 0) redirect("/dashboard");

  return (
    <TestRunner
      attemptId={attempt.id}
      title={pickLocalized(locale, attempt.test.title, attempt.test.titleRu)}
      deadlineAt={attempt.deadlineAt.getTime()}
      serverNow={requestTime()}
      questions={questions}
      initialAnswers={Object.fromEntries(
        attempt.answers.map((a) => [a.questionId, a.selectedOptionIds]),
      )}
    />
  );
}
