import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CONTENT_TESTS } from "../../../prisma/content";
import { issueMessages, questionInputSchema } from "@/lib/validators/test";

// Tayyor bloklar (prisma/content/blocks) ilovadagi savol qoidalariga mos bo'lishi shart.
// To'g'ri javob hech qachon yagona eng uzun variant bo'lmasin (o'quvchilar shunga qarab topardi).
// Bloklar — 30 savol; imtihon mashqlari: 9-sinf — 25, 8-sinf — 25 + 5 ta rasmli amaliy savol
const isBlock = (key: string) => key.includes("-blok-");

describe("tayyor testlar mazmuni", () => {
  it("har sinfga 10 ta blok, kalitlar va nomlar takrorlanmaydi", () => {
    for (const grade of [8, 9] as const)
      expect(
        CONTENT_TESTS.filter((t) => t.grade === grade && isBlock(t.key)),
      ).toHaveLength(10);
    const keys = CONTENT_TESTS.map((t) => t.key);
    expect(new Set(keys).size).toBe(keys.length);
    const titles = CONTENT_TESTS.map((t) => t.title.uz);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("bloklar orasida bir xil savol yo'q", () => {
    const texts = CONTENT_TESTS.flatMap((t) =>
      t.questions.map((q) => `${t.grade}:${q.text.uz.toLowerCase()}`),
    );
    expect(texts.length - new Set(texts).size).toBe(0);
  });

  for (const test of CONTENT_TESTS) {
    const size = isBlock(test.key) || test.grade === 8 ? 30 : 25;
    it(`${test.key}: ${size} savol, ikki tilda to'g'ri`, () => {
      expect(test.questions).toHaveLength(size);
      expect(test.title.ru).toBeTruthy();
      const errors: string[] = [];
      test.questions.forEach((question, i) => {
        if (question.options.length !== 4) errors.push(`#${i + 1}: 4 variant`);
        if (question.image && !existsSync(join("public", question.image)))
          errors.push(`#${i + 1}: rasm topilmadi ${question.image}`);
        for (const lang of ["uz", "ru"] as const) {
          if (!question.text[lang]) errors.push(`#${i + 1} ${lang}: matn yo'q`);
          const parsed = questionInputSchema.safeParse({
            text: question.text[lang],
            type: question.type,
            points: question.points,
            options: question.options.map((o) => ({
              text: o.text[lang],
              isCorrect: o.isCorrect,
            })),
          });
          if (!parsed.success)
            errors.push(`#${i + 1} ${lang}: ${issueMessages(parsed.error)}`);
          const lengths = question.options.map((o) => o.text[lang].length);
          const correct = question.options.findIndex((o) => o.isCorrect);
          const max = Math.max(...lengths);
          if (
            lengths[correct] === max &&
            lengths.filter((l) => l === max).length === 1
          )
            errors.push(`#${i + 1} ${lang}: to'g'ri javob eng uzun`);
        }
      });
      expect(errors).toEqual([]);
    });
  }
});
