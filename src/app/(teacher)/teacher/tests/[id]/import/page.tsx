import type { Metadata } from "next";
import { TestImportView } from "@/components/staff/tests/test-import-view";
import { requireTeacher } from "@/lib/auth/guards";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("Savollarni import qilish") };
}

// Umumiy ko'rinish: o'qituvchi va menejer (ruxsat va doira view ichida tekshiriladi)
export default async function Page({
  params,
}: PageProps<"/teacher/tests/[id]/import">) {
  const user = await requireTeacher();
  const { id } = await params;
  return <TestImportView user={user} id={id} />;
}
