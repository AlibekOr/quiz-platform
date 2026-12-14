import { z } from "zod";
import { isValidLocalDateTime } from "@/lib/time";
import { msg } from "@/lib/i18n/locale";

export const MAX_OPTIONS = 10;

export const optionInputSchema = z.object({
  id: z.string().optional(),
  text: z
    .string()
    .trim()
    .min(1, "Variant matni bo'sh")
    .max(500, "Variant 500 belgidan oshmasin"),
  isCorrect: z.boolean(),
});

/** Savol maydonlari — test savoli va bank savoli uchun umumiy */
export const questionFields = {
  text: z
    .string()
    .trim()
    .min(1, "Savol matnini kiriting")
    .max(2000, "Savol 2000 belgidan oshmasin"),
  type: z.enum(["SINGLE", "MULTIPLE"], {
    error: msg("Turi SINGLE yoki MULTIPLE bo'lsin"),
  }),
  points: z
    .number({ error: msg("Ball son bo'lsin") })
    .int("Ball butun son bo'lsin")
    .min(1, "Ball kamida 1")
    .max(100, "Ball 100 dan oshmasin"),
  options: z
    .array(optionInputSchema)
    .max(MAX_OPTIONS, `Ko'pi bilan ${MAX_OPTIONS} ta variant`),
};

/** Variantlar: kamida 2 ta, to'g'ri javob(lar) turiga mos, takrorsiz */
export function checkQuestionOptions(
  q: {
    type: "SINGLE" | "MULTIPLE";
    options: readonly { text: string; isCorrect: boolean }[];
  },
  ctx: z.RefinementCtx,
): void {
  if (q.options.length < 2) {
    ctx.addIssue({
      code: "custom",
      path: ["options"],
      message: msg("Kamida 2 ta variant kerak"),
    });
  }
  const correct = q.options.filter((o) => o.isCorrect).length;
  if (correct === 0) {
    ctx.addIssue({
      code: "custom",
      path: ["options"],
      message: msg("Kamida 1 ta to'g'ri javob belgilang"),
    });
  } else if (q.type === "SINGLE" && correct !== 1) {
    ctx.addIssue({
      code: "custom",
      path: ["options"],
      message: msg("SINGLE savolda aynan 1 ta to'g'ri javob bo'ladi"),
    });
  }
  const texts = q.options.map((o) => o.text.trim().toLowerCase());
  if (new Set(texts).size !== texts.length) {
    ctx.addIssue({
      code: "custom",
      path: ["options"],
      message: msg("Variantlar takrorlanmasin"),
    });
  }
}

export const questionInputSchema = z
  .object(questionFields)
  .superRefine(checkQuestionOptions);

export type QuestionInput = z.input<typeof questionInputSchema>;

const testSettingsBaseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Test nomini kiriting")
    .max(200, "Nom 200 belgidan oshmasin"),
  description: z
    .string()
    .trim()
    .max(2000, "Tavsif 2000 belgidan oshmasin")
    .nullable()
    .transform((v) => v || null),
  durationMin: z
    .number({ error: msg("Vaqt son bo'lsin") })
    .int("Vaqt butun son bo'lsin")
    .min(1, "Vaqt kamida 1 daqiqa")
    .max(300, "Vaqt 300 daqiqadan oshmasin"),
  allowRetake: z.boolean(),
  showAnswers: z.boolean(),
  shuffleQuestions: z.boolean(),
  shuffleOptions: z.boolean(),
  /** Ochilish vaqti, Toshkent bo'yicha "2026-10-18T10:00"; "" — darhol */
  startsAt: localDateTime("Ochilish vaqti noto'g'ri"),
  /** Yopilish vaqti; "" — muddatsiz */
  endsAt: localDateTime("Yopilish vaqti noto'g'ri"),
  groupIds: z.array(z.string().min(1)).max(200),
});

function localDateTime(message: string) {
  return z.string().refine((v) => v === "" || isValidLocalDateTime(v), message);
}

// Satrlar bir xil formatda, shuning uchun leksik solishtirish vaqt bo'yicha solishtirish
export const testSettingsSchema = testSettingsBaseSchema.refine(
  (t) => !t.startsAt || !t.endsAt || t.startsAt < t.endsAt,
  {
    path: ["endsAt"],
    message: msg("Yopilish vaqti ochilish vaqtidan keyin bo'lsin"),
  },
);

export type TestSettingsInput = z.input<typeof testSettingsSchema>;

export const createTestSchema = testSettingsBaseSchema.pick({
  title: true,
  durationMin: true,
});
export type CreateTestInput = z.input<typeof createTestSchema>;

/** Zod xatolaridan birinchi xabarlar ro'yxati (takrorsiz) */
export function issueMessages(error: z.ZodError): string[] {
  return [...new Set(error.issues.map((i) => i.message))];
}

/**
 * Savol muharriri formasi: bo'sh qoldirilgan variant qatorlari olib tashlanadi,
 * qolgani serverdagi bilan bir xil questionInputSchema dan o'tadi.
 */
export const questionFormSchema = z
  .object({
    text: z.string(),
    type: z.enum(["SINGLE", "MULTIPLE"]),
    points: z.number({ error: msg("Ball son bo'lsin") }),
    options: z.array(
      z.object({
        id: z.string().optional(),
        text: z.string(),
        isCorrect: z.boolean(),
      }),
    ),
  })
  .transform((q) => ({
    ...q,
    options: q.options.filter((o) => o.text.trim() !== ""),
  }))
  .pipe(questionInputSchema);

export type QuestionFormInput = z.input<typeof questionFormSchema>;
