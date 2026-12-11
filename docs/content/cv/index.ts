import { en } from "./en";
import { es } from "./es";
import type { CvLocale } from "./ids";
import type { CvContent, Period, YearMonth } from "./types";

export * from "./ids";
export * from "./shared";
export type { CvContent, Period, YearMonth } from "./types";

export const cvByLocale: Record<CvLocale, CvContent> = { en, es };

export function getCv(locale: string): CvContent {
  return cvByLocale[locale as CvLocale] ?? cvByLocale.en;
}

function formatMonth(value: YearMonth, locale: string): string {
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

/** "Oct 2022 – Present" / "oct 2022 – Actualidad". */
export function formatPeriod(period: Period, locale: string): string {
  const start = formatMonth(period.start, locale);
  if (period.end === period.start) return start;
  const end = period.end
    ? formatMonth(period.end, locale)
    : getCv(locale).labels.present;
  return `${start} – ${end}`;
}

/** "2020 — 2025", or a single year when start and end match. */
export function formatYearRange(period: Period, locale: string): string {
  const startYear = period.start.slice(0, 4);
  if (!period.end) return `${startYear} — ${getCv(locale).labels.present}`;
  const endYear = period.end.slice(0, 4);
  return startYear === endYear ? startYear : `${startYear} — ${endYear}`;
}

/** Single month, e.g. "Nov 2024". */
export function formatYearMonth(value: YearMonth, locale: string): string {
  return formatMonth(value, locale);
}
