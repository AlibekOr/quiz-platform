// 1-chorak yakuniy nazorat variantlarini bloklardan yig'adi (har sinfga alohida).
//
//   pnpm db:build-finals --teacher=<username> --dry-run
//   pnpm db:build-finals --teacher=<username>
//
// Manba — o'qituvchining shu sinf bloklari ("8-sinf CS · Blok ...", "9-sinf UX/UI · Blok ...").
// Har variant 30 savol: qiyinlik bo'yicha mutanosib, variantlar o'zaro takrorlanmaydi.
// Eng qiyin 5 savol — 5 balldan, qolgan 25 tasi — 3 balldan (jami 100).
// Faqat yangi test yaratadi; shu nomli test bo'lsa, o'tkazib yuboriladi. Hech narsa o'chirilmaydi
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

const VARIANTS = 20;
const PER_VARIANT = 30;
const HARD_POINTS = 5;
const HARD_COUNT = 5;
const BASE_POINTS = 3;

const GRADES = [
  {
    source: "8-sinf CS · Blok",
    title: (n: string) => `8-sinf CS · 1-chorak yakuniy nazorat — ${n}-variant`,
    titleRu: (n: string) =>
      `8 класс CS · Итоговый контроль 1-й четверти — вариант ${n}`,
  },
  {
    source: "9-sinf UX/UI · Blok",
    title: (n: string) =>
      `9-sinf UX/UI · 1-chorak yakuniy nazorat — ${n}-variant`,
    titleRu: (n: string) =>
      `9 класс UX/UI · Итоговый контроль 1-й четверти — вариант ${n}`,
  },
];

type Option = { text: string; textRu: string | null; isCorrect: boolean };
type PoolQuestion = {
  text: string;
  textRu: string | null;
  options: Option[];
  level: 1 | 2 | 3;
};

function arg(name: string): string | undefined {
  const prefix = `--${name}=`;
  return process.argv.find((a) => a.startsWith(prefix))?.slice(prefix.length);
}

/** Blok nomidan qiyinlik: "Qiyin" — 3, "O'rta" (shu jumladan "O'rta + Qiyin") — 2, qolgani — 1 */
function levelOf(title: string): 1 | 2 | 3 {
  if (title.includes("O'rta")) return 2;
  if (title.includes("Qiyin")) return 3;
  return 1;
}

/** Takrorlanadigan aralashtirish (har ishga tushirishda bir xil natija) */
function seededShuffle<T>(items: T[], seed: number): T[] {
  const out = [...items];
  let s = seed;
  const rnd = () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

async function main() {
  const username = arg("teacher");
  const dryRun = process.argv.includes("--dry-run");
  if (!username) throw new Error("--teacher=<username> berilmagan");
  const teacher = await db.user.findUnique({
    where: { username },
    select: { id: true, role: true, fullName: true },
  });
  if (!teacher || teacher.role !== "TEACHER")
    throw new Error(`"${username}" nomli o'qituvchi topilmadi`);
  console.log(`O'qituvchi: ${teacher.fullName}${dryRun ? " — dry run" : ""}`);

  for (const [gi, grade] of GRADES.entries()) {
    const blocks = await db.test.findMany({
      where: { ownerId: teacher.id, title: { startsWith: grade.source } },
      orderBy: { title: "asc" },
      select: {
        title: true,
        questions: {
          orderBy: { order: "asc" },
          select: {
            text: true,
            textRu: true,
            options: {
              orderBy: { order: "asc" },
              select: { text: true, textRu: true, isCorrect: true },
            },
          },
        },
      },
    });

    // Bir xil savol bir nechta blokda bo'lsa, bir marta olinadi
    const seen = new Set<string>();
    const pool: PoolQuestion[] = [];
    for (const block of blocks)
      for (const q of block.questions) {
        const key = q.text.trim().toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        pool.push({ ...q, level: levelOf(block.title) });
      }

    const need = VARIANTS * PER_VARIANT;
    console.log(
      `${grade.source}: ${blocks.length} blok, ${pool.length} noyob savol (kerak: ${need})`,
    );
    if (pool.length < need) throw new Error("Savollar yetarli emas");

    // Har qiyinlikdan variantga mutanosib ulush
    const buckets = ([1, 2, 3] as const).map((level) =>
      seededShuffle(
        pool.filter((q) => q.level === level),
        2026 + gi * 10 + level,
      ),
    );
    const quotas = buckets.map((b) =>
      Math.floor((PER_VARIANT * b.length) / pool.length),
    );
    // Yaxlitlashda qolgan o'rinlar eng katta guruhga
    const biggest = quotas.indexOf(Math.max(...quotas));
    quotas[biggest] += PER_VARIANT - quotas.reduce((a, b) => a + b, 0);
    buckets.forEach((b, i) => {
      if (b.length < quotas[i] * VARIANTS)
        throw new Error(`Qiyinlik ${i + 1}: savollar yetarli emas`);
    });
    console.log(
      `  har variantda: oson ${quotas[0]}, o'rta ${quotas[1]}, qiyin ${quotas[2]}`,
    );

    for (let v = 0; v < VARIANTS; v++) {
      const n = String(v + 1).padStart(2, "0");
      const title = grade.title(n);
      // Qiyinlari oldinda: birinchi HARD_COUNT tasi yuqori ball oladi
      const picked = [2, 1, 0].flatMap((i) =>
        buckets[i].slice(v * quotas[i], (v + 1) * quotas[i]),
      );
      const exists = await db.test.findFirst({
        where: { ownerId: teacher.id, title },
        select: { id: true },
      });
      if (exists) {
        console.log(`  = bor, o'tkazildi: ${title}`);
        continue;
      }
      console.log(`  + ${title} (${picked.length} savol)`);
      if (dryRun) continue;
      await db.test.create({
        data: {
          title,
          titleRu: grade.titleRu(n),
          durationMin: 40,
          isActive: false,
          allowRetake: false,
          showAnswers: false,
          shuffleQuestions: true,
          shuffleOptions: true,
          createdById: teacher.id,
          ownerId: teacher.id,
          questions: {
            create: picked.map((q, qi) => ({
              text: q.text,
              textRu: q.textRu,
              type: "SINGLE" as const,
              points: qi < HARD_COUNT ? HARD_POINTS : BASE_POINTS,
              order: qi,
              options: {
                create: q.options.map((o, oi) => ({ ...o, order: oi })),
              },
            })),
          },
        },
      });
    }
  }
}

main()
  .catch((e: unknown) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
