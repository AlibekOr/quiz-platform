import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2Icon, CircleDashedIcon } from "lucide-react";
import { AttendanceDatePicker } from "@/components/teacher/attendance/date-picker";
import { ExtraLesson } from "@/components/teacher/attendance/extra-lesson";
import {
  HomeworkSuggestion,
  MissingHomeworkList,
} from "@/components/teacher/homework/missing-homework";
import { Badge } from "@/components/ui/badge";
import { canAccessGroup, groupScopeWhere } from "@/lib/auth/scope";
import { requireTeacherScope } from "@/lib/auth/staff";
import { getScheduleRows, schedulesOf } from "@/lib/cached-data";
import { groupLabel } from "@/lib/group-label";
import { db } from "@/lib/db";
import { isPresent } from "@/lib/attendance";
import {
  getHomeworkPrefill,
  getMissingHomeworkLessons,
} from "@/lib/homework-data";
import {
  formatDate,
  isValidDateStr,
  toDbDate,
  todayInTashkent,
  weekdayLong,
  weekdayOf,
} from "@/lib/time";
import { cn } from "@/lib/utils";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("Davomat") };
}

export default async function AttendancePage({
  searchParams,
}: PageProps<"/teacher/attendance">) {
  const { scope } = await requireTeacherScope();
  const today = todayInTashkent();
  const params = await searchParams;
  const requested = params.date;
  const date =
    typeof requested === "string" &&
    isValidDateStr(requested) &&
    requested <= today
      ? requested
      : today;
  const weekday = weekdayOf(date);

  const [groupRows, scheduleRows] = await Promise.all([
    db.group.findMany({
      where: groupScopeWhere(scope),
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        code: true,
        lessons: {
          where: { date: toDbDate(date) },
          select: { topic: true, attendances: { select: { status: true } } },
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
    getScheduleRows(),
  ]);

  // Dars jadvali keshdan (lib/cached-data.ts)
  const groups = groupRows.map((g) => ({
    ...g,
    schedules: schedulesOf(scheduleRows, g.id, weekday),
  }));

  // Jadval bo'yicha shu kuni darsi bor guruhlar + shu kunga qo'shimcha dars belgilanganlar
  const lessonsToday = groups
    .filter((g) => g.schedules.length > 0 || g.lessons.length > 0)
    .sort((a, b) =>
      (a.schedules[0]?.startTime ?? "99").localeCompare(
        b.schedules[0]?.startTime ?? "99",
      ),
    );
  const others = groups.filter((g) => !lessonsToday.includes(g));

  // Davomat saqlangandan keyin (?homework=<groupId>): shu darsga vazifa berish taklifi
  const savedGroup =
    typeof params.homework === "string" &&
    canAccessGroup(scope, params.homework)
      ? params.homework
      : null;
  const savedLesson = savedGroup
    ? await db.lesson.findUnique({
        where: { groupId_date: { groupId: savedGroup, date: toDbDate(date) } },
        select: { id: true },
      })
    : null;
  const [suggestion, missing] = await Promise.all([
    savedLesson ? getHomeworkPrefill(savedLesson.id) : null,
    getMissingHomeworkLessons(scope),
  ]);

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Davomat</h1>
          <p className="text-muted-foreground text-sm">
            {formatDate(date)}, {weekdayLong(weekday).toLowerCase()}
            {date === today && " (bugun)"}
          </p>
        </div>
        <AttendanceDatePicker date={date} max={today} />
      </div>

      {suggestion && <HomeworkSuggestion lesson={suggestion} />}
      <MissingHomeworkList
        lessons={missing.filter((m) => m.lessonId !== suggestion?.lessonId)}
      />

      {lessonsToday.length === 0 ? (
        <p className="text-muted-foreground">
          Bu kuni jadval bo&apos;yicha dars yo&apos;q.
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
                  href={`/teacher/attendance/${g.id}/${date}`}
                  className={cn(
                    "hover:bg-muted/50 flex h-full flex-col gap-2 rounded-lg border p-4 transition-colors",
                    !marked && "border-primary/40",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold">{groupLabel(g)}</span>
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
                      Belgilanmagan · {g._count.students} o&apos;quvchi
                    </span>
                  )}
                  {lesson?.topic && (
                    <span className="text-muted-foreground truncate text-sm">
                      {lesson.topic}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      <ExtraLesson
        date={date}
        groups={others.map((g) => ({ id: g.id, name: groupLabel(g) }))}
      />
    </>
  );
}
