import Link from "next/link";
import { StartTestButton } from "@/components/student/start-test-button";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import type { CurrentUser } from "@/lib/auth/guards";
import { db } from "@/lib/db";
import { pickLocalized } from "@/lib/i18n/locale";
import { getLocale, getT } from "@/lib/i18n/server";
import { testState } from "@/lib/tests/schedule";
import { formatDateTime, formatDuration, formatMoment } from "@/lib/time";

/**
 * O'quvchiga biriktirilgan testlar ("Boshlash" / "Davom ettirish") va natijalari.
 * Bosh sahifa va "Testlarim" (/tests). Guruh sessiyadan (CLAUDE.md, 4-qoida);
 * to'g'ri javoblar select qilinmaydi. Chaqiruvchi avval finalizeExpiredAttempts qiladi
 */
export async function StudentTests({ student }: { student: CurrentUser }) {
  const t = await getT();
  const locale = await getLocale();
  const now = new Date();
  const [tests, results] = await Promise.all([
    student.groupId
      ? db.test.findMany({
          // Ochiq va hali ochilmaganlar; muddati o'tganlar yashiriladi (natijasi "Natijalarim" da)
          where: {
            isActive: true,
            groups: { some: { id: student.groupId } },
            OR: [
              { endsAt: null },
              { endsAt: { gt: now } },
              {
                attempts: {
                  some: { userId: student.id, status: "IN_PROGRESS" },
                },
              },
            ],
          },
          orderBy: { createdAt: "desc" },
          select: {
            id: true,
            title: true,
            titleRu: true,
            description: true,
            descriptionRu: true,
            durationMin: true,
            allowRetake: true,
            isActive: true,
            startsAt: true,
            endsAt: true,
            _count: { select: { questions: true } },
            attempts: {
              where: { userId: student.id },
              orderBy: { startedAt: "desc" },
              select: { id: true, status: true, score: true, maxScore: true },
            },
          },
        })
      : [],
    db.attempt.findMany({
      where: { userId: student.id, status: { in: ["FINISHED", "EXPIRED"] } },
      orderBy: { finishedAt: "desc" },
      take: 20,
      select: {
        id: true,
        score: true,
        maxScore: true,
        durationSec: true,
        finishedAt: true,
        isFirst: true,
        test: { select: { title: true, titleRu: true } },
      },
    }),
  ]);
  // Avval ochiqlar, keyin eng yaqin ochiladiganlar
  const upcomingFirst = (test: (typeof tests)[number]) =>
    testState(test, now) === "upcoming" ? (test.startsAt?.getTime() ?? 0) : 0;
  tests.sort((a, b) => upcomingFirst(a) - upcomingFirst(b));

  return (
    <>
      <section className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold">{t("Mavjud testlar")}</h2>
          {student.groupId && (
            <Link
              prefetch={false}
              href="/tests/leaderboard"
              className="text-muted-foreground text-sm hover:underline"
            >
              {t("Test reytingi")}
            </Link>
          )}
        </div>
        {!student.groupId ? (
          <p className="text-muted-foreground">
            {t(
              "Siz hali guruhga biriktirilmagansiz. O'qituvchingizga murojaat qiling.",
            )}
          </p>
        ) : tests.length === 0 ? (
          <p className="text-muted-foreground">
            {t("Hozircha faol test yo'q.")}
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {tests.map((test) => {
              const title = pickLocalized(locale, test.title, test.titleRu);
              const description = test.description
                ? pickLocalized(locale, test.description, test.descriptionRu)
                : null;
              const inProgress = test.attempts.find(
                (a) => a.status === "IN_PROGRESS",
              );
              const lastDone = test.attempts.find(
                (a) => a.status !== "IN_PROGRESS",
              );
              const upcoming =
                !inProgress && testState(test, now) === "upcoming";
              const info = {
                id: test.id,
                title,
                durationMin: test.durationMin,
                questionCount: test._count.questions,
                // Davomiylik tugashidan oldin yopilsa, o'quvchi oldindan ogohlantiriladi
                closesAt:
                  test.endsAt &&
                  now.getTime() + test.durationMin * 60_000 >
                    test.endsAt.getTime()
                    ? formatMoment(test.endsAt, now, t)
                    : null,
              };
              return (
                <li
                  key={test.id}
                  className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium">{title}</span>
                      {inProgress ? (
                        <Badge>{t("Davom etmoqda")}</Badge>
                      ) : upcoming && test.startsAt ? (
                        <Badge variant="outline">
                          {t("Ochiladi: {when}", {
                            when: formatMoment(test.startsAt, now, t),
                          })}
                        </Badge>
                      ) : lastDone ? (
                        <Badge variant="secondary">
                          {t("Tugatilgan: {score}/{max}", {
                            score: lastDone.score ?? 0,
                            max: lastDone.maxScore ?? 0,
                          })}
                        </Badge>
                      ) : (
                        <Badge variant="outline">{t("Boshlanmagan")}</Badge>
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm">
                      {t("{n} ta savol", { n: test._count.questions })} ·{" "}
                      {t("{n} daqiqa", { n: test.durationMin })}
                      {test.endsAt &&
                        !upcoming &&
                        ` · ${t("{when} gacha ochiq", { when: formatMoment(test.endsAt, now, t) })}`}
                      {description && ` · ${description}`}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    {inProgress ? (
                      <Link
                        prefetch={false}
                        href={`/test/${test.id}`}
                        className={buttonVariants()}
                      >
                        {t("Davom ettirish")}
                      </Link>
                    ) : upcoming ? null : lastDone ? (
                      <>
                        <Link
                          prefetch={false}
                          href={`/result/${lastDone.id}`}
                          className={buttonVariants({ variant: "outline" })}
                        >
                          {t("Natija")}
                        </Link>
                        {test.allowRetake && (
                          <StartTestButton
                            test={info}
                            label={t("Qayta ishlash")}
                            isRetake
                          />
                        )}
                      </>
                    ) : (
                      <StartTestButton
                        test={info}
                        label={t("Boshlash")}
                        isRetake={false}
                      />
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {results.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">{t("Natijalarim")}</h2>
          <ul className="divide-y rounded-lg border">
            {results.map((r) => (
              <li key={r.id}>
                <Link
                  prefetch={false}
                  href={`/result/${r.id}`}
                  className="hover:bg-muted/50 flex flex-col gap-1 p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="font-medium">
                    {pickLocalized(locale, r.test.title, r.test.titleRu)}
                    {!r.isFirst && (
                      <span className="text-muted-foreground font-normal">
                        {" "}
                        · {t("qayta urinish")}
                      </span>
                    )}
                  </span>
                  <span className="text-muted-foreground text-sm">
                    {r.score}/{r.maxScore} ·{" "}
                    {formatDuration(r.durationSec ?? 0)} ·{" "}
                    {r.finishedAt && formatDateTime(r.finishedAt)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
