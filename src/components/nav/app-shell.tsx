import type { CurrentUser } from "@/lib/auth/guards";
import { studentScopeWhere } from "@/lib/auth/scope";
import { getScopeOf } from "@/lib/auth/staff";
import { db } from "@/lib/db";
import { msg } from "@/lib/i18n/locale";
import { I18nProvider } from "@/lib/i18n/client";
import { clientDict, getLocale, getT } from "@/lib/i18n/server";
import { countNewSharedTests } from "@/lib/tests/sharing";
import { MobileNav } from "./mobile-nav";
import { NavMenu, type NavVariant } from "./nav-menu";

const TITLES: Record<NavVariant, string> = {
  admin: msg("Markaz boshqaruvi"),
  teacher: msg("Test platformasi"),
  manager: msg("Menejer paneli"),
  student: msg("Test platformasi"),
};

function variantFor(user: CurrentUser | null): NavVariant {
  if (user?.role === "ADMIN") return "admin";
  if (user?.role === "TEACHER") return "teacher";
  if (user?.role === "MANAGER") return "manager";
  return "student";
}

/**
 * Barcha rollar uchun umumiy karkas: yon panel, telefonda hamburger menyu.
 * Menyu rolga qarab tanlanadi (reyting sahifalarini o'qituvchi va menejer ham ochadi).
 * Faqat ko'rinish uchun — har bir sahifa o'zi require*() chaqiradi
 */
export async function AppShell({
  user,
  children,
}: {
  user: CurrentUser | null;
  children: React.ReactNode;
}) {
  const t = await getT();
  const variant = variantFor(user);
  const title = t(TITLES[variant]);
  const badges: Record<string, number> =
    variant === "teacher" && user
      ? {
          "/teacher/requests": await db.deletionRequest.count({
            where: {
              status: "PENDING",
              student: studentScopeWhere(await getScopeOf(user)),
            },
          }),
          "/teacher/tests/shared": await countNewSharedTests(user.id),
        }
      : {};

  // Xodim sahifalari uchun lug'at faqat xodimlarga yuboriladi (o'quvchi telefoni yuklamaydi)
  const staffDict = variant === "student" ? null : await clientDict("staff");

  return (
    <I18nProvider locale={await getLocale()} dict={staffDict}>
      <div className="flex min-h-full flex-1">
        <aside className="sticky top-0 hidden h-svh w-60 shrink-0 flex-col gap-6 overflow-y-auto border-r p-4 md:flex">
          <span className="px-3 font-semibold">{title}</span>
          <NavMenu variant={variant} badges={badges} />
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center gap-2 border-b px-4 py-3 md:hidden">
            <MobileNav variant={variant} title={title} badges={badges} />
            <span className="text-muted-foreground truncate text-sm">
              {user?.fullName}
            </span>
          </header>
          <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 p-4 md:p-6">
            {children}
          </main>
        </div>
      </div>
    </I18nProvider>
  );
}
