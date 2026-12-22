import { getLocaleConfig, type Locale } from "./config";

type Values = Record<string, string | number>;
export type PluralText = { one: string; other: string };

/** interpolate("Hello {name}", { name: "Asha" }) → "Hello Asha" */
export function interpolate(text: string, values: Values): string {
  return text.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));
}

/** Picks the singular or plural text for the language, and fills in {count}. */
export function plural(locale: Locale, count: number, text: PluralText): string {
  const rule = new Intl.PluralRules(getLocaleConfig(locale).intl).select(count);
  return interpolate(rule === "one" ? text.one : text.other, { count: formatNumber(locale, count) });
}

export function formatNumber(locale: Locale, value: number): string {
  return new Intl.NumberFormat(getLocaleConfig(locale).intl).format(value);
}

/** 125000 → "₹1,25,000" */
export function formatPrice(locale: Locale, rupees: number): string {
  return new Intl.NumberFormat(getLocaleConfig(locale).intl, {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(rupees);
}

export function formatPercent(locale: Locale, rate: number): string {
  return new Intl.NumberFormat(getLocaleConfig(locale).intl, { style: "percent" }).format(rate);
}

const dateStyles = {
  short: { day: "numeric", month: "short" },
  medium: { weekday: "short", day: "numeric", month: "short", year: "numeric" },
  full: { weekday: "long", day: "numeric", month: "long", year: "numeric" },
  month: { month: "long", year: "numeric" },
} satisfies Record<string, Intl.DateTimeFormatOptions>;

/** Formats an ISO date ("2027-01-31") for the language. */
export function formatDate(locale: Locale, iso: string, style: keyof typeof dateStyles = "medium"): string {
  return new Intl.DateTimeFormat(getLocaleConfig(locale).intl, {
    ...dateStyles[style],
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

/** Weekday names starting on Monday. */
export function weekdayNames(locale: Locale, width: "short" | "long"): string[] {
  const format = new Intl.DateTimeFormat(getLocaleConfig(locale).intl, { weekday: width, timeZone: "UTC" });
  // 1 January 2024 was a Monday.
  return Array.from({ length: 7 }, (_, i) => format.format(new Date(Date.UTC(2024, 0, 1 + i))));
}

/** "14:00" → "2 pm" */
export function formatTime(locale: Locale, time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  return new Intl.DateTimeFormat(getLocaleConfig(locale).intl, {
    hour: "numeric",
    ...(minutes ? { minute: "2-digit" } : {}),
    hour12: true,
    timeZone: "UTC",
  }).format(new Date(Date.UTC(2024, 0, 1, hours, minutes)));
}
