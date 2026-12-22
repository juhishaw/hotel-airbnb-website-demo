/** The rules for picking a check-in and check-out date. Pure functions, covered by tests. */
import type { Availability } from "./data/types";
import { countNights, nightsBetween, type IsoDate } from "./dates";

export type Selection = { checkIn?: IsoDate; checkOut?: IsoDate };

export type Limits = {
  /** First and last date a guest may choose */
  min: IsoDate;
  max: IsoDate;
  minNights: number;
  maxNights: number;
};

export type DayState = "available" | "unavailable" | "checkoutOnly" | "start" | "end" | "inside";

export type SelectionMessage =
  "start" | "complete" | "unavailable" | "blockedBetween" | "tooShort" | "tooLong" | "cleared";

const isRangeFree = (from: IsoDate, to: IsoDate, availability: Availability) =>
  nightsBetween(from, to).every((night) => !availability[night]);

export const isStayAvailable = ({ checkIn, checkOut }: Required<Selection>, availability: Availability) =>
  isRangeFree(checkIn, checkOut, availability);

export function getDayState(
  date: IsoDate,
  { checkIn, checkOut }: Selection,
  availability: Availability,
  { min, max }: Limits,
): DayState {
  if (date === checkIn) return "start";
  if (date === checkOut) return "end";
  if (checkIn && checkOut && date > checkIn && date < checkOut) return "inside";
  if (date < min || date > max) return "unavailable";
  if (!availability[date]) return "available";

  // You can leave on a day when someone else arrives, as long as your own nights are free.
  const choosingCheckOut = checkIn && !checkOut && date > checkIn;
  return choosingCheckOut && isRangeFree(checkIn, date, availability) ? "checkoutOnly" : "unavailable";
}

export function selectDate(
  date: IsoDate,
  selection: Selection,
  availability: Availability,
  limits: Limits,
): { selection: Selection; message: SelectionMessage } {
  const { checkIn, checkOut } = selection;
  if (date < limits.min || date > limits.max) return { selection, message: "unavailable" };

  const choosingCheckOut = checkIn && !checkOut;
  if (choosingCheckOut && date === checkIn) return { selection: {}, message: "cleared" };

  if (choosingCheckOut && date > checkIn && isRangeFree(checkIn, date, availability)) {
    const nights = countNights(checkIn, date);
    if (nights < limits.minNights) return { selection, message: "tooShort" };
    if (nights > limits.maxNights) return { selection, message: "tooLong" };
    return { selection: { checkIn, checkOut: date }, message: "complete" };
  }

  if (availability[date]) return { selection, message: "unavailable" };
  const skippedTakenNights = choosingCheckOut && date > checkIn;
  return { selection: { checkIn: date }, message: skippedTakenNights ? "blockedBetween" : "start" };
}
