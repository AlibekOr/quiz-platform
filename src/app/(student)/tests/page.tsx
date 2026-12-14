import type { Metadata } from "next";
import { StudentTests } from "@/components/student/student-tests";
import { finalizeExpiredAttempts } from "@/lib/attempts";
import { requireStudent } from "@/lib/auth/guards";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("Testlarim") };
}

// Yon paneldagi "Testlar → Testlarim": guruhga biriktirilgan testlar va natijalar
export default async function StudentTestsPage() {
  const student = await requireStudent();
  await finalizeExpiredAttempts({ userId: student.id });
  const t = await getT();
  return (
    <>
      <h1 className="text-2xl font-semibold">{t("Testlarim")}</h1>
      <StudentTests student={student} />
    </>
  );
}
