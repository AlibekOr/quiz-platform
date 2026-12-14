import "server-only";
import { cookies } from "next/headers";
import { cache } from "react";
import {
  DEFAULT_LOCALE,
  isLocale,
  LOCALE_COOKIE,
  translate,
  type Dict,
  type Locale,
  type TFunction,
} from "./locale";
import { RU_COMMON } from "./ru/common";
import { RU_STAFF } from "./ru/staff";

const RU_ALL: Dict = { ...RU_COMMON, ...RU_STAFF };

/** Tanlangan til (cookie), bo'lmasa o'zbekcha */
export const getLocale = cache(async (): Promise<Locale> => {
  const value = (await cookies()).get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : DEFAULT_LOCALE;
});

/** Server komponentlar va actionlar uchun tarjima funksiyasi */
export async function getT(): Promise<TFunction> {
  const dict = (await getLocale()) === "ru" ? RU_ALL : null;
  return (key, params) => translate(dict, key, params);
}

/** Klientga yuboriladigan lug'at: o'zbekchada hech narsa yuborilmaydi */
export async function clientDict(
  part: "common" | "staff",
): Promise<Dict | null> {
  if ((await getLocale()) !== "ru") return null;
  return part === "common" ? RU_COMMON : RU_STAFF;
}
