# Customising the site

| To change | Edit |
| --- | --- |
| Colours, fonts, corners, spacing | `theme.config.ts` |
| Phone, prices, rooms, photos, tax, map | `site.config.ts` |
| Every word on the site | `messages/en.json`, `messages/hi.json` |

## Rebrand for a new client in 10 minutes

1. **Look (2 min).** In `theme.config.ts`, set `activePreset` to `"earthy-luxury"`, `"minimal-mono"` or `"forest"`.
2. **Facts (3 min).** In `site.config.ts`, update `contact`, `location`, `stays` (prices, guests, fees) and `booking`.
3. **Photos (2 min).** Put them in `public/images` and point `photos` in `site.config.ts` at them, e.g. `"/images/hero.jpg"`.
4. **Words (3 min).** In `messages/en.json` and `hi.json`, edit the `content` block. The `ui` block (buttons, labels) can stay.
5. Run `npm run check:contrast && npm run typecheck`, then deploy.

The full list is in [the client checklist](CLIENT-CHECKLIST.md).

## Change colours

Each preset has `light` and `dark` colours. Start with `accent` and `onAccent` (the text on accent-coloured buttons), then run `npm run check:contrast`, which fails if any pair drops below WCAG AA.

## Change fonts

Add a pairing to `fontPairings` using any Google Fonts name, then use its key in the preset's `fonts`:

```ts
"lora-inter": {
  display: { family: "Lora", weights: "400", fallback: "serif" },
  body: { family: "Inter", weights: "400..600", fallback: "sans-serif" },
},
```

`weights` uses Google's format: `"400"`, `"400;600"`, or `"400..600"` for variable fonts. Restart the server to download them.

## Show all three looks to a prospect

Deploy the same code three times and set `NEXT_PUBLIC_THEME_PRESET` to a different preset in each. It overrides `activePreset`.

## Add or rename a room

Room IDs appear in three places: the `StayId` type and `stays` list in `site.config.ts`, and `content.stays` in each messages file. The type checker points out any you miss, including the sample bookings in `src/lib/data/demo-data.ts`.

## Add a language

1. Copy `messages/en.json` to, say, `messages/pa.json` and translate it.
2. Add it to `locales` in `src/i18n/config.ts`: `pa: { label: "ਪੰਜਾਬੀ", intl: "pa-IN", script: "gurmukhi" }`.
3. Add it to `dictionaries` in `src/i18n/dictionaries.ts`.
4. If it uses a new script, add its fonts to `scriptFonts` in `theme.config.ts`. The key must be the Google Fonts subset name (`gurmukhi`, `tamil`, `bengali`…).

URLs, the language switch, the sitemap and SEO tags pick it up from there. English lives at `/`, others at `/hi`, `/pa` and so on.
