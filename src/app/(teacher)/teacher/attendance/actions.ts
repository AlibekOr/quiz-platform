"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { validationFailed, type ActionResult } from "@/lib/action-result";
import { canAccessGroup, FORBIDDEN } from "@/lib/auth/scope";
import { requireTeacherScope } from "@/lib/auth/staff";
import { db } from "@/lib/db";
import { memberOnWhere } from "@/lib/memberships-data";
import { isValidDateStr, toDbDate, todayInTashkent } from "@/lib/time";
import {
  attendanceFormSchema,
  type AttendanceFormInput,
} from "@/lib/validators/attendance";
import { msg } from "@/lib/i18n/locale";

const idSchema = z.string().min(1).max(64);

export async function saveAttendance(
  groupId: string,
  date: string,
  input: AttendanceFormInput,
): Promise<ActionResult> {
  const { user: teacher, scope } = await requireTeacherScope();
  const gid = idSchema.parse(groupId);
  if (!canAccessGroup(scope, gid)) return FORBIDDEN;
  if (!isValidDateStr(date)) return { ok: false, error: msg("Sana noto'g'ri") };
  if (date > todayInTashkent())
    return {
      ok: false,
      error: msg("Kelajakdagi sana uchun davomat belgilab bo'lmaydi"),
    };

  const parsed = attendanceFormSchema.safeParse(input);
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Maydonlarni tekshiring";
    return parsed.error.issues.some(
      (i) => i.path[0] === "records" && i.path.length === 1,
    )
      ? { ok: false, error: message }
      : validationFailed(parsed.error);
  }
  const { topic, records } = parsed.data;

  const group = await db.group.findUnique({
    where: { id: gid },
    select: { id: true },
  });
  if (!group) return { ok: false, error: msg("Guruh topilmadi") };

  // Faqat hozir guruhda turgan va o'sha kuni a'zo bo'lganlar yoki shu darsda yozuvi borlar
  // (guruhdan ketganlar varaqda ko'rinmaydi, ularning eski yozuvlari o'zgarmaydi)
  const lessonDate = toDbDate(date);
  const [members, existing] = await Promise.all([
    db.user.findMany({
      where: {
        role: "STUDENT",
        archivedAt: null,
        groupId: gid,
        ...memberOnWhere(gid, date),
      },
      select: { id: true },
    }),
    db.attendance.findMany({
      where: {
        lesson: { groupId: gid, date: lessonDate },
        student: { groupId: gid },
      },
      select: { studentId: true },
    }),
  ]);
  const allowed = new Set([
    ...members.map((m) => m.id),
    ...existing.map((e) => e.studentId),
  ]);
  if (records.some((r) => !allowed.has(r.studentId))) {
    return {
      ok: false,
      error: msg(
        "Ro'yxatda guruhga tegishli bo'lmagan o'quvchi bor. Sahifani yangilang",
      ),
    };
  }

  await db.$transaction(async (tx) => {
    // Bir guruh + bir sana = bitta dars (birinchi saqlashda yaratiladi)
    const lesson = await tx.lesson.upsert({
      where: { groupId_date: { groupId: gid, date: lessonDate } },
      create: { groupId: gid, date: lessonDate, topic },
      update: { topic },
      select: { id: true },
    });
    for (const r of records) {
      // "" (belgilanmagan) validatorda rad etilgan
      const status = r.status as Exclude<typeof r.status, "">;
      await tx.attendance.upsert({
        where: {
          lessonId_studentId: { lessonId: lesson.id, studentId: r.studentId },
        },
        create: {
          lessonId: lesson.id,
          studentId: r.studentId,
          status,
          note: r.note,
        },
        update: { status, note: r.note },
      });
      // Og'zaki ball davomat bilan birga saqlanadi (kelmaganlarga — validatorda rad etiladi)
      if (r.oral !== null)
        await tx.oralScore.upsert({
          where: {
            lessonId_studentId: { lessonId: lesson.id, studentId: r.studentId },
          },
          create: {
            lessonId: lesson.id,
            studentId: r.studentId,
            points: r.oral,
            createdById: teacher.id,
          },
          update: { points: r.oral },
        });
    }
    // Bo'sh qoldirilgan og'zaki ballar bitta so'rovda o'chiriladi
    const clearOral = records
      .filter((r) => r.oral === null)
      .map((r) => r.studentId);
    if (clearOral.length > 0)
      await tx.oralScore.deleteMany({
        where: { lessonId: lesson.id, studentId: { in: clearOral } },
      });
  });

  revalidatePath("/teacher/attendance");
  revalidatePath("/teacher/attendance/report");
  revalidatePath("/teacher/grades");
  revalidatePath("/grades");
  return { ok: true, message: msg("Davomat saqlandi") };
}
