import type { ContentOption, ContentQuestion, ContentTest } from "./types";

/**
 * Bloklar matn formatida (prisma/content/blocks/*.txt):
 *
 *   # 8 | g8-blok-21 | 8-sinf CS · Blok 21 — Oson | 8 класс CS · Блок 21 — Лёгкий | 40
 *   ? Savol matni
 *   ?? Текст вопроса
 *   + To'g'ri javob | Правильный ответ
 *   - Noto'g'ri javob | Неверный ответ
 *   ! /questions/g8/rasm.svg      (ixtiyoriy: savol rasmi, public/ ichida)
 *
 * Har bir savol — bitta to'g'ri (+) va uchta noto'g'ri (-) variant, 1 ball.
 * "|" dan keyingi ruscha matn bo'lmasa, variant ikki tilda bir xil (kod, son)
 */
export function parseBlocks(source: string, file: string): ContentTest[] {
  const tests: ContentTest[] = [];
  let test: ContentTest | null = null;
  let question: ContentQuestion | null = null;

  const fail = (line: number, message: string): never => {
    throw new Error(`${file}:${line}: ${message}`);
  };

  source.split("\n").forEach((raw, i) => {
    const line = raw.trimEnd();
    const n = i + 1;
    if (!line.trim() || line.startsWith("//")) return;

    if (line.startsWith("# ")) {
      const [grade, key, uz, ru, minutes] = line
        .slice(2)
        .split("|")
        .map((s) => s.trim());
      if ((grade !== "8" && grade !== "9") || !key || !uz || !ru)
        fail(n, "sarlavha: # sinf | kalit | nom | название | daqiqa");
      test = {
        key,
        grade: grade === "8" ? 8 : 9,
        title: { uz, ru },
        description: { uz: "", ru: "" },
        durationMin: Number(minutes) || 40,
        questions: [],
      };
      tests.push(test);
      return;
    }
    if (!test) return fail(n, "avval # sarlavha kerak");

    if (line.startsWith("?? ")) {
      if (!question || question.text.ru) return fail(n, "?? dan oldin ? kerak");
      question.text.ru = line.slice(3).trim();
      return;
    }
    if (line.startsWith("? ")) {
      question = {
        text: { uz: line.slice(2).trim(), ru: "" },
        type: "SINGLE",
        points: 1,
        options: [],
      };
      test.questions.push(question);
      return;
    }
    if (line.startsWith("! ")) {
      if (!question || question.image) return fail(n, "! dan oldin ? kerak");
      question.image = line.slice(2).trim();
      return;
    }
    if (line.startsWith("+ ") || line.startsWith("- ")) {
      if (!question) return fail(n, "variantdan oldin ? kerak");
      const body = line.slice(2);
      const sep = body.indexOf(" | ");
      const uz = (sep === -1 ? body : body.slice(0, sep)).trim();
      const ru = (sep === -1 ? body : body.slice(sep + 3)).trim();
      const option: ContentOption = {
        text: { uz, ru },
        isCorrect: line.startsWith("+"),
      };
      question.options.push(option);
      return;
    }
    fail(n, `tushunarsiz qator: ${line}`);
  });

  return tests;
}
