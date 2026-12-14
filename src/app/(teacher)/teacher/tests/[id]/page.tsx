import type { Metadata } from "next";
import { TestEditView } from "@/components/staff/tests/test-edit-view";
import { requireTeacher } from "@/lib/auth/guards";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("Testni tahrirlash") };
}

// Umumiy ko'rinish: o'qituvchi va menejer (ruxsat va doira view ichida tekshiriladi)
export default async function Page({
  params,
}: PageProps<"/teacher/tests/[id]">) {
  const user = await requireTeacher();
  const { id } = await params;
  return <TestEditView user={user} id={id} />;
}
