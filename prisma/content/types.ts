// Tayyor testlar mazmuni (o'zbekcha + ruscha). Bazaga prisma/import-tests.ts yozadi

export type Bilingual = { uz: string; ru: string };

export type ContentOption = { text: Bilingual; isCorrect: boolean };

export type ContentQuestion = {
  text: Bilingual;
  /** Savol rasmi: public/ ichidagi yo'l, masalan "/questions/g8/sum.svg" */
  image?: string;
  type: "SINGLE" | "MULTIPLE";
  points: number;
  options: ContentOption[];
};

export type ContentTest = {
  /** Barqaror kalit: qayta importda testni topish uchun */
  key: string;
  grade: 8 | 9;
  title: Bilingual;
  description: Bilingual;
  durationMin: number;
  questions: ContentQuestion[];
};

/**
 * Savol: variantlar [uz, ru] juftliklari. `correct` — bitta indeks (SINGLE)
 * yoki indekslar massivi (MULTIPLE). Ball berilmasa: SINGLE — 1, MULTIPLE — 2
 */
export function q(
  uz: string,
  ru: string,
  options: readonly (readonly [string, string])[],
  correct: number | readonly number[],
  points?: number,
): ContentQuestion {
  const indices: readonly number[] =
    typeof correct === "number" ? [correct] : correct;
  const multiple = typeof correct !== "number";
  return {
    text: { uz, ru },
    type: multiple ? "MULTIPLE" : "SINGLE",
    points: points ?? (multiple ? 2 : 1),
    options: options.map(([ouz, oru], i) => ({
      text: { uz: ouz, ru: oru },
      isCorrect: indices.includes(i),
    })),
  };
}
