# Per-client checklist

## Before you start: ask the client for

- [ ] Logo, brand colours, and any fonts they already use
- [ ] 12 to 16 photos, at least 2000 px wide, with permission to use them
- [ ] Phone, WhatsApp number, email, exact map location
- [ ] For each room: name, price, cleaning fee, guests, beds, baths, features
- [ ] Real guest reviews, with permission to quote
- [ ] Cancellation, pets, food and ID policies

## Look: `theme.config.ts`

- [ ] Choose `activePreset`
- [ ] Set `accent` and `onAccent` for light and dark
- [ ] Choose a font pairing
- [ ] `npm run check:contrast` passes
- [ ] Replace the logo in `src/components/layout/logo.tsx` and the browser icon in `src/app/icon.svg`

## Facts: `site.config.ts`

- [ ] `isDemo: false`, which removes the "fictional" line from the footer
- [ ] `contact`: the demo phone number is a placeholder and does not ring
- [ ] `contact.whatsapp`: digits only, with 91 in front
- [ ] `photos`, then remove the Unsplash entry from `next.config.ts`
- [ ] `stays`, `location` and `gallery`
- [ ] `booking.idPrefix`, check-in and check-out times, minimum and maximum nights
- [ ] `booking.taxSlabs`: GST confirmed by the client's accountant
- [ ] `booking.airbnbGuestFeeRate`: matches what guests really pay on this client's Airbnb listing. "You save ₹X" is a public claim

## Words: `messages/*.json`

- [ ] `content` rewritten in English and Hindi
- [ ] Alt text in `content.photos` describes the new photos
- [ ] Only real reviews in `content.reviews`
- [ ] Hindi read by a native speaker
- [ ] `ui.stay.cancellation` matches the client's policy

## Going live

- [ ] Real database connected ([Going live](GOING-LIVE.md), "Connect a database")
- [ ] Razorpay tested with test keys, then live keys; test-mode note and failure button removed
- [ ] `ADMIN_PASSWORD`, `ADMIN_SECRET` and `NEXT_PUBLIC_SITE_URL` set
- [ ] Demo wording removed from `ui.booking.confirmation.text`, `ui.booking.payment.testMode` and `ui.admin.demoNote`
- [ ] Privacy policy, terms and refund policy pages added. Razorpay asks for these
- [ ] One real booking made from a phone, end to end
- [ ] Sitemap submitted in Google Search Console
