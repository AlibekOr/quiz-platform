import type { Metadata } from "next";
import Link from "next/link";
import { DownloadIcon, FileSpreadsheetIcon } from "lucide-react";
import { AddStudentButton } from "@/components/teacher/students/add-student-button";
import { StudentFilters } from "@/components/teacher/students/student-filters";
import { StudentsTable } from "@/components/teacher/students/students-table";
import type { StudentRow } from "@/components/teacher/students/types";
import { buttonVariants } from "@/components/ui/button";
import { groupScopeWhere, studentScopeWhere } from "@/lib/auth/scope";
import { requireTeacherScope } from "@/lib/auth/staff";
import { groupLabel } from "@/lib/group-label";
import { db } from "@/lib/db";
import { teacherProfileSelect } from "@/lib/students/profile-select";
import { studentListWhere } from "@/lib/students/search";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("O'quvchilar") };
}

function param(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

export default async function StudentsPage({
  searchParams,
}: PageProps<"/teacher/students">) {
  const { scope } = await requireTeacherScope();
  const params = await searchParams;
  const q = param(params.q).slice(0, 100);
  const group = param(params.group);

  const where = {
    ...studentListWhere({ q, group, archived: false }),
    ...studentScopeWhere(scope),
  };

  const [groupRows, students] = await Promise.all([
    db.group.findMany({
      where: groupScopeWhere(scope),
      orderBy: { name: "asc" },
      select: { id: true, name: true, code: true },
    }),
    db.user.findMany({
      where,
      orderBy: [{ group: { name: "asc" } }, { fullName: "asc" }],
      select: {
        id: true,
        fullName: true,
        username: true,
        isActive: true,
        archivedAt: true,
        groupId: true,
        group: { select: { name: true, code: true } },
        profile: { select: teacherProfileSelect },
        deletionRequests: {
          where: { status: "PENDING" },
          select: { id: true },
        },
      },
    }),
  ]);
  const groups = groupRows.map((g) => ({ id: g.id, name: groupLabel(g) }));

  const rows: StudentRow[] = students.map(
    ({ group, archivedAt, deletionRequests, ...s }) => ({
      ...s,
      archived: archivedAt !== null,
      groupName: group ? groupLabel(group) : null,
      deletionPending: deletionRequests.length > 0,
    }),
  );

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold">O&apos;quvchilar</h1>
        <div className="flex flex-col gap-2 sm:flex-row">
          {/* Eksport joriy guruh filtri bo'yicha (filtr bo'lmasa — hammasi) */}
          <a
            href={`/api/students/export${group && group !== "none" ? `?groupId=${encodeURIComponent(group)}` : ""}`}
            className={buttonVariants({ variant: "outline" })}
          >
            <DownloadIcon />
            Excel&apos;ga eksport
          </a>
          <Link
            prefetch={false}
            href="/teacher/students/import"
            className={buttonVariants({ variant: "outline" })}
          >
            <FileSpreadsheetIcon />
            Excel&apos;dan import
          </Link>
          <AddStudentButton groups={groups} />
        </div>
      </div>

      {groups.length === 0 && (
        <p className="text-muted-foreground text-sm">
          O&apos;quvchi qo&apos;shishdan oldin{" "}
          <Link prefetch={false} href="/teacher/groups" className="underline">
            guruh yarating
          </Link>
          .
        </p>
      )}

      <StudentFilters groups={groups} />

      {rows.length === 0 ? (
        <p className="text-muted-foreground">
          {q || group ? "Hech narsa topilmadi." : "Hali o'quvchi yo'q."}
        </p>
      ) : (
        <StudentsTable rows={rows} groups={groups} />
      )}
    </>
  );
}
