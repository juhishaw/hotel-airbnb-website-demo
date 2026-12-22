import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { stays, type StayId } from "../../../site.config";
import type { BookingText } from "./booking-flow";

/** The part of the dictionary the booking screens need, to keep the page small. */
export function getBookingText(locale: Locale, t: Dictionary): BookingText {
  return {
    locale,
    t: t.ui.booking,
    common: t.ui.common,
    stayNames: Object.fromEntries(stays.map(({ id }) => [id, t.content.stays[id].name])) as Record<StayId, string>,
  };
}
