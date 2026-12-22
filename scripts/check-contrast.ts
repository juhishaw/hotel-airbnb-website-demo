/**
 * Checks every text/background pair of every preset, in light and dark, against WCAG 2.2 AA.
 * `npm run check:contrast` fails if any pair is below its minimum.
 */
import { presets, type ColorTokens, type ModeTokens } from "../theme.config";

type Pair = { label: string; fg: keyof ColorTokens; bg: keyof ColorTokens; min: number };

const TEXT = 4.5;
const NON_TEXT = 3; // WCAG 1.4.11: control outlines and focus rings

const pageBackgrounds = ["bg", "surface", "surfaceAlt"] as const;
const pairs: Pair[] = [
  ...pageBackgrounds.flatMap((bg) =>
    (["text", "textMuted", "accent", "success", "danger"] as const).map((fg) => ({
      label: `${fg} on ${bg}`,
      fg,
      bg,
      min: TEXT,
    })),
  ),
  { label: "onAccent on accent (buttons)", fg: "onAccent", bg: "accent", min: TEXT },
  { label: "text on accentSoft (calendar)", fg: "text", bg: "accentSoft", min: TEXT },
  ...pageBackgrounds.flatMap((bg) =>
    (["borderStrong", "focus"] as const).map((fg) => ({ label: `${fg} on ${bg}`, fg, bg, min: NON_TEXT })),
  ),
];

const toRgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function luminance(rgb: number[]): number {
  const [r, g, b] = rgb.map((channel) => {
    const c = channel / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: number[], b: number[]): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

/** Worst case for text on a photo: the photo is pure white behind the overlay. */
function photoTextContrast({ colors, scrimOpacity }: ModeTokens): number {
  const blended = toRgb(colors.scrim).map((c) => c * scrimOpacity + 255 * (1 - scrimOpacity));
  return contrast(toRgb(colors.onScrim), blended);
}

let failures = 0;

for (const [name, preset] of Object.entries(presets)) {
  const rows: Record<string, Record<string, string>> = {};
  const record = (label: string, mode: string, ratio: number, min: number) => {
    const pass = ratio >= min;
    if (!pass) failures++;
    rows[label] = { ...rows[label], min: `${min}:1`, [mode]: `${ratio.toFixed(2)} ${pass ? "✓" : "✗ FAIL"}` };
  };

  for (const mode of ["light", "dark"] as const) {
    const tokens: ModeTokens = preset[mode];
    for (const { label, fg, bg, min } of pairs) {
      record(label, mode, contrast(toRgb(tokens.colors[fg]), toRgb(tokens.colors[bg])), min);
    }
    record("text on photos (worst case)", mode, photoTextContrast(tokens), TEXT);
  }

  console.log(`\n${name}`);
  console.table(rows);
}

console.log(failures === 0 ? "\nAll pairs meet WCAG 2.2 AA." : `\n${failures} pair(s) below the minimum.`);
process.exit(failures === 0 ? 0 : 1);
