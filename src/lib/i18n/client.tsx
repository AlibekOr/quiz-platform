"use client";

import { createContext, useCallback, useContext, useMemo } from "react";
import {
  DEFAULT_LOCALE,
  translate,
  type Dict,
  type Locale,
  type TFunction,
} from "./locale";

type I18nValue = { locale: Locale; dict: Dict | null };

const I18nContext = createContext<I18nValue>({
  locale: DEFAULT_LOCALE,
  dict: null,
});

/** Ichma-ich ishlatiladi: xodim layoutlari umumiy lug'atga o'z qismini qo'shadi */
export function I18nProvider({
  locale,
  dict,
  children,
}: {
  locale: Locale;
  dict: Dict | null;
  children: React.ReactNode;
}) {
  const parent = useContext(I18nContext);
  const merged = useMemo<Dict | null>(
    () =>
      dict && parent.dict ? { ...parent.dict, ...dict } : (dict ?? parent.dict),
    [dict, parent.dict],
  );
  const value = useMemo(() => ({ locale, dict: merged }), [locale, merged]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(I18nContext).locale;
}

export function useT(): TFunction {
  const { dict } = useContext(I18nContext);
  return useCallback<TFunction>(
    (key, params) => translate(dict, key, params),
    [dict],
  );
}
