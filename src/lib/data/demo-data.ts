import { getStay, stays, type StayId } from "../../../site.config";
import { addDays, nightsBetween, today, type IsoDate } from "../dates";
import { calculateQuote } from "../pricing";
import type { Booking, Rates } from "./types";

export type DemoData = {
  rates: Rates;
  blocked: Record<StayId, IsoDate[]>;
  bookings: Booking[];
};

type Sample = [stayId: StayId, startsInDays: number, nights: number, guests: number, name: string];

/** Dates are relative to today, so the demo always looks current. */
const samples: Sample[] = [
  ["amaltas-suite", -6, 2, 2, "Ishita Rao"],
  ["neem-cottage", 2, 3, 4, "Vikram Sethi"],
  ["palash-farmhouse", 4, 2, 9, "Nandini Kapoor"],
  ["amaltas-suite", 6, 2, 2, "Aarav Menon"],
  ["palash-farmhouse", 18, 3, 8, "Zoya Khan"],
  ["neem-cottage", 24, 2, 3, "Tenzin Dorjee"],
];

const blockedInDays: Record<StayId, number[]> = {
  "palash-farmhouse": [11, 12, 32, 33],
  "neem-cottage": [14, 15],
  "amaltas-suite": [16, 17, 18],
};

export function createDemoData(): DemoData {
  const start = today();

  const bookings = samples.map(([stayId, startsInDays, nights, guests, name], index): Booking => {
    const stay = getStay(stayId)!;
    const checkIn = addDays(start, startsInDays);
    return {
      id: `PR-DEMO0${index + 1}`,
      stayId,
      checkIn,
      checkOut: addDays(checkIn, nights),
      guests,
      guest: {
        name,
        email: `${name.split(" ")[0].toLowerCase()}@example.com`,
        phone: "+910000000000",
      },
      total: calculateQuote(stay, stay.nightlyRate, nights).total,
      status: "confirmed",
      paymentId: `pay_demo${index + 1}`,
      createdAt: Date.now(),
    };
  });

  return {
    rates: Object.fromEntries(stays.map((stay) => [stay.id, stay.nightlyRate])) as Rates,
    blocked: Object.fromEntries(
      stays.map(({ id }) => [id, blockedInDays[id].map((days) => addDays(start, days))]),
    ) as DemoData["blocked"],
    bookings,
  };
}

export const bookedNights = (booking: Booking) => nightsBetween(booking.checkIn, booking.checkOut);
