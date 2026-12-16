"use client";

import { useSyncExternalStore } from "react";
import { MonitorIcon, MoonIcon, SunIcon, SunMoonIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useT } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";

const THEMES = [
  { value: "light", label: "Yorug'", Icon: SunIcon },
  { value: "dark", label: "Qorong'i", Icon: MoonIcon },
  { value: "system", label: "Tizim", Icon: MonitorIcon },
] as const;

const noop = () => () => {};

/** Yorug' / qorong'i / tizim mavzusi: tanlov brauzerda (localStorage) saqlanadi */
export function ThemeSwitcher({ className }: { className?: string }) {
  const t = useT();
  const { theme, setTheme } = useTheme();
  // Serverda tanlov noma'lum: gidratatsiyadan keyingina faol tugma belgilanadi
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

  return (
    <div
      role="group"
      aria-label={t("Mavzu")}
      className={cn("flex items-center gap-2", className)}
    >
      <SunMoonIcon className="text-muted-foreground size-4 shrink-0" />
      <div className="bg-muted flex flex-1 rounded-md p-0.5">
        {THEMES.map(({ value, label, Icon }) => {
          const active = mounted && theme === value;
          return (
            <button
              key={value}
              type="button"
              title={t(label)}
              aria-label={t(label)}
              aria-pressed={active}
              onClick={() => setTheme(value)}
              className={cn(
                "flex flex-1 items-center justify-center rounded px-2 py-1 transition-colors",
                active
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="size-3.5" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
