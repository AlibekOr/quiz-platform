import { z } from "zod";
import { msg } from "@/lib/i18n/locale";

export type ActionResult =
  | { ok: true; message?: string }
  | {
      ok: false;
      error: string;
      fieldErrors?: Record<string, string[] | undefined>;
    };

/** Zod xatosini formaga qaytariladigan natijaga aylantiradi */
export function validationFailed(error: z.ZodError): ActionResult {
  return {
    ok: false,
    error: msg("Maydonlarni tekshiring"),
    fieldErrors: z.flattenError(error).fieldErrors as Record<
      string,
      string[] | undefined
    >,
  };
}
