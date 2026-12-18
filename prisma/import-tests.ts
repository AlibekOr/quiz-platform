// Tayyor testlarni (prisma/content) o'qituvchi akkauntiga qo'shadi.
//
//   pnpm db:import-tests --teacher=<username>            # qo'shish
//   pnpm db:import-tests --teacher=<username> --dry-run  # faqat ko'rsatish
//
// Faqat YANGI test yaratadi: shu o'qituvchida shu nomli test bo'lsa, o'tkazib yuboriladi.
// Hech narsa o'chirilmaydi va o'zgartirilmaydi. Testlar nofaol va guruhsiz qo'shiladi —
// o'qituvchi o'zi guruhga biriktirib ochadi.
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { CONTENT_TESTS } from "./content";

const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

function arg(name: string): string | undefined {
  const prefix = `--${name}=`;
  return process.argv.find((a) => a.startsWith(prefix))?.slice(prefix.length);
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

  console.log(
    `O'qituvchi: ${teacher.fullName} (${username})${dryRun ? " — dry run" : ""}`,
  );
  let created = 0;
  for (const test of CONTENT_TESTS) {
    const existing = await db.test.findFirst({
      where: { ownerId: teacher.id, title: test.title.uz },
      select: { id: true },
    });
    if (existing) {
      console.log(`  = bor, o'tkazildi: ${test.title.uz}`);
      continue;
    }
    console.log(`  + ${test.title.uz} (${test.questions.length} savol)`);
    created++;
    if (dryRun) continue;
    await db.test.create({
      data: {
        title: test.title.uz,
        titleRu: test.title.ru,
        description: test.description.uz || null,
        descriptionRu: test.description.ru || null,
        durationMin: test.durationMin,
        isActive: false,
        allowRetake: true,
        shuffleQuestions: true,
        shuffleOptions: true,
        createdById: teacher.id,
        ownerId: teacher.id,
        questions: {
          create: test.questions.map((q, qi) => ({
            text: q.text.uz,
            textRu: q.text.ru,
            imageUrl: q.image ?? null,
            type: q.type,
            points: q.points,
            order: qi,
            options: {
              create: q.options.map((o, oi) => ({
                text: o.text.uz,
                textRu: o.text.ru,
                isCorrect: o.isCorrect,
                order: oi,
              })),
            },
          })),
        },
      },
    });
  }
  console.log(
    `${dryRun ? "Qo'shiladi" : "Qo'shildi"}: ${created} ta test, jami ${CONTENT_TESTS.length} ta`,
  );
}

main()
  .catch((e: unknown) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
