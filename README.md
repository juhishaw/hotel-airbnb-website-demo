# Palash Retreat: direct-booking website for stays

A demo booking website for a farm stay near Delhi NCR. Guests check live dates, see the full price and book without Airbnb. Owners manage bookings, dates and prices from a small admin.

It is built to be reskinned: **looks**, **facts** and **words** each live in their own files, so a new client does not mean new components.

| To change | Edit |
| --- | --- |
| Colours, fonts, corners, spacing | `theme.config.ts` |
| Phone, prices, rooms, photos, tax, map | `site.config.ts` |
| Every word on the site | `messages/en.json`, `messages/hi.json` |

## Setup

Needs Node 22 or newer (`nvm use` picks it up from `.nvmrc`).

```bash
npm install
npm run dev
```

Open http://localhost:3000. The admin is at `/admin`; the demo password is `palash-demo`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build`, then `npm start` | Production build and server |
| `npm test` | Tests for dates, prices, date selection and form rules |
| `npm run check:contrast` | Contrast ratios for every preset, light and dark |
| `npm run typecheck`, `npm run lint` | Code checks. A missing translation fails the type check |

The first run downloads the Google Fonts named in the theme and stores them in `public/fonts`.

## Rebrand for a new client in 10 minutes

1. **Look (2 min).** In `theme.config.ts`, set `activePreset` to `"earthy-luxury"`, `"minimal-mono"` or `"forest"`.
2. **Facts (3 min).** In `site.config.ts`, update `contact`, `location`, `stays` (prices, guests, fees) and `booking`.
3. **Photos (2 min).** Put them in `public/images` and point `photos` in `site.config.ts` at them, e.g. `"/images/hero.jpg"`.
4. **Words (3 min).** In `messages/en.json` and `hi.json`, edit the `content` block. The `ui` block (buttons, labels) can stay.
5. Run `npm run check:contrast && npm run typecheck`, then deploy.

The full list is in [docs/CLIENT-CHECKLIST.md](docs/CLIENT-CHECKLIST.md).

### Change colours

Each preset has `light` and `dark` colours. Start with `accent` and `onAccent` (the text on accent-coloured buttons), then run `npm run check:contrast`, which fails if any pair drops below WCAG AA.

### Change fonts

Add a pairing to `fontPairings` using any Google Fonts name, then use its key in the preset's `fonts`:

```ts
"lora-inter": {
  display: { family: "Lora", weights: "400", fallback: "serif" },
  body: { family: "Inter", weights: "400..600", fallback: "sans-serif" },
},
```

`weights` uses Google's format: `"400"`, `"400;600"`, or `"400..600"` for variable fonts. Restart the server to download them.

### Show all three looks to a prospect

Deploy the same code three times and set `NEXT_PUBLIC_THEME_PRESET` to a different preset in each. It overrides `activePreset`.

### Add or rename a room

Room IDs appear in three places: the `StayId` type and `stays` list in `site.config.ts`, and `content.stays` in each messages file. The type checker points out any you miss, including the sample bookings in `src/lib/data/demo-data.ts`.

## Add a language

1. Copy `messages/en.json` to, say, `messages/pa.json` and translate it.
2. Add it to `locales` in `src/i18n/config.ts`: `pa: { label: "ਪੰਜਾਬੀ", intl: "pa-IN", script: "gurmukhi" }`.
3. Add it to `dictionaries` in `src/i18n/dictionaries.ts`.
4. If it uses a new script, add its fonts to `scriptFonts` in `theme.config.ts`. The key must be the Google Fonts subset name (`gurmukhi`, `tamil`, `bengali`…).

URLs, the language switch, the sitemap and SEO tags pick it up from there. English lives at `/`, others at `/hi`, `/pa` and so on.

## How it works

```
theme.config.ts        design tokens and presets
site.config.ts         facts about the property
messages/              all text, one file per language
src/
  app/[locale]/        pages: home, stays/[stay], book, book/confirmation, admin
  components/          ui, layout, home, stays, booking, admin
  i18n/                languages, dictionaries, price and date formatting
  lib/
    data/              BookingRepository: the only door to stored data
    payment/           PaymentProvider: the only door to payments
    pricing.ts         nights × rate + cleaning + GST, and the Airbnb comparison
    stay-selection.ts  the rules for picking dates
    dates.ts           calendar maths on "YYYY-MM-DD" strings
  proxy.ts             language routing and the admin guard
```

Decisions worth being able to explain:

- **Tokens become CSS variables.** `src/lib/theme.ts` turns the preset into variables and Tailwind classes point at them. A tiny script sets light or dark before the first paint, so the page never flashes.
- **The language is in the URL.** Every page is prerendered per language, so search engines index both, `<html lang>` is always right, and Hindi fonts are only sent to Hindi pages.
- **The booking is in the URL too.** Back, refresh, shared links and switching language mid-booking all work. Personal details stay in session storage and disappear with the tab.
- **Dates are strings, not `Date` objects.** A night has no time zone, which avoids the classic off-by-one-day bug.
- **Demo data lives in the visitor's browser.** Each prospect gets a private sandbox: they can book, then find the booking in the admin, without a server. It is not shared between devices.

## Connect a database

The UI only knows the `BookingRepository` interface in `src/lib/data/types.ts`.

1. Create tables for `rates`, `blocked_nights` and `bookings`.
2. Write `src/lib/data/api-repository.ts`, implementing each method with `fetch` to your own route handlers.
3. Change the one line in `src/lib/data/index.ts`:

```ts
export const repository: BookingRepository = apiRepository;
```

On the server:

- **Prevent double bookings in the database**, not just in code. In Postgres, use an exclusion constraint on the room and date range.
- **Recalculate the price** with `calculateQuote`. Never trust a total sent by the browser.
- **Check the admin session** in every route that reads bookings or changes data. The demo has no such routes, so only the page is protected today.
- `setRate` changes live prices in the browser. The home page's first HTML uses the prices in `site.config.ts`; load them from the database there too.

## Connect Razorpay

`src/lib/payment/types.ts` follows Razorpay's three steps: create an order, open checkout, verify the signature. The demo provider fakes all three. The outline below has not been run against a Razorpay account, so test it with test keys first.

1. Add `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` and `NEXT_PUBLIC_RAZORPAY_KEY_ID` to `.env.local`, starting with `rzp_test_` keys. The secret must never have the `NEXT_PUBLIC_` prefix.
2. **Create order**: a route handler that looks up the held booking, recalculates its total and posts it, in paise, to `https://api.razorpay.com/v1/orders`.
3. **Checkout**: load `https://checkout.razorpay.com/v1/checkout.js` and open it with the order ID. Resolve with the response from `handler`; throw `PaymentDeclinedError` from `modal.ondismiss`.
4. **Verify**: a route handler that compares the signature with this value:

```ts
createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
  .update(`${razorpay_order_id}|${razorpay_payment_id}`)
  .digest("hex");
```

5. Put the three in a `razorpayProvider` and use it instead of `createDemoProvider` in `src/components/booking/booking-flow.tsx`. Remove the "Simulate a failed payment" button and the test-mode note.
6. Add a webhook for `payment.captured`, so a booking is confirmed even if the guest closes the tab after paying.

## Admin login

The demo uses one shared password and a signed cookie (`src/lib/auth.ts`). Before real guest data goes behind it, set these, or use an auth provider:

| Variable | Purpose |
| --- | --- |
| `ADMIN_PASSWORD` | Replaces the public demo password and hides the hint |
| `ADMIN_SECRET` | Long random string that signs the session cookie |
| `NEXT_PUBLIC_SITE_URL` | Public address, for SEO tags and the sitemap |
| `NEXT_PUBLIC_THEME_PRESET` | Optional. Overrides `activePreset` |

## Accessibility and performance

Measured on 23 December 2026 against the production build on a local machine.

- **axe-core**: 0 violations in 66 scans (3 presets × light and dark × 11 pages and states, on phone and desktop widths).
- **Keyboard**: a full booking was completed without a mouse in an automated test.
- **Layout**: no overflow or clipped text on 8 pages at 14 sizes, from 320×568 to 2560×1440, including landscape phones.
- **Not tested**: a real screen reader. Try VoiceOver or NVDA before calling a client site fully WCAG 2.2 AA; tools cannot check everything.

| Lighthouse, mobile | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Home | 99 | 100 | 100 | 100 |
| Home (Hindi) | 100 | 100 | 100 | 100 |
| Stay | 100 | 100 | 100 | 100 |
| Book | 97 | 100 | 100 | 100 |

Lowest contrast ratios per preset (`npm run check:contrast` prints all of them):

| Preset | Text, light | Text, dark | Text on photos, light / dark | Field outlines and focus, lowest |
| --- | --- | --- | --- | --- |
| Earthy Luxury | 5.17 | 6.87 | 5.11 / 7.23 | 3.41 |
| Minimal Mono | 5.93 | 7.83 | 5.25 / 7.95 | 3.90 |
| Forest | 5.69 | 7.59 | 4.92 / 7.07 | 3.46 |

Text needs 4.5:1 and outlines need 3:1. "Text on photos" assumes the photo behind is pure white, the worst possible case.

## Credits

Demo photos are from [Unsplash](https://unsplash.com/license) and load from its servers. Icons are [Lucide](https://lucide.dev). Fonts are from Google Fonts.
