import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import { RU_COMMON } from "./ru/common";
import { RU_STAFF } from "./ru/staff";

// Har bir t("...") / msg("...") kaliti va validator xabari uchun ruscha tarjima bo'lishi shart.
// O'quvchi ko'radigan fayllar kalitlari — RU_COMMON da (klientga hammaga yuboriladi),
// xodim fayllari kalitlari — RU_COMMON yoki RU_STAFF da

const SRC = join(__dirname, "../..");

/** Faqat xodimlar ochadigan joylar (o'qituvchi, menejer, admin) */
const STAFF_PATHS = [
  "app/(teacher)/",
  "app/(manager)/",
  "app/(admin)/",
  "app/api/",
  "components/teacher/",
  "components/staff/",
  "components/manager/",
  "components/admin/",
  "components/attendance/",
  "components/risk/",
  "lib/excel.ts",
  "lib/penalties.ts",
  "lib/deletion-requests.ts",
  "lib/tests/import.ts",
  "lib/students/",
];

/** O'quvchiga ham ko'rinadigan validator xabarlari */
const COMMON_VALIDATORS = [
  "lib/validators/auth.ts",
  "lib/validators/contact.ts",
];

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory())
      return name === "generated" || name === "ui" ? [] : walk(path);
    return /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
  });
}

function unescape(s: string): string {
  return s.replace(/\\(["'\\])/g, "$1");
}

/** t("..."), t('...'), msg("...") — faqat oddiy satr literallari */
function callKeys(source: string): string[] {
  const keys: string[] = [];
  const re = /\b(?:t|msg)\(\s*(?:"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)')/g;
  for (const m of source.matchAll(re)) keys.push(unescape(m[1] ?? m[2]));
  return keys;
}

/** Zod xabarlari: .min(1, "..."), message: "...", error: "..." */
function validatorKeys(source: string): string[] {
  const keys: string[] = [];
  const re =
    /(?:\.\w+\([^()"]*,\s*|(?:message|error):\s*)"((?:[^"\\\n]|\\.)*)"/g;
  for (const m of source.matchAll(re)) keys.push(unescape(m[1]));
  return keys;
}

function collect() {
  const common = new Map<string, string>();
  const staff = new Map<string, string>();
  for (const file of walk(SRC)) {
    const rel = relative(SRC, file);
    if (rel.startsWith("lib/i18n/")) continue;
    const source = readFileSync(file, "utf8");
    const isValidator = rel.startsWith("lib/validators/");
    const keys = isValidator
      ? [...callKeys(source), ...validatorKeys(source)]
      : callKeys(source);
    const isStaff =
      STAFF_PATHS.some((p) => rel.startsWith(p)) ||
      (isValidator && !COMMON_VALIDATORS.includes(rel));
    for (const key of keys)
      if (/\p{L}/u.test(key)) (isStaff ? staff : common).set(key, rel);
  }
  return { common, staff };
}

describe("ruscha tarjima", () => {
  const { common, staff } = collect();

  it("o'quvchi ko'radigan kalitlar RU_COMMON da", () => {
    const missing = [...common].filter(([k]) => !(k in RU_COMMON));
    expect(missing.map(([k, f]) => `${f}: ${k}`)).toEqual([]);
  });

  // Xodim sahifalari (o'qituvchi, menejer, admin) keyingi bosqichda tarjima qilinadi:
  // tugagach bu tekshiruv it.skip'siz yoqiladi
  it.skip("xodim kalitlari RU_COMMON yoki RU_STAFF da", () => {
    const missing = [...staff].filter(
      ([k]) => !(k in RU_COMMON) && !(k in RU_STAFF),
    );
    expect(missing.map(([k, f]) => `${f}: ${k}`)).toEqual([]);
  });

  it("tarjimalar bo'sh emas va o'rinbosarlar mos", () => {
    const bad = Object.entries({ ...RU_COMMON, ...RU_STAFF }).filter(
      ([uz, ru]) => {
        if (!ru.trim()) return true;
        const names = (s: string) =>
          [...new Set([...s.matchAll(/\{(\w+)/g)].map((m) => m[1]))]
            .sort()
            .join(",");
        return names(uz) !== names(ru);
      },
    );
    expect(bad).toEqual([]);
  });
});
