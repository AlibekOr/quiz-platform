import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { CircleCheckIcon, CircleXIcon, TrophyIcon } from "lucide-react";
import { AttemptReview } from "@/components/results/attempt-review";
import { buttonVariants } from "@/components/ui/button";
import { finalizeExpiredAttempts } from "@/lib/attempts";
import { requireStudent } from "@/lib/auth/guards";
import { db } from "@/lib/db";
import { percent } from "@/lib/format";
import { formatDuration } from "@/lib/time";
import {
  isWithinDeadline,
  optionOrderFor,
  markFromPercent,
  PASS_PERCENT,
  type Mark,
} from "@/lib/grading";
import { msg, pickLocalized, type TFunction } from "@/lib/i18n/locale";
import { getLocale, getT } from "@/lib/i18n/server";
import { getTestRank } from "@/lib/leaderboard";
import { cn } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("Natija") };
}

async function loadAttempt(attemptId: string, userId: string) {
  // userId sharti: faqat o'z natijasi. Begona attempt uchun 404 (mavjudligi oshkor qilinmaydi)
  return db.attempt.findFirst({
    where: { id: attemptId, userId },
    select: {
      id: true,
      testId: true,
      status: true,
      isFirst: true,
      score: true,
      maxScore: true,
      durationSec: true,
      deadlineAt: true,
      questionOrder: true,
      shuffleOptions: true,
      tabLeaves: true,
      closedForLeaving: true,
      test: {
        select: {
          title: true,
          titleRu: true,
          showAnswers: true,
          durationMin: true,
          allowRetake: true,
        },
      },
    },
  });
}

export default async function ResultPage({
  params,
}: PageProps<"/result/[attemptId]">) {
  const student = await requireStudent();
  const { attemptId } = await params;
  const t = await getT();
  const locale = await getLocale();

  let attempt = await loadAttempt(attemptId, student.id);
  if (!attempt) notFound();
  if (attempt.status === "IN_PROGRESS") {
    if (isWithinDeadline(attempt.deadlineAt, new Date()))
      redirect(`/test/${attempt.testId}`);
    await finalizeExpiredAttempts({
      testId: attempt.testId,
      userId: student.id,
    });
    attempt = await loadAttempt(attemptId, student.id);
    if (!attempt || attempt.status === "IN_PROGRESS") notFound();
  }

  const score = attempt.score ?? 0;
  const maxScore = attempt.maxScore ?? 0;
  const scorePercent = percent(score, maxScore);
  const rank = await getTestRank({
    testId: attempt.testId,
    userId: student.id,
    isFirst: attempt.isFirst,
  });

  const review = attempt.test.showAnswers
    ? await db.question.findMany({
        where: { testId: attempt.testId },
        orderBy: { order: "asc" },
        select: {
          id: true,
          text: true,
          textRu: true,
          imageUrl: true,
          points: true,
          options: {
            orderBy: { order: "asc" },
            select: { id: true, text: true, textRu: true, isCorrect: true },
          },
          answers: {
            where: { attemptId: attempt.id },
            select: { selectedOptionIds: true, isCorrect: true },
          },
        },
      })
    : null;
  const position = new Map(attempt.questionOrder.map((qid, i) => [qid, i]));
  review?.sort(
    (a, b) =>
      (position.get(a.id) ?? Infinity) - (position.get(b.id) ?? Infinity),
  );

  return (
    <>
      <div className="flex flex-col gap-1">
        <p className="text-muted-foreground text-sm">{t("Natija")}</p>
        <h1 className="text-2xl font-semibold break-words">
          {pickLocalized(locale, attempt.test.title, attempt.test.titleRu)}
        </h1>
      </div>

      {attempt.status === "EXPIRED" && (
        <p className="rounded-lg border border-amber-500/50 bg-amber-500/10 p-3 text-sm">
          {t(
            "Vaqt tugagani uchun test saqlangan javoblar bo'yicha avtomatik topshirildi.",
          )}
        </p>
      )}

      {attempt.closedForLeaving && (
        <p className="border-destructive/50 bg-destructive/10 rounded-lg border p-3 text-sm">
          {t(
            "Test yopildi: siz {n} marta test oynasidan chiqdingiz. Natija saqlangan javoblar bo'yicha hisoblandi va o'qituvchi buni ko'radi.",
            { n: attempt.tabLeaves },
          )}
        </p>
      )}

      <MarkBanner
        mark={markFromPercent(scorePercent)}
        canRetake={attempt.test.allowRetake}
        t={t}
      />

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label={t("Ball")} value={`${score}/${maxScore}`} />
        <Stat label={t("Foiz")} value={`${scorePercent}%`} />
        <Stat
          label={t("Vaqt")}
          value={formatDuration(attempt.durationSec ?? 0)}
        />
        <Stat
          label={t("O'rin")}
          value={rank ? `${rank.rank}/${rank.total}` : "—"}
          hint={
            attempt.isFirst ? undefined : t("Qayta urinish reytingga kirmaydi")
          }
        />
      </dl>

      <div className="flex flex-wrap gap-2">
        <Link
          prefetch={false}
          href="/dashboard"
          className={buttonVariants({ variant: "outline" })}
        >
          {t("Testlarimga qaytish")}
        </Link>
        <Link
          prefetch={false}
          href={`/test/${attempt.testId}/leaderboard`}
          className={buttonVariants({ variant: "outline" })}
        >
          {t("Test reytingi")}
        </Link>
      </div>

      {review && (
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">
            {t("Savollar bo'yicha tahlil")}
          </h2>
          <AttemptReview
            selectedLabel={t("sizning javobingiz")}
            questions={review.map((q) => ({
              id: q.id,
              points: q.points,
              text: pickLocalized(locale, q.text, q.textRu),
              imageUrl: q.imageUrl,
              options: optionOrderFor(attempt, q.id, q.options).map((o) => ({
                id: o.id,
                isCorrect: o.isCorrect,
                text: pickLocalized(locale, o.text, o.textRu),
              })),
              answer: q.answers[0] ?? null,
            }))}
          />
        </section>
      )}
    </>
  );
}

function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="flex flex-col gap-1 rounded-lg border p-3">
      <dt className="text-muted-foreground text-sm">{label}</dt>
      <dd className="text-xl font-semibold tabular-nums">{value}</dd>
      {hint && <dd className="text-muted-foreground text-xs">{hint}</dd>}
    </div>
  );
}

const MARK_STYLES = {
  fail: {
    icon: CircleXIcon,
    title: msg("Afsuski, siz testdan o'ta olmadingiz"),
    className: "border-destructive/50 bg-destructive/10 text-destructive",
  },
  4: {
    icon: CircleCheckIcon,
    title: msg("Tabriklaymiz! Siz 4 bahoga o'tdingiz"),
    className:
      "border-amber-500/50 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  },
  5: {
    icon: TrophyIcon,
    title: msg("Ajoyib! Siz 5 bahoga o'tdingiz"),
    className:
      "border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  },
} as const;

function MarkBanner({
  mark,
  canRetake,
  t,
}: {
  mark: Mark;
  canRetake: boolean;
  t: TFunction;
}) {
  const { icon: Icon, title, className } = MARK_STYLES[mark];
  return (
    <div
      role="status"
      className={cn("flex items-start gap-3 rounded-lg border p-4", className)}
    >
      <Icon className="mt-0.5 size-6 shrink-0" aria-hidden />
      <div className="flex flex-col gap-1">
        <p className="text-lg font-semibold">{t(title)}</p>
        {mark === "fail" && (
          <p className="text-sm">
            {t("O'tish uchun kamida {n}% kerak.", { n: PASS_PERCENT })}
            {canRetake && (
              <>
                {" "}
                <Link
                  prefetch={false}
                  href="/dashboard"
                  className="font-medium underline"
                >
                  {t("Qayta ishlab ko'ring")}
                </Link>
              </>
            )}
          </p>
        )}
      </div>
    </div>
  );
}
