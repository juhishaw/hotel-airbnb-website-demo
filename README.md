<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/banner-dark.jpg">
  <img src="docs/images/banner-light.jpg" alt="Palash Retreat, a direct-booking website for boutique stays, shown on desktop and phone">
</picture>

<p align="center">
  <br>
  Guests see live dates and the full price, then book without Airbnb.<br>
  Owners manage bookings, dates and prices from a small admin.
</p>

<p align="center">
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-2B211C?style=flat-square&logo=nextdotjs&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-2B211C?style=flat-square&logo=react&logoColor=white">
  <img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-strict-2B211C?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind%20CSS-4-2B211C?style=flat-square&logo=tailwindcss&logoColor=white">
  <img alt="Lighthouse mobile 97 to 100" src="https://img.shields.io/badge/Lighthouse%20mobile-97%20to%20100-A04527?style=flat-square">
</p>

<p align="center">
  <a href="https://hotel-airbnb-website-demo.vercel.app"><b>Try the live demo</b></a>
</p>

<p align="center">
  <a href="#walkthrough">Walkthrough</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#run-it">Run it</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="docs/CUSTOMISING.md">Customise</a> ·
  <a href="docs/GOING-LIVE.md">Go live</a>
</p>

> Palash Retreat is a fictional farm stay near Delhi NCR. This is a demo: payments are simulated and no real bookings are taken. To look around the [admin](https://hotel-airbnb-website-demo.vercel.app/admin), use the password `palash-demo`.

## Walkthrough

<img src="docs/images/walkthrough.webp" width="100%" alt="Animated preview: browsing stays, switching to dark mode and Hindi, picking dates, and booking on a phone">

**Full video, with captions** (1 min 36 s, no sound). Also in [full HD](docs/palash-retreat-walkthrough.mp4?raw=true).

https://github.com/user-attachments/assets/5eee448a-e8a5-4730-8443-5a1f2499a34b

## What it does

- **Booking**: a calendar with taken dates crossed out, then guest details, payment and a booking ID
- **Clear prices**: nights, cleaning fee and GST before payment, with the saving against Airbnb
- **English and Hindi**: a separate address for each language, with prices and dates formatted to match
- **Light and dark**: follows the device, and remembers the guest's choice
- **Owner admin**: view bookings, block dates and change nightly rates
- **WhatsApp and phone**: one tap to reach the host
- **Reskinnable**: colours, fonts, facts and words live in config files, not components

## Screenshots

### On a phone

<img src="docs/images/phones.jpg" alt="Four phone screens: home, booking calendar, home in Hindi, and home in dark mode">

### Three looks, one setting

Earthy Luxury, Minimal Mono and Forest. Each has its own fonts, colours, corners and dark mode.

<img src="docs/images/presets.jpg" alt="The home page in the Earthy Luxury, Minimal Mono and Forest themes">

### Browse

<table>
  <tr>
    <td width="50%"><a href="docs/screenshots/stays-desktop-light.jpg"><img src="docs/screenshots/stays-desktop-light.jpg" alt="List of stays with prices"></a><br><sub>Every stay, with its price up front</sub></td>
    <td width="50%"><a href="docs/screenshots/stay-detail.jpg"><img src="docs/screenshots/stay-detail.jpg" alt="Page for one stay"></a><br><sub>A page for each stay</sub></td>
  </tr>
  <tr>
    <td width="50%"><a href="docs/screenshots/airbnb-comparison.jpg"><img src="docs/screenshots/airbnb-comparison.jpg" alt="Price comparison with Airbnb"></a><br><sub>What guests save by booking direct</sub></td>
    <td width="50%"><a href="docs/screenshots/gallery.jpg"><img src="docs/screenshots/gallery.jpg" alt="Photo gallery"></a><br><sub>Gallery for touch, mouse or keyboard</sub></td>
  </tr>
</table>

### Book

<table>
  <tr>
    <td width="50%"><a href="docs/screenshots/booking-1-dates.jpg"><img src="docs/screenshots/booking-1-dates.jpg" alt="Choosing dates on a calendar"></a><br><sub>1. Pick dates</sub></td>
    <td width="50%"><a href="docs/screenshots/booking-2-details.jpg"><img src="docs/screenshots/booking-2-details.jpg" alt="Guest details form"></a><br><sub>2. Add details</sub></td>
  </tr>
  <tr>
    <td width="50%"><a href="docs/screenshots/booking-3-payment.jpg"><img src="docs/screenshots/booking-3-payment.jpg" alt="Test payment step"></a><br><sub>3. Pay, in test mode</sub></td>
    <td width="50%"><a href="docs/screenshots/booking-4-confirmed.jpg"><img src="docs/screenshots/booking-4-confirmed.jpg" alt="Booking confirmation with an ID"></a><br><sub>4. Booked</sub></td>
  </tr>
</table>

### Manage

<table>
  <tr>
    <td width="50%"><a href="docs/screenshots/admin-bookings.jpg"><img src="docs/screenshots/admin-bookings.jpg" alt="Admin list of bookings"></a><br><sub>Bookings</sub></td>
    <td width="50%"><a href="docs/screenshots/admin-dates-prices.jpg"><img src="docs/screenshots/admin-dates-prices.jpg" alt="Admin calendar and rates"></a><br><sub>Dates and prices</sub></td>
  </tr>
</table>

<details>
<summary><b>Dark mode, Hindi and tablet</b></summary>
<br>

<table>
  <tr>
    <td width="50%"><a href="docs/screenshots/home-desktop-dark.jpg"><img src="docs/screenshots/home-desktop-dark.jpg" alt="Home page in dark mode"></a><br><sub>Dark mode</sub></td>
    <td width="50%"><a href="docs/screenshots/booking-hindi-dark.jpg"><img src="docs/screenshots/booking-hindi-dark.jpg" alt="Booking in Hindi, dark mode"></a><br><sub>Booking in Hindi</sub></td>
  </tr>
  <tr>
    <td width="50%"><a href="docs/screenshots/home-hindi-light.jpg"><img src="docs/screenshots/home-hindi-light.jpg" alt="Home page in Hindi"></a><br><sub>Home in Hindi</sub></td>
    <td width="50%"><a href="docs/screenshots/stays-desktop-dark.jpg"><img src="docs/screenshots/stays-desktop-dark.jpg" alt="Stays in dark mode"></a><br><sub>Stays, dark</sub></td>
  </tr>
  <tr>
    <td width="50%"><a href="docs/screenshots/preset-minimal-mono-dark.jpg"><img src="docs/screenshots/preset-minimal-mono-dark.jpg" alt="Minimal Mono in dark mode"></a><br><sub>Minimal Mono, dark</sub></td>
    <td width="50%"><a href="docs/screenshots/preset-forest-dark.jpg"><img src="docs/screenshots/preset-forest-dark.jpg" alt="Forest in dark mode"></a><br><sub>Forest, dark</sub></td>
  </tr>
</table>

<p align="center"><img src="docs/screenshots/tablet-home-light.jpg" width="50%" alt="Home page on a tablet"></p>

</details>

## Run it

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

<details>
<summary><b>Design decisions</b></summary>
<br>

- **Tokens become CSS variables.** `src/lib/theme.ts` turns the preset into variables and Tailwind classes point at them. A tiny script sets light or dark before the first paint, so the page never flashes.
- **The language is in the URL.** Every page is prerendered per language, so search engines index both, `<html lang>` is always right, and Hindi fonts are only sent to Hindi pages.
- **The booking is in the URL too.** Back, refresh, shared links and switching language mid-booking all work. Personal details stay in session storage and disappear with the tab.
- **Dates are strings, not `Date` objects.** A night has no time zone, which avoids the classic off-by-one-day bug.
- **Demo data lives in the visitor's browser.** Each prospect gets a private sandbox: they can book, then find the booking in the admin, without a server. It is not shared between devices.

</details>

## Quality

| Lighthouse, mobile | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Home | 99 | 100 | 100 | 100 |
| Home (Hindi) | 100 | 100 | 100 | 100 |
| Stay | 100 | 100 | 100 | 100 |
| Book | 97 | 100 | 100 | 100 |

<details>
<summary><b>How this was measured, and contrast ratios</b></summary>
<br>

Measured on 23 December 2026 against the production build on a local machine.

- **axe-core**: 0 violations in 66 scans (3 presets × light and dark × 11 pages and states, on phone and desktop widths).
- **Keyboard**: a full booking was completed without a mouse in an automated test.
- **Layout**: no overflow or clipped text on 8 pages at 14 sizes, from 320×568 to 2560×1440, including landscape phones.
- **Not tested**: a real screen reader. Try VoiceOver or NVDA before calling a client site fully WCAG 2.2 AA; tools cannot check everything.

Lowest contrast ratios per preset (`npm run check:contrast` prints all of them):

| Preset | Text, light | Text, dark | Text on photos, light / dark | Field outlines and focus, lowest |
| --- | --- | --- | --- | --- |
| Earthy Luxury | 5.17 | 6.87 | 5.11 / 7.23 | 3.41 |
| Minimal Mono | 5.93 | 7.83 | 5.25 / 7.95 | 3.90 |
| Forest | 5.69 | 7.59 | 4.92 / 7.07 | 3.46 |

Text needs 4.5:1 and outlines need 3:1. "Text on photos" assumes the photo behind is pure white, the worst possible case.

</details>

## Guides

| Guide | For |
| --- | --- |
| [Customising](docs/CUSTOMISING.md) | Rebranding in 10 minutes, colours, fonts, rooms, languages |
| [Going live](docs/GOING-LIVE.md) | Connecting a database and Razorpay, securing the admin |
| [Client checklist](docs/CLIENT-CHECKLIST.md) | Everything to collect and check for each client |

## Credits

Demo photos are from [Unsplash](https://unsplash.com/license) and load from its servers. Icons are [Lucide](https://lucide.dev). Fonts are from Google Fonts.
