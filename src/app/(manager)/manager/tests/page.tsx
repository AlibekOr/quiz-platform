import type { Metadata } from "next";
import { TestsListView } from "@/components/staff/tests/tests-list-view";
import { requireManager } from "@/lib/auth/guards";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("Testlar") };
}

// Umumiy ko'rinish: o'qituvchi va menejer (ruxsat va doira view ichida tekshiriladi)
export default async function Page() {
  const user = await requireManager();
  return <TestsListView user={user} />;
}
