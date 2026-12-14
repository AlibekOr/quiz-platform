import type { Metadata } from "next";
import { TestLeaderboardPage } from "@/components/leaderboard/test-leaderboard-page";
import { requireManager } from "@/lib/auth/guards";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("Test reytingi") };
}

// Testlar bo'limi: barcha testlardagi birinchi urinishlar yig'indisi bo'yicha reyting
export default async function TestsLeaderboardPage({
  searchParams,
}: PageProps<"/manager/tests/leaderboard">) {
  const user = await requireManager();
  return (
    <TestLeaderboardPage
      user={user}
      testId={null}
      searchParams={await searchParams}
      basePath="/manager/tests/leaderboard"
      back={{ href: "/manager/tests", label: "Testlar" }}
    />
  );
}
