/**
 * THEME CONFIG: the only file you edit to reskin the site.
 *
 * 1. Switch look:      change `activePreset` below.
 * 2. Tweak a colour:   edit the preset's `light` / `dark` colours, then run `npm run check:contrast`.
 * 3. Change fonts:     point `fonts` at another pairing, or add any Google Fonts pairing to `fontPairings`.
 *
 * Every value here becomes a CSS variable (see src/lib/theme.ts). Components never use raw colours.
 */

export type ColorTokens = {
  /** Page background */
  bg: string;
  /** Cards, inputs, dialogs */
  surface: string;
  /** Alternating section background */
  surfaceAlt: string;
  text: string;
  textMuted: string;
  /** Decorative hairlines */
  border: string;
  /** Form field outlines (needs 3:1 against its background) */
  borderStrong: string;
  /** The single brand accent */
  accent: string;
  /** Text on top of `accent` */
  onAccent: string;
  /** Tint behind selected calendar nights */
  accentSoft: string;
  focus: string;
  success: string;
  danger: string;
  /** Photo overlay colour. Text on photos is always `onScrim`. */
  scrim: string;
  onScrim: string;
};

export type ModeTokens = {
  colors: ColorTokens;
  /** 0–1. Overlay strength directly behind text on photos. */
  scrimOpacity: number;
  /** CSS filter for photos, so they sit comfortably on a dark page */
  imageFilter: string;
  shadow: { card: string; float: string };
};

export type ThemePreset = {
  fonts: FontPairingName;
  light: ModeTokens;
  dark: ModeTokens;
  radius: { control: string; card: string; image: string };
  spacing: {
    /** Base unit: every Tailwind spacing class is a multiple of this */
    unit: string;
    /** Vertical padding between page sections */
    section: string;
    /** Horizontal page padding */
    gutter: string;
    /** Maximum content width */
    container: string;
  };
};

type FontSpec = {
  /** Exact Google Fonts family name */
  family: string;
  /** Google Fonts weight syntax: "400", "400;600", or "400..600" for variable fonts */
  weights: string;
  /** Used until the web font arrives */
  fallback: "serif" | "sans-serif";
};

/* ------------------------------------------------------------------ */
/* 1. Active preset                                                    */
/* ------------------------------------------------------------------ */

const activePreset: PresetName = "earthy-luxury"; // "earthy-luxury" | "minimal-mono" | "forest"

/* ------------------------------------------------------------------ */
/* 2. Fonts (any Google Fonts family; downloaded at build time)        */
/* ------------------------------------------------------------------ */

export const fontPairings = {
  "marcellus-figtree": {
    display: { family: "Marcellus", weights: "400", fallback: "serif" },
    body: { family: "Figtree", weights: "400..600", fallback: "sans-serif" },
  },
  "instrument-pair": {
    display: { family: "Instrument Serif", weights: "400", fallback: "serif" },
    body: { family: "Instrument Sans", weights: "400..600", fallback: "sans-serif" },
  },
  "gilda-mulish": {
    display: { family: "Gilda Display", weights: "400", fallback: "serif" },
    body: { family: "Mulish", weights: "400..600", fallback: "sans-serif" },
  },
} satisfies Record<string, { display: FontSpec; body: FontSpec }>;

/** Extra fonts per writing system. Only sent to visitors reading a language that uses it. */
export const scriptFonts = {
  devanagari: {
    display: { family: "Tiro Devanagari Hindi", weights: "400", fallback: "serif" },
    body: { family: "Hind", weights: "400;600", fallback: "sans-serif" },
  },
} satisfies Record<string, { display: FontSpec; body: FontSpec }>;

/* ------------------------------------------------------------------ */
/* 3. Presets                                                          */
/* ------------------------------------------------------------------ */

export const presets = {
  "earthy-luxury": {
    fonts: "marcellus-figtree",
    light: {
      colors: {
        bg: "#FAF6F0",
        surface: "#FFFFFF",
        surfaceAlt: "#F1E9DE",
        text: "#2B211C",
        textMuted: "#67584D",
        border: "#E0D5C7",
        borderStrong: "#8C7A6C",
        accent: "#A04527",
        onAccent: "#FFFFFF",
        accentSoft: "#F3DDD2",
        focus: "#A04527",
        success: "#2F6A41",
        danger: "#AE2A25",
        scrim: "#1E130D",
        onScrim: "#FFFFFF",
      },
      scrimOpacity: 0.62,
      imageFilter: "none",
      shadow: {
        card: "0 1px 2px rgb(74 47 30 / 0.06), 0 8px 24px rgb(74 47 30 / 0.06)",
        float: "0 4px 12px rgb(74 47 30 / 0.12), 0 20px 48px rgb(74 47 30 / 0.14)",
      },
    },
    dark: {
      colors: {
        bg: "#1A1411",
        surface: "#251D18",
        surfaceAlt: "#211915",
        text: "#F5EDE3",
        textMuted: "#BFAF9F",
        border: "#40342B",
        borderStrong: "#94816F",
        accent: "#E8916E",
        onAccent: "#24130B",
        accentSoft: "#4F2F22",
        focus: "#F0A98B",
        success: "#8CC79A",
        danger: "#F39A90",
        scrim: "#120B07",
        onScrim: "#F9F2E9",
      },
      scrimOpacity: 0.72,
      imageFilter: "brightness(0.88)",
      shadow: {
        card: "0 0 0 1px rgb(255 236 217 / 0.05), 0 10px 28px rgb(0 0 0 / 0.32)",
        float: "0 0 0 1px rgb(255 236 217 / 0.08), 0 24px 56px rgb(0 0 0 / 0.5)",
      },
    },
    radius: { control: "0.5rem", card: "0.75rem", image: "0.75rem" },
    spacing: {
      unit: "0.25rem",
      section: "clamp(4.5rem, 10vw, 8.5rem)",
      gutter: "clamp(1.25rem, 5vw, 3rem)",
      container: "76rem",
    },
  },

  "minimal-mono": {
    fonts: "instrument-pair",
    light: {
      colors: {
        bg: "#FFFFFF",
        surface: "#FFFFFF",
        surfaceAlt: "#F4F4F4",
        text: "#111111",
        textMuted: "#5A5A5A",
        border: "#E2E2E2",
        borderStrong: "#7A7A7A",
        accent: "#111111",
        onAccent: "#FFFFFF",
        accentSoft: "#E4E4E4",
        focus: "#111111",
        success: "#1F6B3A",
        danger: "#B3261E",
        scrim: "#0A0A0A",
        onScrim: "#FFFFFF",
      },
      scrimOpacity: 0.6,
      imageFilter: "none",
      shadow: {
        card: "0 0 0 1px rgb(0 0 0 / 0.07)",
        float: "0 0 0 1px rgb(0 0 0 / 0.08), 0 20px 48px rgb(0 0 0 / 0.12)",
      },
    },
    dark: {
      colors: {
        bg: "#0E0E0E",
        surface: "#191919",
        surfaceAlt: "#151515",
        text: "#F3F3F3",
        textMuted: "#ADADAD",
        border: "#303030",
        borderStrong: "#808080",
        accent: "#F3F3F3",
        onAccent: "#111111",
        accentSoft: "#3A3A3A",
        focus: "#FFFFFF",
        success: "#86CC9A",
        danger: "#F59B93",
        scrim: "#000000",
        onScrim: "#F7F7F7",
      },
      scrimOpacity: 0.7,
      imageFilter: "brightness(0.86)",
      shadow: {
        card: "0 0 0 1px rgb(255 255 255 / 0.08)",
        float: "0 0 0 1px rgb(255 255 255 / 0.12), 0 24px 56px rgb(0 0 0 / 0.6)",
      },
    },
    radius: { control: "0rem", card: "0rem", image: "0rem" },
    spacing: {
      unit: "0.25rem",
      section: "clamp(5rem, 11vw, 9.5rem)",
      gutter: "clamp(1.25rem, 5vw, 3.5rem)",
      container: "78rem",
    },
  },

  forest: {
    fonts: "gilda-mulish",
    light: {
      colors: {
        bg: "#F8F5EA",
        surface: "#FFFDF7",
        surfaceAlt: "#E9EADB",
        text: "#17271E",
        textMuted: "#4C5C50",
        border: "#D6D6C2",
        borderStrong: "#718068",
        accent: "#28573D",
        onAccent: "#FFFDF7",
        accentSoft: "#D3E2D0",
        focus: "#28573D",
        success: "#28643F",
        danger: "#A52F25",
        scrim: "#0B1B12",
        onScrim: "#FFFDF7",
      },
      scrimOpacity: 0.62,
      imageFilter: "none",
      shadow: {
        card: "0 1px 2px rgb(23 50 34 / 0.06), 0 8px 24px rgb(23 50 34 / 0.06)",
        float: "0 4px 12px rgb(23 50 34 / 0.1), 0 20px 48px rgb(23 50 34 / 0.14)",
      },
    },
    dark: {
      colors: {
        bg: "#0F1B14",
        surface: "#18271E",
        surfaceAlt: "#142219",
        text: "#F2EEDF",
        textMuted: "#AEBBAA",
        border: "#2C4134",
        borderStrong: "#7B8F80",
        accent: "#A9D0A5",
        onAccent: "#0F2116",
        accentSoft: "#2C4C39",
        focus: "#C4E3C0",
        success: "#94D0A1",
        danger: "#F2A093",
        scrim: "#06100A",
        onScrim: "#F6F2E4",
      },
      scrimOpacity: 0.72,
      imageFilter: "brightness(0.88)",
      shadow: {
        card: "0 0 0 1px rgb(226 243 220 / 0.05), 0 10px 28px rgb(0 0 0 / 0.3)",
        float: "0 0 0 1px rgb(226 243 220 / 0.08), 0 24px 56px rgb(0 0 0 / 0.5)",
      },
    },
    radius: { control: "1.5rem", card: "1.25rem", image: "1.25rem" },
    spacing: {
      unit: "0.25rem",
      section: "clamp(4.5rem, 10vw, 8.5rem)",
      gutter: "clamp(1.25rem, 5vw, 3rem)",
      container: "76rem",
    },
  },
} satisfies Record<string, ThemePreset>;

export type PresetName = "earthy-luxury" | "minimal-mono" | "forest";
export type FontPairingName = keyof typeof fontPairings;

function isPresetName(value: string | undefined): value is PresetName {
  return value !== undefined && value in presets;
}

/**
 * NEXT_PUBLIC_THEME_PRESET optionally overrides `activePreset`, so one codebase can be
 * deployed several times with different looks (for example, one demo link per preset).
 */
const override = process.env.NEXT_PUBLIC_THEME_PRESET;

export const presetName: PresetName = isPresetName(override) ? override : activePreset;
export const theme: ThemePreset = presets[presetName];
