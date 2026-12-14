import { Fragment } from "react";
import type { Metadata } from "next";
import { ProgressChart } from "@/components/grades/progress-chart";
import { SemesterCard } from "@/components/grades/semester-card";
import { requireStudent } from "@/lib/auth/guards";
import { getStudentSemesters } from "@/lib/grades-data";
import { semesterProgress } from "@/lib/grades-progress";
import { todayInTashkent } from "@/lib/time";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("Baholarim") };
}

// O'quvchi faqat o'z ballarini ko'radi: natija faqat shu o'quvchi bilan quriladi
export default async function MyGradesPage() {
  const student = await requireStudent();
  const semesters = await getStudentSemesters(student.id);
  const today = todayInTashkent();
  const t = await getT();

  return (
    <>
      <h1 className="text-2xl font-semibold">{t("Baholarim")}</h1>
      {semesters.length === 0 ? (
        <p className="text-muted-foreground">{t("Hozircha ballar yo'q.")}</p>
      ) : (
        semesters.map((data) => {
          const me = data.students[0];
          return me ? (
            <Fragment key={data.semester.id}>
              <SemesterCard data={data} student={me} />
              <ProgressChart
                points={semesterProgress(data, me, today)}
                maxTotal={me.result.maxTotal}
                passScore={me.result.passScore}
              />
            </Fragment>
          ) : null;
        })
      )}
      <p className="text-muted-foreground text-xs">
        {t(
          "Testlar semestr baliga kirmaydi, ularning natijasi test sahifalarida.",
        )}
      </p>
    </>
  );
}
