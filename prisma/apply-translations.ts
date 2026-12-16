// Ruschasiz qo'shilgan testlarga ruscha tarjimani yozadi (prisma/content/translations/*.json).
//
//   pnpm db:apply-translations --dry-run   # nechta yozilishini ko'rsatish
//   pnpm db:apply-translations
//   pnpm db:apply-translations --bank      # savollar bankini ham (bankda textRu ustuni bo'lsa)
//
// Savol o'zbekcha matni bo'yicha topiladi (barcha o'qituvchilarning nusxalarida), variant —
// shu savol ichida o'zbekcha matni bo'yicha. Faqat bo'sh textRu / titleRu to'ldiriladi:
// o'zbekcha matn, to'g'ri javoblar va oldin yozilgan tarjimalar o'zgarmaydi. Hech narsa o'chirilmaydi
import "dotenv/config";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

type Side = { text: string; options: string[] };
type Entry = { uz: Side; ru: Side };

const DIR = join(__dirname, "content", "translations");

/** "8-sinf CS · Blok 01 — Oson" → "8 класс CS · Блок 01 — Лёгкий" */
const LEVELS: Record<string, string> = {
  Oson: "Лёгкий",
  "O'rta": "Средний",
  Qiyin: "Сложный",
};
function translateTitle(title: string): string | null {
  const block = title.match(/^(\d)-sinf (.+) · Blok (\d+) — (.+)$/);
  if (block) {
    const levels = block[4].split(" + ").map((l) => LEVELS[l]);
    if (levels.some((l) => !l)) return null;
    return `${block[1]} класс ${block[2]} · Блок ${block[3]} — ${levels.join(" + ")}`;
  }
  const final = title.match(
    /^(\d)-sinf (.+) · Yakuniy nazorat — (\d+)-variant$/,
  );
  if (final)
    return `${final[1]} класс ${final[2]} · Итоговый контроль — вариант ${final[3]}`;
  return null;
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const withBank = process.argv.includes("--bank");
  const entries: Entry[] = readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .flatMap((f) => JSON.parse(readFileSync(join(DIR, f), "utf8")) as Entry[]);
  console.log(
    `Tarjimalar: ${entries.length} savol${dryRun ? " — dry run" : ""}`,
  );

  const tests = await db.test.findMany({
    where: { titleRu: null },
    select: { id: true, title: true },
  });
  const titled = tests.flatMap((t) => {
    const ru = translateTitle(t.title);
    return ru ? [{ id: t.id, ru }] : [];
  });
  console.log(`Test nomlari: ${titled.length}`);
  if (!dryRun)
    for (const t of titled)
      await db.test.update({ where: { id: t.id }, data: { titleRu: t.ru } });

  let questions = 0;
  let options = 0;
  let bankQuestions = 0;
  for (const [i, { uz, ru }] of entries.entries()) {
    const where = { text: uz.text, textRu: null };
    // Bir xil variantlar (kod, son) uchun tarjima yozilmaydi — o'zbekchasi ko'rsatiladi
    const opts = uz.options.flatMap((text, k) =>
      ru.options[k] !== text ? [{ text, ru: ru.options[k] }] : [],
    );
    if (dryRun) {
      questions += await db.question.count({ where });
      continue;
    }
    questions += (
      await db.question.updateMany({ where, data: { textRu: ru.text } })
    ).count;
    for (const o of opts)
      options += (
        await db.option.updateMany({
          where: { text: o.text, textRu: null, question: { text: uz.text } },
          data: { textRu: o.ru },
        })
      ).count;
    if (withBank) {
      bankQuestions += (
        await db.bankQuestion.updateMany({ where, data: { textRu: ru.text } })
      ).count;
      for (const o of opts)
        await db.bankOption.updateMany({
          where: {
            text: o.text,
            textRu: null,
            bankQuestion: { text: uz.text },
          },
          data: { textRu: o.ru },
        });
    }
    if ((i + 1) % 100 === 0) console.log(`  ${i + 1} / ${entries.length}`);
  }
  console.log(
    `Savollar: ${questions}${dryRun ? " (yoziladi)" : `, variantlar: ${options}`}` +
      (withBank ? `, bankdagi savollar: ${bankQuestions}` : ""),
  );
}

main()
  .catch((e: unknown) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
