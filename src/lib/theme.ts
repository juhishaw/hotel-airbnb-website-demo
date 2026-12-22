import type { ModeTokens, ThemePreset } from "../../theme.config";

/** "textMuted" → "text-muted" */
const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

function modeVariables({ colors, shadow, scrimOpacity, imageFilter }: ModeTokens): string {
  return [
    ...Object.entries(colors).map(([name, value]) => `--${kebab(name)}:${value}`),
    `--scrim-opacity:${scrimOpacity * 100}%`,
    `--image-filter:${imageFilter}`,
    `--shadow-card:${shadow.card}`,
    `--shadow-float:${shadow.float}`,
  ].join(";");
}

/**
 * Turns a preset into CSS variables.
 * Dark values apply when the visitor chose dark, or (before the theme script has run, or
 * without JavaScript) when their system prefers it.
 */
export function buildThemeCss({ light, dark, radius, spacing }: ThemePreset): string {
  const shared = [
    `--radius-control:${radius.control}`,
    `--radius-card:${radius.card}`,
    `--radius-image:${radius.image}`,
    `--space-unit:${spacing.unit}`,
    `--space-section:${spacing.section}`,
    `--space-gutter:${spacing.gutter}`,
    `--container-width:${spacing.container}`,
  ].join(";");

  const darkVars = `color-scheme:dark;${modeVariables(dark)}`;
  return [
    `:root{color-scheme:light;${shared};${modeVariables(light)}}`,
    `:root[data-theme="dark"]{${darkVars}}`,
    `@media (prefers-color-scheme:dark){:root:not([data-theme]){${darkVars}}}`,
  ].join("");
}

export const THEME_STORAGE_KEY = "theme";

/** Runs before first paint, so the page never flashes the wrong theme. */
export const themeInitScript = `(function(){var t=null;try{t=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}
if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
document.documentElement.dataset.theme=t})()`;
