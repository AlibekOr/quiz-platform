// Interfeys tili (sof funksiyalar: server va klient uchun umumiy).
// Kalit — o'zbekcha matnning o'zi: tarjima bo'lmasa o'zbekchasi ko'rinadi

export const LOCALES = ["uz", "ru"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "uz";
export const LOCALE_COOKIE = "lang";

export const LOCALE_NAMES: Record<Locale, string> = {
  uz: "O'zbekcha",
  ru: "Русский",
};

export type Dict = Readonly<Record<string, string>>;
export type TParams = Readonly<Record<string, string | number>>;
export type TFunction = (key: string, params?: TParams) => string;

export function isLocale(value: unknown): value is Locale {
  return value === "uz" || value === "ru";
}

/** Rus tilida son shakli: 1 вопрос, 2 вопроса, 5 вопросов */
export function ruPlural(
  n: number,
  one: string,
  few: string,
  many: string,
): string {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

/**
 * Tarjima: `{name}` — qiymat, `{n|вопрос|вопроса|вопросов}` — son shakli.
 * Lug'atda bo'lmasa kalitning o'zi (o'zbekcha) qaytadi
 */
export function translate(
  dict: Dict | null,
  key: string,
  params?: TParams,
): string {
  const template = dict?.[key] ?? key;
  if (!params) return template;
  return template.replace(
    /\{(\w+)(?:\|([^|}]*)\|([^|}]*)\|([^}]*))?\}/g,
    (match, name: string, one?: string, few?: string, many?: string) => {
      if (!(name in params)) return match;
      const value = params[name];
      if (one === undefined || few === undefined || many === undefined)
        return String(value);
      return ruPlural(Number(value), one, few, many);
    },
  );
}

/** Lug'at uchun belgi: matn o'zgarmaydi, faqat tarjima kaliti ekanini bildiradi */
export function msg(key: string): string {
  return key;
}

/** Ikki tilli mazmun (test, savol, variant): rus tili tanlangan va tarjima bor bo'lsa — ruscha */
export function pickLocalized(
  locale: Locale,
  uz: string,
  ru: string | null | undefined,
): string {
  return locale === "ru" && ru && ru.trim() ? ru : uz;
}
