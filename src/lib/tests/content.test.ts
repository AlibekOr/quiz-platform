import { describe, expect, it } from "vitest";
import { CONTENT_TESTS } from "../../../prisma/content";
import { issueMessages, questionInputSchema } from "@/lib/validators/test";

// Tayyor bloklar (prisma/content/blocks) ilovadagi savol qoidalariga mos bo'lishi shart.
// To'g'ri javob hech qachon yagona eng uzun variant bo'lmasin (o'quvchilar shunga qarab topardi)
describe("tayyor testlar mazmuni", () => {
  it("har sinfga 10 ta blok, kalitlar va nomlar takrorlanmaydi", () => {
    for (const grade of [8, 9] as const)
      expect(CONTENT_TESTS.filter((t) => t.grade === grade)).toHaveLength(10);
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
    it(`${test.key}: 30 savol, ikki tilda to'g'ri`, () => {
      expect(test.questions).toHaveLength(30);
      expect(test.title.ru).toBeTruthy();
      const errors: string[] = [];
      test.questions.forEach((question, i) => {
        if (question.options.length !== 4) errors.push(`#${i + 1}: 4 variant`);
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
