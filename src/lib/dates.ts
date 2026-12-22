/**
 * Calendar dates are plain "YYYY-MM-DD" strings. They have no time zone, so a booking means the
 * same nights for a guest in Delhi and one in London. All arithmetic is done in UTC.
 */
export type IsoDate = string;

const DAY_MS = 24 * 60 * 60 * 1000;
const PROPERTY_TIME_ZONE = "Asia/Kolkata";

const toUtc = (date: IsoDate) => new Date(`${date}T00:00:00Z`);
const toIso = (date: Date): IsoDate => date.toISOString().slice(0, 10);

/** Today's date at the property, wherever the visitor is. */
export function today(): IsoDate {
  // The en-CA locale formats dates as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", { timeZone: PROPERTY_TIME_ZONE }).format(new Date());
}

export function isIsoDate(value: string | null | undefined): value is IsoDate {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = toUtc(value);
  return !Number.isNaN(date.getTime()) && toIso(date) === value;
}

export function addDays(date: IsoDate, days: number): IsoDate {
  return toIso(new Date(toUtc(date).getTime() + days * DAY_MS));
}

/** Moves by whole months, keeping the day where possible (31 Jan + 1 month = 28 Feb). */
export function addMonths(date: IsoDate, months: number): IsoDate {
  const start = toUtc(date);
  const lastDay = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + months + 1, 0)).getUTCDate();
  return toIso(
    new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + months, Math.min(start.getUTCDate(), lastDay))),
  );
}

export const startOfMonth = (date: IsoDate): IsoDate => `${date.slice(0, 7)}-01`;
export const dayOfMonth = (date: IsoDate): number => Number(date.slice(8));

/** 0 = Monday … 6 = Sunday */
export const weekday = (date: IsoDate): number => (toUtc(date).getUTCDay() + 6) % 7;

export function countNights(checkIn: IsoDate, checkOut: IsoDate): number {
  return Math.round((toUtc(checkOut).getTime() - toUtc(checkIn).getTime()) / DAY_MS);
}

/** Every night of a stay. The check-out date is not a night. */
export function nightsBetween(checkIn: IsoDate, checkOut: IsoDate): IsoDate[] {
  return Array.from({ length: Math.max(0, countNights(checkIn, checkOut)) }, (_, i) => addDays(checkIn, i));
}

/** The weeks of a month, Monday first, with null for days outside it. */
export function monthWeeks(month: IsoDate): (IsoDate | null)[][] {
  const first = startOfMonth(month);
  const length = countNights(first, addMonths(first, 1));
  const cells: (IsoDate | null)[] = [
    ...Array<null>(weekday(first)).fill(null),
    ...Array.from({ length }, (_, i) => addDays(first, i)),
  ];
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, week) => cells.slice(week * 7, week * 7 + 7));
}
