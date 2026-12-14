import type { Metadata } from "next";
import Link from "next/link";
import { DownloadIcon } from "lucide-react";
import { ParamSelect } from "@/components/common/param-select";
import { GradeSheetTable } from "@/components/teacher/grades/grade-sheet-table";
import { PenaltyDialog } from "@/components/teacher/penalties/penalty-dialog";
import { buttonVariants } from "@/components/ui/button";
import { groupScopeWhere } from "@/lib/auth/scope";
import { requireTeacherScope } from "@/lib/auth/staff";
import { groupLabel } from "@/lib/group-label";
import { db } from "@/lib/db";
import { passScore } from "@/lib/grades";
import { getSemesterGrades } from "@/lib/grades-data";
import { getActivePenaltyTypes } from "@/lib/penalties";
import { formatDate, fromDbDate, todayInTashkent } from "@/lib/time";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("Baholar") };
}

function param(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

export default async function GradesPage({
  searchParams,
}: PageProps<"/teacher/grades">) {
  const { user, scope } = await requireTeacherScope();
  const params = await searchParams;

  const groupRows = await db.group.findMany({
    where: groupScopeWhere(scope),
    orderBy: { name: "asc" },
    select: { id: true, name: true, code: true },
  });
  const groups = groupRows.map((g) => ({ id: g.id, name: groupLabel(g) }));
  const groupId =
    groups.find((g) => g.id === param(params.group))?.id ?? groups[0]?.id;
  const periods = groupId
    ? await db.semester.findMany({
        where: { groupId },
        orderBy: { startDate: "desc" },
        select: { id: true, name: true, startDate: true, endDate: true },
      })
    : [];
  // Default: bugun ichiga tushadigan semestr, bo'lmasa eng yangisi
  const today = todayInTashkent();
  const periodId =
    periods.find((p) => p.id === param(params.period))?.id ??
    periods.find(
      (p) => fromDbDate(p.startDate) <= today && today <= fromDbDate(p.endDate),
    )?.id ??
    periods[0]?.id;
  const [data, penaltyTypes] = await Promise.all([
    periodId ? getSemesterGrades(periodId) : null,
    getActivePenaltyTypes(user.id),
  ]);

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold">Baholar</h1>
        {data && (
          <div className="flex flex-wrap gap-2">
            <PenaltyDialog
              size="default"
              label="Jarima qo'yish"
              students={data.students
                .filter((s) => s.departure === null)
                .map((s) => ({ id: s.id, fullName: s.fullName }))}
              semesters={[{ id: data.semester.id, name: data.semester.name }]}
              types={penaltyTypes}
              date={today}
            />
            <a
              href={`/api/grades/export?periodId=${encodeURIComponent(data.semester.id)}`}
              className={buttonVariants({ variant: "outline" })}
            >
              <DownloadIcon />
              Excel&apos;ga eksport
            </a>
          </div>
        )}
      </div>

      {groups.length === 0 ? (
        <p className="text-muted-foreground">Guruhlar yo&apos;q.</p>
      ) : (
        <>
          <div className="flex flex-col gap-2 sm:flex-row">
            <ParamSelect
              name="group"
              value={groupId ?? ""}
              label="Guruh"
              reset={["period"]}
              options={groups.map((g) => ({ value: g.id, label: g.name }))}
            />
            {periods.length > 0 && (
              <ParamSelect
                name="period"
                value={periodId ?? ""}
                label="Semestr"
                options={periods.map((p) => ({ value: p.id, label: p.name }))}
              />
            )}
          </div>

          {!data ? (
            <p className="text-muted-foreground">
              Bu guruhda semestr yo&apos;q.{" "}
              <Link
                prefetch={false}
                href={`/teacher/groups/${groupId}`}
                className="underline"
              >
                Guruh sahifasida semestr qo&apos;shing
              </Link>
              .
            </p>
          ) : (
            <>
              <p className="text-muted-foreground text-sm">
                {formatDate(data.semester.startDate)} –{" "}
                {formatDate(data.semester.endDate)} · jami{" "}
                {data.semester.rules.maxTotal}, o&apos;tish{" "}
                {passScore(data.semester.rules)} ·{" "}
                {data.semester.closed
                  ? "yopilgan"
                  : data.semester.ended
                    ? "tugagan"
                    : "davom etmoqda"}{" "}
                · {data.assignments.length} ta topshiriq
              </p>
              {data.students.length === 0 ? (
                <p className="text-muted-foreground">
                  Bu semestrda guruhda o&apos;quvchi bo&apos;lmagan.
                </p>
              ) : (
                <>
                  <GradeSheetTable
                    students={data.students}
                    categories={data.semester.rules.categories}
                  />
                  <p className="text-muted-foreground text-xs">
                    Har katakda: yig&apos;ilgan / chegara. Jami{" "}
                    {data.semester.rules.maxTotal}{" "}
                    {data.semester.rules.extraBeyondMax
                      ? "dan faqat qo'shimcha ball hisobiga oshadi"
                      : "dan oshmaydi"}
                    , jarimalar chegaradan keyin ayiriladi. O&apos;tish bali{" "}
                    {passScore(data.semester.rules)}. Holat semestr tugagach
                    chiqadi. Testlar semestr baliga kirmaydi.
                  </p>
                </>
              )}
            </>
          )}
        </>
      )}
    </>
  );
}
