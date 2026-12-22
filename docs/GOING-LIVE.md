# Going live

The demo keeps bookings in the visitor's browser and fakes payments. These steps replace both, and secure the admin.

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
