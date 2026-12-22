/**
 * Downloads the Google Fonts named in theme.config.ts and self-hosts them.
 * Runs before `dev` and `build`; does nothing when the config has not changed.
 *
 * Why not next/font? It needs font names written as literals in source code, so they
 * could not come from theme.config.ts. This keeps the same benefits: no third-party
 * request, preloadable files, and size-matched fallbacks that prevent layout shift.
 */
import { createFontStack } from "@capsizecss/core";
import arial from "@capsizecss/metrics/arial";
import timesNewRoman from "@capsizecss/metrics/timesNewRoman";
import { fromBuffer } from "@capsizecss/unpack";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fontPairings, scriptFonts, theme } from "../theme.config";

const FONT_DIR = path.resolve("public/fonts");
const MANIFEST = path.resolve("src/styles/fonts.generated.json");
const GENERATOR_VERSION = 2;
// Google serves modern woff2 files only to browsers it recognises.
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36";
const RUPEE = "₹";

type Font = { family: string; weights: string; fallback: "serif" | "sans-serif" };
type FontSet = { css: string; preload: string[]; display: string; body: string };

async function download(url: string): Promise<Response> {
  const response = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!response.ok) throw new Error(`${response.status} for ${url}`);
  return response;
}

const cssUrl = (font: Font, extra = "") =>
  `https://fonts.googleapis.com/css2?family=${font.family.replaceAll(" ", "+")}:wght@${font.weights}&display=swap${extra}`;

/** Splits Google's stylesheet into its commented `@font-face` blocks. */
function parseFaces(css: string) {
  return [...css.matchAll(/(?:\/\* ([\w-]+) \*\/\s*)?(@font-face \{[^}]+\})/g)].map((match) => ({
    subset: match[1],
    rule: match[2],
    url: match[2].match(/url\(([^)]+)\)/)![1],
  }));
}

async function saveFont(url: string, name: string) {
  const data = Buffer.from(await (await download(url)).arrayBuffer());
  const hash = createHash("sha256").update(data).digest("hex").slice(0, 8);
  const file = `${name}-${hash}.woff2`;
  await writeFile(path.join(FONT_DIR, file), data);
  return { data, publicUrl: `/fonts/${file}` };
}

async function buildFont(font: Font, subset: string) {
  const slug = font.family.toLowerCase().replaceAll(" ", "-");
  const css = await (await download(cssUrl(font))).text();
  const faces = parseFaces(css).filter((face) => face.subset === subset);
  if (faces.length === 0) throw new Error(`"${font.family}" has no "${subset}" subset`);

  const rules: string[] = [];
  const files: string[] = [];
  let stack = `"${font.family}"`;

  for (const [index, face] of faces.entries()) {
    const { data, publicUrl } = await saveFont(face.url, `${slug}-${subset}-${index}`);
    rules.push(face.rule.replace(face.url, publicUrl));
    files.push(publicUrl);

    if (index === 0 && subset === "latin") {
      const fallback = createFontStack(
        // The file may call itself e.g. "Figtree Light"; the CSS uses the Google Fonts name.
        [{ ...(await fromBuffer(data)), familyName: font.family }, font.fallback === "serif" ? timesNewRoman : arial],
        { fontFaceFormat: "styleString" },
      );
      rules.push(fallback.fontFaces);
      stack = fallback.fontFamily;
    }
  }

  // The latin subset has no ₹. Fetch just that glyph (about 1 KB) so prices match the typeface.
  // Some families do not draw ₹ at all; Google then answers 400 and the next font in the stack is used.
  if (subset === "latin") {
    const rupeeCss = await (await download(cssUrl(font, `&text=${encodeURIComponent(RUPEE)}`))).text();
    for (const [index, face] of parseFaces(rupeeCss).entries()) {
      const saved = await saveFont(face.url, `${slug}-rupee-${index}`).catch(() => null);
      if (!saved) continue;
      rules.push(face.rule.replace(face.url, saved.publicUrl).replace(/\}$/, "  unicode-range: U+20B9;\n}"));
    }
  }

  return { rules, preload: files[0], stack: `${stack}, ${font.fallback}` };
}

async function buildSet(pair: { display: Font; body: Font }, subset: string): Promise<FontSet> {
  const [display, body] = await Promise.all([buildFont(pair.display, subset), buildFont(pair.body, subset)]);
  return {
    css: [...display.rules, ...body.rules].join("\n").replace(/\s+/g, " "),
    preload: [display.preload, body.preload],
    display: display.stack,
    body: body.stack,
  };
}

async function main() {
  const base = fontPairings[theme.fonts];
  const configHash = createHash("sha256")
    .update(JSON.stringify([GENERATOR_VERSION, base, scriptFonts]))
    .digest("hex");

  const current = existsSync(MANIFEST) ? JSON.parse(await readFile(MANIFEST, "utf8")) : null;
  if (current?.configHash === configHash) {
    const files = JSON.stringify(current).match(/\/fonts\/[\w.-]+\.woff2/g) ?? [];
    if (files.every((file) => existsSync(path.join("public", file)))) return;
  }

  console.log(`Fetching fonts: ${base.display.family} + ${base.body.family}`);
  await mkdir(FONT_DIR, { recursive: true });
  const [baseSet, ...scriptSets] = await Promise.all([
    buildSet(base, "latin"),
    ...Object.entries(scriptFonts).map(([script, pair]) => buildSet(pair, script)),
  ]);
  const scripts = Object.fromEntries(Object.keys(scriptFonts).map((script, i) => [script, scriptSets[i]]));
  const manifest = JSON.stringify({ configHash, base: baseSet, scripts }, null, 2);
  await writeFile(MANIFEST, `${manifest}\n`);

  // Remove files left over from the previous pairing.
  for (const file of await readdir(FONT_DIR)) {
    if (file.endsWith(".woff2") && !manifest.includes(file)) await rm(path.join(FONT_DIR, file));
  }
}

main().catch((error) => {
  console.error("Could not fetch fonts. Check the family names and weights in theme.config.ts.");
  console.error(error);
  process.exit(1);
});
