"use client";

import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { LOCALE_COOKIE, localeCodes, localePath, locales, splitLocale, type Locale } from "@/i18n/config";

const ONE_YEAR = 60 * 60 * 24 * 365;

function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
}

/**
 * Links to the same page in the other language. These are plain links that load a full page, so the
 * browser gets the right `lang` attribute and fonts, and screen readers switch voice.
 */
export function LanguageToggle({ locale, label }: { locale: Locale; label: string }) {
  const { path } = splitLocale(usePathname());

  function switchTo(event: MouseEvent<HTMLAnchorElement>, next: Locale) {
    rememberLocale(next);
    // Keep chosen dates (in the query) and the current section (in the hash).
    event.currentTarget.href = localePath(next, path) + window.location.search + window.location.hash;
  }

  return localeCodes
    .filter((code) => code !== locale)
    .map((code) => (
      <a
        key={code}
        href={localePath(code, path)}
        hrefLang={code}
        onClick={(event) => switchTo(event, code)}
        className="inline-flex min-h-target min-w-target items-center justify-center rounded-full px-3 font-semibold hover:bg-surface-alt"
      >
        <span className="sr-only">{label} </span>
        <span lang={code}>{locales[code].label}</span>
      </a>
    ));
}
