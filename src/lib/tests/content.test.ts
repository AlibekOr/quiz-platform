import { describe, expect, it } from "vitest";
import { CONTENT_TESTS } from "../../../prisma/content";
import { issueMessages, questionInputSchema } from "@/lib/validators/test";

// Tayyor testlar (prisma/content) ilovadagi savol qoidalariga mos bo'lishi shart
describe("tayyor testlar mazmuni", () => {
  it("kamida 10 ta, kalitlar takrorlanmaydi", () => {
    expect(CONTENT_TESTS.length).toBeGreaterThanOrEqual(10);
    const keys = CONTENT_TESTS.map((t) => t.key);
    expect(new Set(keys).size).toBe(keys.length);
    expect(CONTENT_TESTS.some((t) => t.grade === 8)).toBe(true);
    expect(CONTENT_TESTS.some((t) => t.grade === 9)).toBe(true);
  });

  for (const test of CONTENT_TESTS) {
    it(`${test.key}: har ikki tildagi savollar to'g'ri`, () => {
      expect(test.questions.length).toBeGreaterThanOrEqual(10);
      expect(test.title.uz && test.title.ru).toBeTruthy();
      const errors: string[] = [];
      test.questions.forEach((question, i) => {
        for (const lang of ["uz", "ru"] as const) {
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
        }
      });
      expect(errors).toEqual([]);
    });
  }
});
