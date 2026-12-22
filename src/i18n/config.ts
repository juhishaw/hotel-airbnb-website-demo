import type { scriptFonts } from "../../theme.config";

type LocaleConfig = {
  /** Name shown on the language switch, in that language */
  label: string;
  /** Locale used to format prices and dates */
  intl: string;
  /** Extra fonts to load, from `scriptFonts` in theme.config.ts */
  script?: keyof typeof scriptFonts;
};

/** Add a language here, then create messages/<code>.json and list it in dictionaries.ts. */
export const locales = {
  en: { label: "English", intl: "en-IN" },
  hi: { label: "हिंदी", intl: "hi-IN", script: "devanagari" },
} satisfies Record<string, LocaleConfig>;

export type Locale = keyof typeof locales;

export const localeCodes = Object.keys(locales) as Locale[];
/** Served without a prefix: "/stays" rather than "/en/stays" */
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "locale";

export const isLocale = (value: string | undefined): value is Locale => value !== undefined && value in locales;

export const getLocaleConfig = (locale: Locale): LocaleConfig => locales[locale];

/** localePath("hi", "/book") → "/hi/book"; localePath("en", "/book") → "/book" */
export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Splits "/hi/book" into its locale and "/book". */
export function splitLocale(pathname: string): { locale?: Locale; path: string } {
  const [, first, ...rest] = pathname.split("/");
  return isLocale(first) ? { locale: first, path: `/${rest.join("/")}` } : { path: pathname };
}
