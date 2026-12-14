import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LeaderboardView } from "@/components/leaderboard/leaderboard-view";
import { requireRole } from "@/lib/auth/guards";
import { getScope, groupScopeWhere } from "@/lib/auth/scope";
import { db } from "@/lib/db";
import { resolveLeaderboard } from "@/lib/leaderboard-access";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("Reyting") };
}

function one(value: string | string[] | undefined): string | null {
  return (Array.isArray(value) ? value[0] : value) ?? null;
}

export default async function LeaderboardPage({
  searchParams,
}: PageProps<"/leaderboard">) {
  const user = await requireRole(["ADMIN", "TEACHER", "MANAGER", "STUDENT"]);
  const params = await searchParams;
  const t = await getT();
  const data = await resolveLeaderboard(user, {
    scope: one(params.scope),
    groupId: one(params.groupId),
  });
  if ("error" in data) notFound();

  // O'qituvchi va menejer guruhni tanlaydi (menejer — faqat doiradagilar)
  const isTeacher = user.role !== "STUDENT";
  const groups = isTeacher
    ? await db.group.findMany({
        where: groupScopeWhere(await getScope(user)),
        orderBy: { name: "asc" },
        select: { id: true, name: true },
      })
    : [];

  return (
    <>
      <div>
        <h1 className="text-2xl font-semibold">{t("Reyting")}</h1>
        <p className="text-muted-foreground text-sm">
          {t("Joriy semestrda to'plangan ballar bo'yicha o'quvchilar o'rni.")}
        </p>
      </div>
      <LeaderboardView
        data={data}
        basePath="/leaderboard"
        isTeacher={isTeacher}
        isAdmin={user.role === "ADMIN"}
        groups={groups}
      />
    </>
  );
}
