"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { validationFailed, type ActionResult } from "@/lib/action-result";
import {
  canAccessGroup,
  canAccessStudent,
  FORBIDDEN,
  semesterGroupInScope,
} from "@/lib/auth/scope";
import { requireTeacherScope } from "@/lib/auth/staff";
import { db } from "@/lib/db";
import { createSemesterFromTemplate } from "@/lib/templates";
import { isNotFound, isUniqueViolation } from "@/lib/prisma-errors";
import { toDbDate } from "@/lib/time";
import {
  adjustmentSchema,
  semesterSchema,
  type AdjustmentInput,
  type SemesterInput,
} from "@/lib/validators/grades";
import { msg } from "@/lib/i18n/locale";

// Semestrlar va ball tuzatishlari: faqat o'qituvchi (TASKS.md, "Huquqlar")

const idSchema = z.string().min(1).max(64);

function revalidateGrades() {
  revalidatePath("/teacher/grades");
  revalidatePath("/teacher/homework");
  revalidatePath("/teacher/groups/[id]", "page");
  revalidatePath("/teacher/students/[id]", "page");
  revalidatePath("/grades");
  revalidatePath("/profile");
}

const nameTaken: ActionResult = {
  ok: false,
  error: msg("Maydonlarni tekshiring"),
  fieldErrors: { name: ["Bu guruhda shunday nomli semestr bor"] },
};

/** Bir guruhda semestrlar ustma-ust tushmasin ("joriy semestr" bitta bo'lishi uchun) */
async function overlapError(
  groupId: string,
  data: { startDate: string; endDate: string },
  exceptId?: string,
): Promise<ActionResult | null> {
  const other = await db.semester.findFirst({
    where: {
      groupId,
      ...(exceptId ? { id: { not: exceptId } } : {}),
      startDate: { lte: toDbDate(data.endDate) },
      endDate: { gte: toDbDate(data.startDate) },
    },
    select: { name: true },
  });
  if (!other) return null;
  return {
    ok: false,
    error: msg("Maydonlarni tekshiring"),
    fieldErrors: {
      startDate: [`"${other.name}" semestri bilan sanalar ustma-ust tushadi`],
    },
  };
}

/** Tahrirlashda faqat nom, sanalar va yopilganlik (qoidalar — shablon nusxasi, o'zgarmaydi) */
function semesterData(input: z.output<typeof semesterSchema>) {
  return {
    name: input.name,
    closed: input.closed,
    startDate: toDbDate(input.startDate),
    endDate: toDbDate(input.endDate),
  };
}

export async function createSemester(
  groupId: string,
  input: SemesterInput,
): Promise<ActionResult> {
  const { user, scope } = await requireTeacherScope();
  const gid = idSchema.parse(groupId);
  const parsed = semesterSchema.safeParse(input);
  if (!parsed.success) return validationFailed(parsed.error);
  if (!canAccessGroup(scope, gid)) return FORBIDDEN;

  if ((await db.group.count({ where: { id: gid } })) === 0)
    return { ok: false, error: msg("Guruh topilmadi") };
  const overlap = await overlapError(gid, parsed.data);
  if (overlap) return overlap;
  const templateMissing: ActionResult = {
    ok: false,
    error: msg("Maydonlarni tekshiring"),
    fieldErrors: { templateId: ["Shablonni tanlang"] },
  };
  if (!parsed.data.templateId) return templateMissing;
  try {
    // Qoidalar o'qituvchining shablonidan semestrga nusxalanadi
    const created = await createSemesterFromTemplate({
      groupId: gid,
      ownerId: user.id,
      templateId: parsed.data.templateId,
      name: parsed.data.name,
      startDate: parsed.data.startDate,
      endDate: parsed.data.endDate,
      closed: parsed.data.closed,
    });
    if (!created.ok) return templateMissing;
  } catch (e) {
    if (isUniqueViolation(e)) return nameTaken;
    throw e;
  }
  revalidateGrades();
  return { ok: true, message: msg("Semestr qo'shildi") };
}

export async function updateSemester(
  semesterId: string,
  input: SemesterInput,
): Promise<ActionResult> {
  const { scope } = await requireTeacherScope();
  const id = idSchema.parse(semesterId);
  const parsed = semesterSchema.safeParse(input);
  if (!parsed.success) return validationFailed(parsed.error);
  if (!(await semesterGroupInScope(scope, id))) return FORBIDDEN;

  const current = await db.semester.findUnique({
    where: { id },
    select: { groupId: true },
  });
  if (!current) return { ok: false, error: msg("Semestr topilmadi") };
  const overlap = await overlapError(current.groupId, parsed.data, id);
  if (overlap) return overlap;
  try {
    await db.semester.update({
      where: { id },
      data: semesterData(parsed.data),
    });
  } catch (e) {
    if (isNotFound(e)) return { ok: false, error: msg("Semestr topilmadi") };
    if (isUniqueViolation(e)) return nameTaken;
    throw e;
  }
  revalidateGrades();
  return { ok: true, message: msg("Semestr saqlandi") };
}

/** Semestr bilan birga uning topshiriqlari, ballari va tuzatishlari o'chadi */
export async function deleteSemester(
  semesterId: string,
): Promise<ActionResult> {
  const { scope } = await requireTeacherScope();
  const id = idSchema.parse(semesterId);
  if (!(await semesterGroupInScope(scope, id))) return FORBIDDEN;
  try {
    await db.semester.delete({ where: { id } });
  } catch (e) {
    if (isNotFound(e)) return { ok: false, error: msg("Semestr topilmadi") };
    throw e;
  }
  revalidateGrades();
  return { ok: true, message: msg("Semestr o'chirildi") };
}

// ---------- O'quvchi: ball tuzatish ----------

export async function addPointAdjustment(
  studentId: string,
  input: AdjustmentInput,
): Promise<ActionResult> {
  const { user: teacher, scope } = await requireTeacherScope();
  const sid = idSchema.parse(studentId);
  const parsed = adjustmentSchema.safeParse(input);
  if (!parsed.success) return validationFailed(parsed.error);
  const { semesterId, points, reason } = parsed.data;
  if (
    !(await canAccessStudent(scope, sid)) ||
    !(await semesterGroupInScope(scope, semesterId))
  )
    return FORBIDDEN;

  const student = await db.user.count({
    where: { id: sid, role: "STUDENT", archivedAt: null },
  });
  if (student === 0) return { ok: false, error: msg("O'quvchi topilmadi") };
  if ((await db.semester.count({ where: { id: semesterId } })) === 0)
    return {
      ok: false,
      error: msg("Maydonlarni tekshiring"),
      fieldErrors: { semesterId: ["Semestr topilmadi"] },
    };

  await db.pointAdjustment.create({
    data: {
      studentId: sid,
      semesterId,
      points,
      reason,
      createdById: teacher.id,
    },
  });
  revalidateGrades();
  return { ok: true, message: msg("Tuzatish qo'shildi") };
}

export async function deletePointAdjustment(
  adjustmentId: string,
): Promise<ActionResult> {
  const { scope } = await requireTeacherScope();
  const id = idSchema.parse(adjustmentId);
  const adjustment = await db.pointAdjustment.findUnique({
    where: { id },
    select: { semesterId: true },
  });
  if (!adjustment) return { ok: false, error: msg("Tuzatish topilmadi") };
  if (!(await semesterGroupInScope(scope, adjustment.semesterId)))
    return FORBIDDEN;
  try {
    await db.pointAdjustment.delete({ where: { id } });
  } catch (e) {
    if (isNotFound(e)) return { ok: false, error: msg("Tuzatish topilmadi") };
    throw e;
  }
  revalidateGrades();
  return { ok: true, message: msg("Tuzatish o'chirildi") };
}
