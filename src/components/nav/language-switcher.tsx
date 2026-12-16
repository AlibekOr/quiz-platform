"use client";

import { useTransition } from "react";
import { LanguagesIcon } from "lucide-react";
import { setLocale } from "@/lib/i18n/actions";
import { useLocale } from "@/lib/i18n/client";
import { LOCALE_NAMES, LOCALES } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";

/**
 * O'zbekcha / Русский almashtirgich: tanlov cookie'da saqlanadi, sahifa yangilanadi.
 * compact — test sahifasi sarlavhasi uchun (UZ / RU, ikonkasiz)
 */
export function LanguageSwitcher({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const current = useLocale();
  const [pending, startTransition] = useTransition();

  return (
    <div
      role="group"
      aria-label="Til / Язык"
      className={cn("flex items-center gap-2", className)}
    >
      {!compact && (
        <LanguagesIcon className="text-muted-foreground size-4 shrink-0" />
      )}
      <div className="bg-muted flex flex-1 rounded-md p-0.5">
        {LOCALES.map((locale) => (
          <button
            key={locale}
            type="button"
            lang={locale}
            disabled={pending}
            aria-pressed={locale === current}
            onClick={() => {
              if (locale !== current) startTransition(() => setLocale(locale));
            }}
            className={cn(
              "flex-1 rounded px-2 py-1 text-xs font-medium transition-colors disabled:opacity-60",
              locale === current
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {compact ? locale.toUpperCase() : LOCALE_NAMES[locale]}
          </button>
        ))}
      </div>
    </div>
  );
}
