"use client";

import { useEffect, useId, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArchiveIcon,
  BookOpenCheckIcon,
  BriefcaseIcon,
  CalendarCheckIcon,
  CalendarRangeIcon,
  ChevronDownIcon,
  ClipboardCheckIcon,
  ClipboardListIcon,
  GavelIcon,
  GraduationCapIcon,
  InboxIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  MapPinIcon,
  SettingsIcon,
  Share2Icon,
  SlidersHorizontalIcon,
  TableIcon,
  TrophyIcon,
  UserIcon,
  UsersIcon,
  UsersRoundIcon,
  type LucideIcon,
  LibraryIcon,
  MedalIcon,
  SirenIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { logout } from "@/lib/auth/actions";
import { useT } from "@/lib/i18n/client";
import { msg } from "@/lib/i18n/locale";
import {
  activeGroupId,
  activeHref,
  flattenNav,
  groupBadge,
  isGroupOpen,
  isNavGroup,
  parseOpenState,
  type NavGroupItem,
  type NavLinkItem,
} from "@/lib/nav";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeSwitcher } from "./theme-switcher";

/**
 * prefetch — Link oldindan yuklansinmi. Har bir prefetch — Vercel'da alohida funksiya
 * chaqiruvi, shuning uchun faqat eng ko'p ochiladigan 1-2 sahifada yoqilgan
 */
type MenuLink = NavLinkItem & { icon: LucideIcon; prefetch?: boolean };
type MenuGroup = NavGroupItem<MenuLink> & { icon: LucideIcon };
type MenuItem = MenuLink | MenuGroup;

export type NavVariant = "admin" | "teacher" | "manager" | "student";

const PROFILE: MenuLink = {
  href: "/profile",
  label: msg("Profil"),
  icon: UserIcon,
};

// Ikonkalar server'dan prop sifatida o'tkazilmaydi — ro'yxatlar shu yerda
const MENUS: Record<NavVariant, { main: MenuItem[]; footer: MenuLink[] }> = {
  admin: {
    main: [
      {
        href: "/admin",
        label: msg("Statistika"),
        icon: LayoutDashboardIcon,
        exact: true,
        prefetch: true,
      },
      { href: "/admin/regions", label: msg("Regionlar"), icon: MapPinIcon },
      {
        href: "/admin/teachers",
        label: msg("O'qituvchilar"),
        icon: GraduationCapIcon,
      },
      {
        href: "/admin/managers",
        label: msg("Menejerlar"),
        icon: BriefcaseIcon,
      },
      { href: "/admin/groups", label: msg("Guruhlar"), icon: UsersRoundIcon },
      { href: "/admin/students", label: msg("O'quvchilar"), icon: UsersIcon },
      {
        id: "tests",
        label: msg("Testlar"),
        icon: ClipboardListIcon,
        children: [
          {
            href: "/admin/tests",
            label: msg("Barcha testlar"),
            icon: ClipboardListIcon,
          },
          {
            href: "/admin/bank",
            label: msg("Savollar banki"),
            icon: LibraryIcon,
          },
        ],
      },
      { href: "/leaderboard", label: msg("Reyting"), icon: TrophyIcon },
    ],
    footer: [PROFILE],
  },
  teacher: {
    main: [
      {
        href: "/teacher",
        label: msg("Bosh sahifa"),
        icon: LayoutDashboardIcon,
        exact: true,
        prefetch: true,
      },
      { href: "/teacher/groups", label: msg("Guruhlar"), icon: UsersRoundIcon },
      { href: "/teacher/students", label: msg("O'quvchilar"), icon: UsersIcon },
      {
        href: "/teacher/risk",
        label: msg("Xavf ostidagilar"),
        icon: TriangleAlertIcon,
        exact: true,
      },
      {
        id: "attendance",
        label: msg("Davomat"),
        icon: CalendarCheckIcon,
        children: [
          {
            href: "/teacher/attendance",
            label: msg("Davomat yuritish"),
            icon: ClipboardCheckIcon,
            prefetch: true,
          },
          {
            href: "/teacher/attendance/report",
            label: msg("Davomat hisoboti"),
            icon: TableIcon,
          },
        ],
      },
      {
        id: "tests",
        label: msg("Testlar"),
        icon: ClipboardListIcon,
        children: [
          {
            href: "/teacher/tests",
            label: msg("Barcha testlar"),
            icon: ClipboardListIcon,
          },
          {
            href: "/teacher/tests/leaderboard",
            label: msg("Test reytingi"),
            icon: MedalIcon,
          },
          {
            href: "/teacher/tests/shared",
            label: msg("Menga ulashilgan"),
            icon: Share2Icon,
          },
          {
            href: "/teacher/bank",
            label: msg("Savollar banki"),
            icon: LibraryIcon,
          },
        ],
      },
      {
        id: "grading",
        label: msg("Umumiy baholash"),
        icon: GraduationCapIcon,
        children: [
          {
            href: "/teacher/homework",
            label: msg("Uyga vazifalar"),
            icon: BookOpenCheckIcon,
          },
          {
            href: "/teacher/grades",
            label: msg("Baholar"),
            icon: GraduationCapIcon,
          },
          { href: "/leaderboard", label: msg("Reyting"), icon: TrophyIcon },
        ],
      },
      {
        id: "settings",
        label: msg("Sozlamalar"),
        icon: SettingsIcon,
        children: [
          {
            href: "/teacher/managers",
            label: msg("Menejerlar"),
            icon: BriefcaseIcon,
          },
          {
            href: "/teacher/requests",
            label: msg("So'rovlar"),
            icon: InboxIcon,
          },
          {
            href: "/teacher/templates",
            label: msg("Baholash shablonlari"),
            icon: SlidersHorizontalIcon,
          },
          {
            href: "/teacher/risk/settings",
            label: msg("Xavf sozlamalari"),
            icon: SirenIcon,
          },
          {
            href: "/teacher/penalties",
            label: msg("Jarima shablonlari"),
            icon: GavelIcon,
          },
          {
            href: "/teacher/semesters",
            label: msg("Semestrlar"),
            icon: CalendarRangeIcon,
          },
          { href: "/teacher/archive", label: msg("Arxiv"), icon: ArchiveIcon },
        ],
      },
    ],
    footer: [PROFILE],
  },
  manager: {
    main: [
      {
        href: "/manager",
        label: msg("Bosh sahifa"),
        icon: LayoutDashboardIcon,
        exact: true,
        prefetch: true,
      },
      {
        href: "/manager/students",
        label: msg("O'quvchilar"),
        icon: UsersIcon,
        prefetch: true,
      },
      {
        href: "/manager/attendance",
        label: msg("Davomat"),
        icon: CalendarCheckIcon,
      },
      {
        id: "tests",
        label: msg("Testlar"),
        icon: ClipboardListIcon,
        children: [
          {
            href: "/manager/tests",
            label: msg("Barcha testlar"),
            icon: ClipboardListIcon,
          },
          {
            href: "/manager/tests/leaderboard",
            label: msg("Test reytingi"),
            icon: MedalIcon,
          },
        ],
      },
      { href: "/leaderboard", label: msg("Reyting"), icon: TrophyIcon },
      { href: "/manager/requests", label: msg("So'rovlarim"), icon: InboxIcon },
    ],
    footer: [PROFILE],
  },
  student: {
    main: [
      {
        href: "/dashboard",
        label: msg("Bosh sahifa"),
        icon: LayoutDashboardIcon,
        exact: true,
        prefetch: true,
      },
      {
        href: "/homework",
        label: msg("Vazifalar"),
        icon: BookOpenCheckIcon,
        prefetch: true,
      },
      { href: "/grades", label: msg("Baholarim"), icon: GraduationCapIcon },
      { href: "/leaderboard", label: msg("Reyting"), icon: TrophyIcon },
      {
        id: "tests",
        label: msg("Testlar"),
        icon: ClipboardListIcon,
        children: [
          {
            href: "/tests",
            label: msg("Testlarim"),
            icon: ClipboardListIcon,
          },
          {
            href: "/tests/leaderboard",
            label: msg("Test reytingi"),
            icon: MedalIcon,
          },
        ],
      },
    ],
    footer: [PROFILE],
  },
};

// ---------- Ochiq/yopiq holat: localStorage (yon panel va mobil menyu bir xil) ----------

const listeners = new Set<() => void>();
/** localStorage ishlamasa (yashirin rejim) — sahifa ochiq turguncha xotirada */
const memory = new Map<string, string>();

function readState(key: string): string | null {
  try {
    return window.localStorage.getItem(key) ?? memory.get(key) ?? null;
  } catch {
    return memory.get(key) ?? null;
  }
}

function writeState(key: string, value: string) {
  memory.set(key, value);
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // saqlab bo'lmadi — xotiradagi qiymat yetarli
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function setGroupOpen(key: string, groupId: string, open: boolean) {
  const current = parseOpenState(readState(key));
  if (current[groupId] === open) return;
  writeState(key, JSON.stringify({ ...current, [groupId]: open }));
}

// ---------- Komponentlar ----------

const ITEM_CLASS =
  "text-muted-foreground hover:bg-accent hover:text-accent-foreground flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors";

function CountBadge({ count }: { count: number }) {
  const t = useT();
  if (count <= 0) return null;
  return (
    <Badge
      variant="destructive"
      aria-label={t("{count} ta kutilmoqda", { count })}
    >
      {count}
    </Badge>
  );
}

function NavLinkRow({
  link,
  active,
  count,
  onNavigate,
}: {
  link: MenuLink;
  active: boolean;
  count: number;
  onNavigate?: () => void;
}) {
  const t = useT();
  const Icon = link.icon;
  return (
    <Link
      href={link.href}
      // Default (auto): dinamik sahifada faqat loading.tsx gacha yuklanadi
      prefetch={link.prefetch ? undefined : false}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(ITEM_CLASS, active && "bg-accent text-accent-foreground")}
    >
      <Icon className="size-4" />
      <span className="flex-1">{t(link.label)}</span>
      <CountBadge count={count} />
    </Link>
  );
}

function NavGroupRow({
  group,
  open,
  onToggle,
  active,
  badges,
  onNavigate,
}: {
  group: MenuGroup;
  open: boolean;
  onToggle: () => void;
  active: string | null;
  badges: Record<string, number>;
  onNavigate?: () => void;
}) {
  const t = useT();
  const listId = useId();
  const Icon = group.icon;
  const containsActive = group.children.some((c) => c.href === active);
  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={listId}
        className={cn(ITEM_CLASS, containsActive && "text-foreground")}
      >
        <Icon className="size-4" />
        <span className="flex-1 text-left">{t(group.label)}</span>
        {!open && <CountBadge count={groupBadge(group, badges)} />}
        <ChevronDownIcon
          className={cn("size-4 transition-transform", open && "rotate-180")}
        />
      </button>
      <div
        id={listId}
        hidden={!open}
        className="ml-4 flex flex-col gap-1 border-l pl-2"
      >
        {group.children.map((link) => (
          <NavLinkRow
            key={link.href}
            link={link}
            active={link.href === active}
            count={badges[link.href] ?? 0}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </div>
  );
}

/** Yon panel va mobil menyu mazmuni: asosiy bandlar, pastda Profil va Chiqish */
export function NavMenu({
  variant,
  badges = {},
  onNavigate,
}: {
  variant: NavVariant;
  /** href -> son (masalan, kutilayotgan so'rovlar); 0 bo'lsa ko'rsatilmaydi */
  badges?: Record<string, number>;
  onNavigate?: () => void;
}) {
  const t = useT();
  const pathname = usePathname();
  const { main, footer } = MENUS[variant];
  const active = activeHref(pathname, [...flattenNav(main), ...footer]);
  const activeGroup = activeGroupId(main, active);
  const storageKey = `nav-open:${variant}`;
  const openState = parseOpenState(
    useSyncExternalStore(
      subscribe,
      () => readState(storageKey),
      () => null,
    ),
  );

  // Boshqa guruhdagi sahifaga o'tilganda o'sha guruh ochiladi (holat saqlanadi)
  useEffect(() => {
    if (activeGroup) setGroupOpen(storageKey, activeGroup, true);
  }, [storageKey, activeGroup]);

  return (
    <nav className="flex flex-1 flex-col gap-1">
      {main.map((item) => {
        if (!isNavGroup(item))
          return (
            <NavLinkRow
              key={item.href}
              link={item}
              active={item.href === active}
              count={badges[item.href] ?? 0}
              onNavigate={onNavigate}
            />
          );
        const open = isGroupOpen(item.id, openState, activeGroup);
        return (
          <NavGroupRow
            key={item.id}
            group={item}
            open={open}
            onToggle={() => setGroupOpen(storageKey, item.id, !open)}
            active={active}
            badges={badges}
            onNavigate={onNavigate}
          />
        );
      })}

      <div className="mt-auto flex flex-col gap-1 pt-4">
        <Separator className="mb-2" />
        {footer.map((link) => (
          <NavLinkRow
            key={link.href}
            link={link}
            active={link.href === active}
            count={0}
            onNavigate={onNavigate}
          />
        ))}
        <LanguageSwitcher className="px-3 py-1" />
        <ThemeSwitcher className="px-3 py-1" />
        <form action={logout}>
          <button type="submit" className={ITEM_CLASS}>
            <LogOutIcon className="size-4" />
            <span className="flex-1 text-left">{t("Chiqish")}</span>
          </button>
        </form>
      </div>
    </nav>
  );
}
