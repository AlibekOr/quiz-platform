import "server-only";
import { db } from "@/lib/db";
import { getSemesterGrades } from "@/lib/grades-data";
import { toDbDate, todayInTashkent } from "@/lib/time";
import type { ApplyPenaltyData } from "@/lib/validators/penalties";
import { msg } from "@/lib/i18n/locale";

// Jarima qo'yish (TASKS.md, 5-bo'lim): bir shablon bir nechta o'quvchiga birdaniga.
// Ball shablondan nusxa olinadi (o'zgartirilgan bo'lsa — o'sha), keyin shablon o'zgarsa
// eski jarimalar o'zgarmaydi

// Tanlash ro'yxati keshlangan (lib/cached-data.ts)
export { getActivePenaltyTypes, type PenaltyOption } from "@/lib/cached-data";

export async function applyPenalty(
  input: ApplyPenaltyData & { createdById: string },
): Promise<{ ok: true; count: number } | { ok: false; error: string }> {
  if (input.date > todayInTashkent())
    return {
      ok: false,
      error: msg("Kelajakdagi sana uchun jarima qo'yilmaydi"),
    };

  // Faqat jarima qo'yayotgan o'qituvchining o'z shabloni
  const type = await db.penaltyType.findFirst({
    where: { id: input.typeId, ownerId: input.createdById, isActive: true },
    select: { defaultPoints: true },
  });
  if (!type) return { ok: false, error: msg("Shablon topilmadi yoki nofaol") };

  const ids = [...new Set(input.studentIds)];
  const sheet = await getSemesterGrades(input.semesterId, ids);
  if (!sheet) return { ok: false, error: msg("Semestr topilmadi") };
  if (
    input.date < sheet.semester.startDate ||
    input.date > sheet.semester.endDate
  )
    return { ok: false, error: msg("Jarima sanasi semestr ichida bo'lsin") };
  if (sheet.students.length !== ids.length)
    return {
      ok: false,
      error: msg(
        "Ba'zi o'quvchilar bu semestrda guruhda bo'lmagan. Sahifani yangilang",
      ),
    };

  const points = input.points ?? type.defaultPoints;
  const { count } = await db.penalty.createMany({
    data: ids.map((studentId) => ({
      studentId,
      semesterId: input.semesterId,
      typeId: input.typeId,
      points,
      note: input.note,
      date: toDbDate(input.date),
      createdById: input.createdById,
    })),
  });
  return { ok: true, count };
}
