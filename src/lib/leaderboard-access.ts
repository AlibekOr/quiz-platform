import "server-only";
import type { CurrentUser } from "@/lib/auth/guards";
import {
  canAccessGroup,
  getScope,
  groupScopeWhere,
  type Scope,
} from "@/lib/auth/scope";
import { db } from "@/lib/db";
import {
  getOverallLeaderboard,
  getTestLeaderboard,
  type Leaderboard,
} from "@/lib/leaderboard";
import {
  getSemesterLeaderboard,
  type SemesterLeaderboard,
} from "@/lib/semester-leaderboard";
import { getTestAccess } from "@/lib/tests/access";
import { toDbDate, todayInTashkent } from "@/lib/time";
import { leaderboardQuerySchema } from "@/lib/validators/leaderboard";
import { msg } from "@/lib/i18n/locale";

export type LeaderboardScope = "group" | "all";

/**
 * testId bo'lsa — bitta test reytingi (birinchi urinish, ball va vaqt); board = "tests" —
 * barcha testlar yig'indisi (ikkalasi Testlar bo'limida); aks holda bosh reyting —
 * joriy semestr jami bali (lib/semester-leaderboard.ts)
 */
export type ResolvedLeaderboard = {
  scope: LeaderboardScope;
  /** "Mening guruhim"/tanlangan guruh; scope=all bo'lsa null */
  group: { id: string; name: string } | null;
} & (
  | {
      kind: "test";
      test: { id: string; title: string; titleRu: string | null };
      board: Leaderboard;
    }
  | { kind: "tests"; test: null; board: Leaderboard }
  | { kind: "semester"; test: null; board: SemesterLeaderboard }
);

export type LeaderboardError = { error: string; status: 400 | 403 | 404 };

const EMPTY = { entries: [], me: null, total: 0 };

/**
 * Reyting so'rovini tekshiradi va bajaradi (API va sahifalar uchun umumiy).
 * O'quvchi: "group" doim uning BAZADAGI guruhi — URL'dagi groupId e'tiborga olinmaydi.
 * O'qituvchi: istalgan guruhni groupId bilan tanlaydi (berilmasa — birinchi guruh).
 * Menejer: faqat doiradagi guruhlar va ko'rinadigan testlar; "Umumiy" — doiradagi o'quvchilar.
 */
/**
 * Xodim guruh tanlamaganda: semestr reytingi uchun joriy semestri bor birinchi guruh
 * (bo'lmasa — doiradagi birinchi guruh), aks holda reyting bo'sh ochilib qolardi
 */
async function defaultStaffGroup(
  access: Scope,
  preferCurrentSemester: boolean,
): Promise<{ id: string; name: string } | null> {
  const select = { id: true, name: true } as const;
  const orderBy = { name: "asc" } as const;
  if (preferCurrentSemester) {
    const today = toDbDate(todayInTashkent());
    const withSemester = await db.group.findFirst({
      where: {
        ...groupScopeWhere(access),
        semesters: {
          some: { startDate: { lte: today }, endDate: { gte: today } },
        },
      },
      orderBy,
      select,
    });
    if (withSemester) return withSemester;
  }
  return db.group.findFirst({
    where: groupScopeWhere(access),
    orderBy,
    select,
  });
}

/** O'quvchi guruhining o'qituvchisi guruhlari (guruhsiz — bo'sh) */
async function studentTeacherGroupIds(user: CurrentUser): Promise<string[]> {
  if (!user.groupId) return [];
  const group = await db.group.findUnique({
    where: { id: user.groupId },
    select: { teacherId: true },
  });
  if (!group) return [];
  const groups = await db.group.findMany({
    where: { teacherId: group.teacherId },
    select: { id: true },
  });
  return groups.map((g) => g.id);
}

export async function resolveLeaderboard(
  user: CurrentUser,
  params: {
    testId?: string | null;
    scope?: string | null;
    groupId?: string | null;
    board?: string | null;
  },
): Promise<ResolvedLeaderboard | LeaderboardError> {
  const query = leaderboardQuerySchema.parse(params);
  const scope: LeaderboardScope = query.scope;
  // Xodim guruhni tanlaydi — faqat o'z doirasidan (admin — hammasidan)
  const isStaff =
    user.role === "ADMIN" || user.role === "TEACHER" || user.role === "MANAGER";
  const access = isStaff ? await getScope(user) : null;

  let test: { id: string; title: string; titleRu: string | null } | null = null;
  if (query.testId) {
    const found = await db.test.findUnique({
      where: { id: query.testId },
      select: {
        id: true,
        title: true,
        titleRu: true,
        groups: { select: { id: true } },
      },
    });
    if (!found) return { error: msg("Test topilmadi"), status: 404 };
    if (isStaff) {
      // Boshqa o'qituvchining testi — 403
      if (!(await getTestAccess(user, found.id)))
        return {
          error: msg("Bu test reytingini ko'rib bo'lmaydi"),
          status: 403,
        };
    } else if (!isStaff) {
      const assigned =
        user.groupId !== null &&
        found.groups.some((g) => g.id === user.groupId);
      const attempted =
        assigned ||
        (await db.attempt.count({
          where: { testId: found.id, userId: user.id },
        })) > 0;
      if (!attempted)
        return {
          error: msg("Bu test reytingini ko'rib bo'lmaydi"),
          status: 403,
        };
    }
    test = { id: found.id, title: found.title, titleRu: found.titleRu };
  }

  let group: ResolvedLeaderboard["group"] = null;
  if (scope === "group") {
    const groupId = isStaff ? (query.groupId ?? null) : user.groupId;
    if (groupId && access && !canAccessGroup(access, groupId))
      return { error: msg("Ruxsat yo'q"), status: 403 };
    group = groupId
      ? await db.group.findUnique({
          where: { id: groupId },
          select: { id: true, name: true },
        })
      : access
        ? await defaultStaffGroup(access, !test && query.board !== "tests")
        : null;
    if (isStaff && groupId && !group)
      return { error: msg("Guruh topilmadi"), status: 404 };
    // Guruhsiz o'quvchi (yoki guruhsiz menejer) uchun bo'sh
    if (!group)
      return test
        ? { scope, group: null, kind: "test", test, board: EMPTY }
        : query.board === "tests"
          ? { scope, group: null, kind: "tests", test: null, board: EMPTY }
          : { scope, group: null, kind: "semester", test: null, board: EMPTY };
  }

  // O'quvchining "O'qituvchim guruhlari": faqat o'z o'qituvchisining guruhlari (turli
  // o'qituvchilarning shablonlari aralashmaydi; butun markaz reytingi o'quvchiga yo'q)
  const teacherGroupIds =
    !isStaff && scope === "all" ? await studentTeacherGroupIds(user) : null;
  const filter = {
    groupId: group?.id ?? null,
    // Xodimning "Umumiy" reytingi ham faqat doiradagi o'quvchilar (admin — hammasi)
    groupIds:
      access?.kind === "limited" ? access.groupIds : (teacherGroupIds ?? null),
    userId: isStaff ? null : user.id,
    // Admin "Umumiy"da turli shablonlar — foiz bo'yicha
    rankBy:
      user.role === "ADMIN" && scope === "all"
        ? ("percent" as const)
        : ("total" as const),
  };
  if (test)
    return {
      scope,
      group,
      kind: "test",
      test,
      board: await getTestLeaderboard(test.id, filter),
    };
  if (query.board === "tests")
    return {
      scope,
      group,
      kind: "tests",
      test: null,
      board: await getOverallLeaderboard(filter),
    };
  return {
    scope,
    group,
    kind: "semester",
    test: null,
    board: await getSemesterLeaderboard(filter),
  };
}
