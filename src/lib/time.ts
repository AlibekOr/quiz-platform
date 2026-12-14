// Barcha sana/vaqt hisoblari shu yerda. Vaqt zonasi har doim Asia/Tashkent (CLAUDE.md, 9-qoida)
import { msg } from "./i18n/locale";

export const TIME_ZONE = "Asia/Tashkent";

/** 125 -> "2:05", 3725 -> "1:02:05" */
export function formatDuration(totalSec: number): string {
  const sec = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = String(sec % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}

const dateTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: TIME_ZONE,
});

/** Toshkent vaqti bo'yicha "04.10.2026, 14:05" (uz-UZ locale "/" ajratgich beradi) */
export function formatDateTime(date: Date): string {
  const p = Object.fromEntries(
    dateTimeFormatter.formatToParts(date).map((x) => [x.type, x.value]),
  );
  return `${p.day}.${p.month}.${p.year}, ${p.hour}:${p.minute}`;
}

// ---------- Kalendar sanalari ("YYYY-MM-DD", Toshkent bo'yicha) ----------
// Sana satr ko'rinishida yuradi; bazada @db.Date sifatida UTC yarim tun bilan saqlanadi.

export type DateStr = string;

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const MONTH_RE = /^(\d{4})-(\d{2})$/;

const ymdFormatter = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: TIME_ZONE,
});

/** Toshkentdagi bugungi sana. Server UTC'da ishlasa ham to'g'ri */
export function todayInTashkent(now: Date = new Date()): DateStr {
  return ymdFormatter.format(now);
}

export function isValidDateStr(value: string): boolean {
  const m = DATE_RE.exec(value);
  if (!m) return false;
  const d = toDbDate(value);
  return (
    d.getUTCFullYear() === Number(m[1]) &&
    d.getUTCMonth() + 1 === Number(m[2]) &&
    d.getUTCDate() === Number(m[3])
  );
}

export function isValidMonthStr(value: string): boolean {
  const m = MONTH_RE.exec(value);
  return !!m && Number(m[2]) >= 1 && Number(m[2]) <= 12;
}

/** "2026-10-04" -> Date (UTC yarim tun) — Prisma @db.Date uchun */
export function toDbDate(date: DateStr): Date {
  return new Date(`${date}T00:00:00.000Z`);
}

/** Toshkentda shu kun boshlanadigan lahza (Toshkentda yozgi vaqt yo'q: doim +05:00) */
export function startOfDayInTashkent(date: DateStr): Date {
  return new Date(`${date}T00:00:00.000+05:00`);
}

/** @db.Date qiymati -> "2026-10-04" */
export function fromDbDate(date: Date): DateStr {
  return date.toISOString().slice(0, 10);
}

/** 1 = Dushanba ... 7 = Yakshanba */
export function weekdayOf(date: DateStr): number {
  const day = toDbDate(date).getUTCDay();
  return day === 0 ? 7 : day;
}

export function addDays(date: DateStr, days: number): DateStr {
  const d = toDbDate(date);
  d.setUTCDate(d.getUTCDate() + days);
  return fromDbDate(d);
}

/** from..to (ikkalasi ham kiradi) */
export function datesBetween(from: DateStr, to: DateStr): DateStr[] {
  const result: DateStr[] = [];
  for (let d = from; d <= to; d = addDays(d, 1)) result.push(d);
  return result;
}

/** "2026-10" -> { from: "2026-10-01", to: "2026-10-31" } */
export function monthRange(month: string): { from: DateStr; to: DateStr } {
  const [y, m] = month.split("-").map(Number);
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return {
    from: `${month}-01`,
    to: `${month}-${String(last).padStart(2, "0")}`,
  };
}

/** "2026-10-04" -> "04.10" (jadval ustunlari uchun) */
export function formatDayMonth(date: DateStr): string {
  return `${date.slice(8, 10)}.${date.slice(5, 7)}`;
}

/** "2026-10-04" -> "04.10.2026" */
export function formatDate(date: DateStr): string {
  return `${date.slice(8, 10)}.${date.slice(5, 7)}.${date.slice(0, 4)}`;
}

// Kun va oy nomlari o'zbekcha; boshqa tilda ko'rsatish uchun funksiyalarga `t` beriladi
type Translate = (key: string) => string;
const same: Translate = (key) => key;

export const WEEKDAYS = [
  { value: 1, short: msg("Du"), long: msg("Dushanba") },
  { value: 2, short: msg("Se"), long: msg("Seshanba") },
  { value: 3, short: msg("Cho"), long: msg("Chorshanba") },
  { value: 4, short: msg("Pa"), long: msg("Payshanba") },
  { value: 5, short: msg("Ju"), long: msg("Juma") },
  { value: 6, short: msg("Sha"), long: msg("Shanba") },
  { value: 7, short: msg("Ya"), long: msg("Yakshanba") },
] as const;

export function weekdayShort(weekday: number, t: Translate = same): string {
  const day = WEEKDAYS[weekday - 1];
  return day ? t(day.short) : "?";
}

export function weekdayLong(weekday: number, t: Translate = same): string {
  const day = WEEKDAYS[weekday - 1];
  return day ? t(day.long) : "?";
}

/** Jadvalni qisqa ko'rinishda: "Du, Cho, Ju · 14:00–16:00"; vaqtlar har xil bo'lsa kunma-kun */
export function formatSchedule(
  rows: readonly { weekday: number; startTime: string; endTime: string }[],
  t: Translate = same,
): string {
  if (rows.length === 0) return "";
  const sorted = [...rows].sort((a, b) => a.weekday - b.weekday);
  const times = new Set(sorted.map((r) => `${r.startTime}–${r.endTime}`));
  if (times.size === 1) {
    return `${sorted.map((r) => weekdayShort(r.weekday, t)).join(", ")} · ${[...times][0]}`;
  }
  return sorted
    .map((r) => `${weekdayShort(r.weekday, t)} ${r.startTime}–${r.endTime}`)
    .join(", ");
}

export const MONTHS = [
  msg("Yanvar"),
  msg("Fevral"),
  msg("Mart"),
  msg("Aprel"),
  msg("May"),
  msg("Iyun"),
  msg("Iyul"),
  msg("Avgust"),
  msg("Sentabr"),
  msg("Oktabr"),
  msg("Noyabr"),
  msg("Dekabr"),
];

/**
 * Jadval bo'yicha `after` dan keyingi birinchi dars kuni (uyga vazifaning default muddati).
 * weekdays: 1 = Dushanba ... 7 = Yakshanba; jadval bo'sh bo'lsa null
 */
export function nextLessonDate(
  weekdays: readonly number[],
  after: DateStr,
): DateStr | null {
  for (let i = 1; i <= 7; i++) {
    const d = addDays(after, i);
    if (weekdays.includes(weekdayOf(d))) return d;
  }
  return null;
}

/** "2026-10" -> "Oktabr 2026" */
export function formatMonth(month: string, t: Translate = same): string {
  const [y, m] = month.split("-").map(Number);
  const name = MONTHS[m - 1];
  return `${name ? t(name) : "?"} ${y}`;
}

/** "2026-10", -1 -> "2026-09" (yil chegarasidan o'tadi) */
export function addMonths(month: string, delta: number): string {
  const [y, m] = month.split("-").map(Number);
  return fromDbDate(new Date(Date.UTC(y, m - 1 + delta, 1))).slice(0, 7);
}

/** Kalendar katagi: oyni to'liq qamraydigan haftalar (dushanbadan), 4–6 qator */
export function calendarDays(month: string): DateStr[] {
  const { from, to } = monthRange(month);
  const start = addDays(from, 1 - weekdayOf(from));
  const end = addDays(to, 7 - weekdayOf(to));
  return datesBetween(start, end);
}

/** Qo'lda kiritilgan sana: "11/10/2026", "11.10.2026" -> "2026-10-11"; noto'g'ri bo'lsa null */
export function parseDateInput(value: string): DateStr | null {
  const match = /^\s*(\d{1,2})\s*[./-]\s*(\d{1,2})\s*[./-]\s*(\d{4})\s*$/.exec(
    value,
  );
  if (!match) return null;
  const [, d, m, y] = match;
  const date = `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
  return isValidDateStr(date) ? date : null;
}

// ---------- Sana + vaqt ("YYYY-MM-DDTHH:MM", Toshkent bo'yicha) ----------
// Formalarda lahza shu satr bilan yuradi; bazada oddiy DateTime (UTC) bo'lib saqlanadi.

const LOCAL_DATETIME_RE = /^(\d{4}-\d{2}-\d{2})T([01]\d|2[0-3]):([0-5]\d)$/;

export function isValidLocalDateTime(value: string): boolean {
  const m = LOCAL_DATETIME_RE.exec(value);
  return !!m && isValidDateStr(m[1]);
}

/** "2026-10-18T10:00" (Toshkent) -> Date; noto'g'ri bo'lsa null */
export function fromLocalDateTime(value: string): Date | null {
  return isValidLocalDateTime(value) ? new Date(`${value}:00+05:00`) : null;
}

/** Date -> "2026-10-18T10:00" (Toshkent) */
export function toLocalDateTime(date: Date): string {
  const p = Object.fromEntries(
    dateTimeFormatter.formatToParts(date).map((x) => [x.type, x.value]),
  );
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

/**
 * Yaqin lahzani qisqa yozadi: bugun bo'lsa "10:00", bo'lmasa "Shanba, 18.10 · 10:00",
 * boshqa yil bo'lsa "18.10.2027 · 10:00"
 */
export function formatMoment(
  date: Date,
  now: Date = new Date(),
  t: Translate = same,
): string {
  const [day, time] = toLocalDateTime(date).split("T");
  const today = todayInTashkent(now);
  if (day === today) return time;
  if (day.slice(0, 4) !== today.slice(0, 4))
    return `${formatDate(day)} · ${time}`;
  return `${weekdayLong(weekdayOf(day), t)}, ${formatDayMonth(day)} · ${time}`;
}
