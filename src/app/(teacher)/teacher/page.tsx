import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2Icon,
  CircleDashedIcon,
  ClipboardListIcon,
  UsersIcon,
  UsersRoundIcon,
} from "lucide-react";
import { RiskBlock } from "@/components/risk/risk-block";
import { MissingHomeworkList } from "@/components/teacher/homework/missing-homework";
import { Badge } from "@/components/ui/badge";
import { groupScopeWhere, studentScopeWhere } from "@/lib/auth/scope";
import { requireTeacherScope } from "@/lib/auth/staff";
import { testScopeWhere } from "@/lib/tests/access";
import { isPresent } from "@/lib/attendance";
import { getScheduleRows, schedulesOf } from "@/lib/cached-data";
import { db } from "@/lib/db";
import { percent } from "@/lib/format";
import { getMissingHomeworkLessons } from "@/lib/homework-data";
import { getRiskRows } from "@/lib/risk-data";
import {
  addDays,
  formatDate,
  formatDateTime,
  toDbDate,
  todayInTashkent,
  weekdayLong,
  weekdayOf,
} from "@/lib/time";
import { cn } from "@/lib/utils";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("O'qituvchi paneli") };
}

const RECENT_RESULTS = 8;
const ABSENT_DAYS = 30;
const ABSENT_LIMIT = 5;
const RISK_LIMIT = 5;

export default async function TeacherPage() {
  const { scope } = await requireTeacherScope();
  const today = todayInTashkent();
  const weekday = weekdayOf(today);
  const absentFrom = addDays(today, -(ABSENT_DAYS - 1));
  // Dars jadvali keshdan (lib/cached-data.ts)
  const scheduleRows = await getScheduleRows();
  const scheduledToday = [
    ...new Set(
      scheduleRows.filter((s) => s.weekday === weekday).map((s) => s.groupId),
    ),
  ];

  const [studentCount, groupCount, activeTestCount, groupRows, recent, misses] =
    await Promise.all([
      db.user.count({
        where: {
          role: "STUDENT",
          isActive: true,
          archivedAt: null,
          ...studentScopeWhere(scope),
        },
      }),
      db.group.count({ where: groupScopeWhere(scope) }),
      db.test.count({ where: { isActive: true, ...testScopeWhere(scope) } }),
      db.group.findMany({
        where: {
          ...groupScopeWhere(scope),
          OR: [
            { id: { in: scheduledToday } },
            { lessons: { some: { date: toDbDate(today) } } },
          ],
        },
        select: {
          id: true,
          name: true,
          lessons: {
            where: { date: toDbDate(today) },
            select: { attendances: { select: { status: true } } },
          },
          _count: {
            select: {
              students: {
                where: { role: "STUDENT", isActive: true, archivedAt: null },
              },
            },
          },
        },
      }),
      db.attempt.findMany({
        where: {
          status: { in: ["FINISHED", "EXPIRED"] },
          user: { archivedAt: null, ...studentScopeWhere(scope) },
        },
        orderBy: { finishedAt: "desc" },
        take: RECENT_RESULTS,
        select: {
          id: true,
          testId: true,
          score: true,
          maxScore: true,
          finishedAt: true,
          user: {
            select: { fullName: true, group: { select: { name: true } } },
          },
          test: { select: { title: true } },
        },
      }),
      db.attendance.findMany({
        where: {
          status: { in: ["ABSENT", "LATE"] },
          lesson: {
            group: groupScopeWhere(scope),
            date: { gte: toDbDate(absentFrom), lte: toDbDate(today) },
          },
          student: { role: "STUDENT", isActive: true, archivedAt: null },
        },
        select: {
          status: true,
          student: {
            select: {
              id: true,
              fullName: true,
              group: { select: { name: true } },
            },
          },
        },
      }),
    ]);
  const groups = groupRows.map((g) => ({
    ...g,
    schedules: schedulesOf(scheduleRows, g.id, weekday),
  }));

  const lessonsToday = groups.sort((a, b) =>
    (a.schedules[0]?.startTime ?? "99").localeCompare(
      b.schedules[0]?.startTime ?? "99",
    ),
  );

  const missByStudent = new Map<
    string,
    {
      id: string;
      fullName: string;
      group: string | null;
      absent: number;
      late: number;
    }
  >();
  for (const m of misses) {
    const row = missByStudent.get(m.student.id) ?? {
      id: m.student.id,
      fullName: m.student.fullName,
      group: m.student.group?.name ?? null,
      absent: 0,
      late: 0,
    };
    if (m.status === "ABSENT") row.absent++;
    else row.late++;
    missByStudent.set(m.student.id, row);
  }
  const topMisses = [...missByStudent.values()]
    .sort(
      (a, b) =>
        b.absent - a.absent ||
        b.late - a.late ||
        a.fullName.localeCompare(b.fullName, "uz"),
    )
    .slice(0, ABSENT_LIMIT);

  const stats = [
    {
      label: "O'quvchilar",
      value: studentCount,
      href: "/teacher/students",
      icon: UsersIcon,
    },
    {
      label: "Guruhlar",
      value: groupCount,
      href: "/teacher/groups",
      icon: UsersRoundIcon,
    },
    {
      label: "Faol testlar",
      value: activeTestCount,
      href: "/teacher/tests",
      icon: ClipboardListIcon,
    },
  ];
  const [missingHomework, riskRows] = await Promise.all([
    getMissingHomeworkLessons(scope),
    getRiskRows(scope, { forManager: false }),
  ]);

  return (
    <>
      <div>
        <h1 className="text-2xl font-semibold">Bosh sahifa</h1>
        <p className="text-muted-foreground text-sm">
          {formatDate(today)}, {weekdayLong(weekday).toLowerCase()}
        </p>
      </div>

      <MissingHomeworkList lessons={missingHomework} />

      <ul className="grid grid-cols-3 gap-3">
        {stats.map(({ label, value, href, icon: Icon }) => (
          <li key={href}>
            <Link
              prefetch={false}
              href={href}
              className="hover:bg-muted/50 flex h-full flex-col gap-1 rounded-lg border p-3 transition-colors sm:p-4"
            >
              <span className="text-muted-foreground flex items-center gap-1.5 text-xs sm:text-sm">
                <Icon className="size-4 shrink-0" />
                <span className="truncate">{label}</span>
              </span>
              <span className="text-2xl font-semibold tabular-nums">
                {value}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <RiskBlock
        rows={riskRows}
        limit={RISK_LIMIT}
        description="Joriy semestr: davomat, vazifalar, ball sur'ati va jarimalar"
        fullHref="/teacher/risk"
        studentHref="/teacher/students"
      />

      <section className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-semibold">Bugungi darslar</h2>
          <Link
            prefetch={false}
            href="/teacher/attendance"
            className="text-muted-foreground text-sm hover:underline"
          >
            Davomat
          </Link>
        </div>
        {lessonsToday.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            Bugun jadval bo&apos;yicha dars yo&apos;q.
          </p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {lessonsToday.map((g) => {
              const lesson = g.lessons[0];
              const marked = lesson && lesson.attendances.length > 0;
              const present =
                lesson?.attendances.filter((a) => isPresent(a.status)).length ??
                0;
              const time = g.schedules[0];
              return (
                <li key={g.id}>
                  <Link
                    prefetch={false}
                    href={`/teacher/attendance/${g.id}/${today}`}
                    className={cn(
                      "hover:bg-muted/50 flex h-full flex-col gap-2 rounded-lg border p-4 transition-colors",
                      !marked && "border-primary/40",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold">{g.name}</span>
                      {time ? (
                        <span className="text-muted-foreground text-sm tabular-nums">
                          {time.startTime}–{time.endTime}
                        </span>
                      ) : (
                        <Badge variant="outline">Qo&apos;shimcha dars</Badge>
                      )}
                    </div>
                    {marked ? (
                      <span className="text-muted-foreground flex items-center gap-1.5 text-sm">
                        <CheckCircle2Icon className="text-primary size-4" />
                        Belgilangan: {present}/{lesson.attendances.length} keldi
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-sm font-medium">
                        <CircleDashedIcon className="size-4" />
                        Davomatni belgilash · {g._count.students} o&apos;quvchi
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="flex flex-col gap-3">
          <h2 className="font-semibold">Oxirgi natijalar</h2>
          {recent.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              Hali hech kim test topshirmagan.
            </p>
          ) : (
            <ul className="divide-y rounded-lg border">
              {recent.map((a) => (
                <li key={a.id}>
                  <Link
                    prefetch={false}
                    href={`/teacher/tests/${a.testId}/results/${a.id}`}
                    className="hover:bg-muted/50 flex items-center justify-between gap-3 px-4 py-3 transition-colors"
                  >
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate font-medium">
                        {a.user.fullName}
                      </span>
                      <span className="text-muted-foreground truncate text-sm">
                        {a.test.title}
                        {a.user.group && ` · ${a.user.group.name}`}
                      </span>
                    </div>
                    <div className="flex shrink-0 flex-col items-end">
                      <span className="font-semibold tabular-nums">
                        {a.score ?? 0}/{a.maxScore ?? 0}
                        <span className="text-muted-foreground ml-1 text-sm font-normal">
                          ({percent(a.score ?? 0, a.maxScore ?? 0)}%)
                        </span>
                      </span>
                      {a.finishedAt && (
                        <span className="text-muted-foreground text-xs tabular-nums">
                          {formatDateTime(a.finishedAt)}
                        </span>
                      )}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="flex flex-col gap-3">
          <div>
            <h2 className="font-semibold">Ko&apos;p dars qoldirganlar</h2>
            <p className="text-muted-foreground text-sm">
              Oxirgi {ABSENT_DAYS} kun
            </p>
          </div>
          {topMisses.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              Bu davrda dars qoldirganlar yo&apos;q.
            </p>
          ) : (
            <ul className="divide-y rounded-lg border">
              {topMisses.map((s) => (
                <li key={s.id}>
                  <Link
                    prefetch={false}
                    href={`/teacher/students/${s.id}`}
                    className="hover:bg-muted/50 flex items-center justify-between gap-3 px-4 py-3 transition-colors"
                  >
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate font-medium">{s.fullName}</span>
                      {s.group && (
                        <span className="text-muted-foreground truncate text-sm">
                          {s.group}
                        </span>
                      )}
                    </div>
                    <div className="flex shrink-0 flex-col items-end text-sm">
                      <span className="font-medium">{s.absent} kelmadi</span>
                      {s.late > 0 && (
                        <span className="text-muted-foreground">
                          {s.late} kechikdi
                        </span>
                      )}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
