"use server";

import { cookies } from "next/headers";
import { z } from "zod";
import { LOCALE_COOKIE, LOCALES } from "./locale";

const localeSchema = z.enum(LOCALES);

/** Interfeys tilini almashtirish (login sahifasida ham ishlaydi — sessiya kerak emas) */
export async function setLocale(input: unknown): Promise<void> {
  const parsed = localeSchema.safeParse(input);
  if (!parsed.success) return;
  (await cookies()).set(LOCALE_COOKIE, parsed.data, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  });
}
