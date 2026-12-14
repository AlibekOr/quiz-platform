import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, PhoneIcon } from "lucide-react";
import { GradeEntryForm } from "@/components/teacher/homework/grade-entry-form";
import { Badge } from "@/components/ui/badge";
import { semesterGroupInScope } from "@/lib/auth/scope";
import { requireTeacherScope } from "@/lib/auth/staff";
import { db } from "@/lib/db";
import { passScore, pointChoices } from "@/lib/grades";
import { getSemesterGrades } from "@/lib/grades-data";
import { homeworkStatus } from "@/lib/homework";
import { departureLabel } from "@/lib/memberships";
import { formatPhone } from "@/lib/students/format";
import { formatDate, fromDbDate, todayInTashkent } from "@/lib/time";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("Ball qo'yish") };
}

export default async function AssignmentGradesPage({
  params,
}: PageProps<"/teacher/homework/[id]">) {
  const { scope } = await requireTeacherScope();
  const { id } = await params;

  const assignment = await db.assignment.findUnique({
    where: { id },
    select: {
      id: true,
      category: true,
      categoryRef: {
        select: { name: true, itemMin: true, itemMax: true, step: true },
      },
      title: true,
      description: true,
      dueDate: true,
      maxPoints: true,
      semesterId: true,
    },
  });
  // Boshqa o'qituvchining topshirig'i — 404
  if (
    !assignment ||
    !(await semesterGroupInScope(scope, assignment.semesterId))
  )
    notFound();
  const sheet = await getSemesterGrades(assignment.semesterId);
  if (!sheet) notFound();
  const { semester } = sheet;
  const isExtra = assignment.category === "EXTRA";
  const today = todayInTashkent();
  const dueDate = fromDbDate(assignment.dueDate);

  // Kim bajardi / bajarmadi (faqat hozirgi a'zolar; ota-ona telefoni — faqat o'qituvchiga)
  const current = sheet.students.filter((s) => s.departure === null);
  const statuses = current.map((s) => ({
    student: s,
    status: homeworkStatus(
      s.grades[assignment.id]?.points ?? null,
      dueDate,
      today,
    ),
  }));
  const done = statuses.filter((x) => x.status === "DONE").length;
  const missed = statuses.filter((x) => x.status === "MISSED");
  const parents = await db.studentProfile.findMany({
    where: { userId: { in: missed.map((m) => m.student.id) } },
    select: { userId: true, parentName: true, parentPhone: true },
  });
  const parentOf = new Map(parents.map((p) => [p.userId, p]));

  // Qo'shimcha ball semestr qoidasi bo'yicha: "tugagach, o'tolmaganlarga" bo'lsa — faqat
  // ruxsat etilganlar (allaqachon qo'yilgani ham tahrirlanadi)
  const gradable = sheet.students.filter(
    (s) =>
      !isExtra ||
      s.result.canReceiveExtra ||
      s.grades[assignment.id] !== undefined,
  );
  const hiddenForExtra = sheet.students.length - gradable.length;
  const rows = gradable.map((s) => ({
    studentId: s.id,
    fullName: s.fullName,
    label: s.departure ? departureLabel(s.departure) : null,
    points: s.grades[assignment.id]?.points ?? null,
    note: s.grades[assignment.id]?.note ?? null,
  }));
  const rule = assignment.categoryRef;
  const maxPoints =
    assignment.category === "HOMEWORK"
      ? rule.itemMax
      : Math.min(assignment.maxPoints, rule.itemMax);

  return (
    <>
      <div className="flex flex-col gap-2">
        <Link
          prefetch={false}
          href={`/teacher/homework?group=${semester.group.id}`}
          className="text-muted-foreground hover:text-foreground flex items-center gap-1 text-sm"
        >
          <ArrowLeftIcon className="size-4" />
          Uyga vazifalar
        </Link>
        <h1 className="text-2xl font-semibold break-words">
          {assignment.title}
        </h1>
        <p className="text-muted-foreground flex flex-wrap items-center gap-x-1 text-sm">
          <Badge variant="secondary">{assignment.categoryRef.name}</Badge>
          {semester.group.name} · {semester.name} · muddat {formatDate(dueDate)}{" "}
          ·{" "}
          {assignment.category === "HOMEWORK"
            ? "0 / 0,5 / 1 ball"
            : `maksimal ${assignment.maxPoints} ball`}
        </p>
        {assignment.description && (
          <p className="text-sm whitespace-pre-wrap">
            {assignment.description}
          </p>
        )}
      </div>

      {!isExtra && current.length > 0 && (
        <section className="flex flex-col gap-2 rounded-lg border p-3">
          <p className="text-sm">
            <b className="tabular-nums">
              {done} / {current.length}
            </b>{" "}
            bajardi
            {missed.length > 0 && (
              <span className="text-destructive">
                {" "}
                · {missed.length} ta bajarmagan
              </span>
            )}
          </p>
          {missed.length > 0 && (
            <ul className="flex flex-col divide-y text-sm">
              {missed.map(({ student }) => {
                const parent = parentOf.get(student.id);
                return (
                  <li
                    key={student.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-1.5"
                  >
                    <span className="font-medium">{student.fullName}</span>
                    {parent?.parentPhone ? (
                      <a
                        href={`tel:${parent.parentPhone}`}
                        className="text-primary flex items-center gap-1.5 hover:underline"
                      >
                        <PhoneIcon className="size-4" />
                        {parent.parentName ?? "Ota-onasi"}:{" "}
                        {formatPhone(parent.parentPhone)}
                      </a>
                    ) : (
                      <span className="text-muted-foreground text-xs">
                        ota-ona telefoni yo&apos;q
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}

      {rows.length === 0 ? (
        <p className="text-muted-foreground">
          Bu semestrda guruhda o&apos;quvchi bo&apos;lmagan.
        </p>
      ) : (
        <>
          {hiddenForExtra > 0 && (
            <p className="text-muted-foreground text-sm">
              {semester.ended
                ? `Qo'shimcha ball faqat ${semester.rules.failBelow} ≤ jami < ${passScore(semester.rules)} bo'lganlarga: ${hiddenForExtra} ta o'quvchi ro'yxatda yo'q.`
                : "Qo'shimcha ball bu semestrda semestr tugagandan keyin qo'yiladi."}
            </p>
          )}
          <GradeEntryForm
            assignmentId={assignment.id}
            choices={pointChoices(rule, maxPoints)}
            min={rule.itemMin}
            maxPoints={maxPoints}
            step={rule.step}
            rows={rows}
          />
        </>
      )}
    </>
  );
}
