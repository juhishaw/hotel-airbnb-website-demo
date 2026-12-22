import { site, type Stay } from "../../site.config";

export type Quote = {
  nights: number;
  nightlyRate: number;
  roomTotal: number;
  cleaningFee: number;
  taxRate: number;
  tax: number;
  total: number;
  /** What Airbnb would add on top, and so what the guest saves */
  airbnbFee: number;
};

/** GST depends on the nightly rate, not on the total. */
export function taxRateFor(nightlyRate: number): number {
  const slab = site.booking.taxSlabs.find(({ upToNightlyRate }) => nightlyRate <= upToNightlyRate);
  return slab?.rate ?? 0;
}

/**
 * The one place prices are calculated. All amounts are whole rupees.
 * When you add a real payment provider, call this on the server too: never trust a total
 * sent by the browser.
 */
export function calculateQuote(stay: Pick<Stay, "cleaningFee">, nightlyRate: number, nights: number): Quote {
  const { cleaningFee } = stay;
  const roomTotal = nightlyRate * nights;
  const subtotal = roomTotal + cleaningFee;
  const taxRate = taxRateFor(nightlyRate);
  const tax = Math.round(subtotal * taxRate);
  return {
    nights,
    nightlyRate,
    roomTotal,
    cleaningFee,
    taxRate,
    tax,
    total: subtotal + tax,
    airbnbFee: Math.round(subtotal * site.booking.airbnbGuestFeeRate),
  };
}
