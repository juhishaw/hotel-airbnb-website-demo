import fonts from "@/styles/fonts.generated.json";
import { getLocaleConfig, type Locale } from "@/i18n/config";

/** Font CSS and preload list for a language. Hindi fonts are never mentioned on English pages. */
export function getFonts(locale: Locale) {
  const { script } = getLocaleConfig(locale);
  const extra = script && fonts.scripts[script];

  // The base font comes first, so Latin letters and digits keep the brand typeface.
  const stack = (role: "display" | "body") =>
    extra ? `${fonts.base[role].replace(/, (sans-)?serif$/, "")}, ${extra[role]}` : fonts.base[role];

  return {
    css: `${fonts.base.css}${extra ? extra.css : ""}:root{--font-display-stack:${stack("display")};--font-body-stack:${stack("body")}}`,
    preload: extra ? extra.preload : fonts.base.preload,
  };
}
