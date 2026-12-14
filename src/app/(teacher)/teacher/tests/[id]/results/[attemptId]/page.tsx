import type { Metadata } from "next";
import { AttemptView } from "@/components/staff/tests/attempt-view";
import { requireTeacher } from "@/lib/auth/guards";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("Urinish") };
}

// Umumiy ko'rinish: o'qituvchi va menejer (ruxsat va doira view ichida tekshiriladi)
export default async function Page({
  params,
}: PageProps<"/teacher/tests/[id]/results/[attemptId]">) {
  const user = await requireTeacher();
  const { id, attemptId } = await params;
  return <AttemptView user={user} testId={id} attemptId={attemptId} />;
}
