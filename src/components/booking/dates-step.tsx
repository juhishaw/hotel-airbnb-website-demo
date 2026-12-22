"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/field";
import { formatDate, formatNumber, formatPrice, interpolate, plural } from "@/i18n/format";
import type { Availability } from "@/lib/data";
import { addMonths, countNights, today, type IsoDate } from "@/lib/dates";
import type { Quote } from "@/lib/pricing";
import { getDayState, selectDate, type DayState, type Limits, type Selection } from "@/lib/stay-selection";
import { site, stays, type Stay, type StayId } from "../../../site.config";
import type { BookingText } from "./booking-flow";
import { Calendar, CalendarLegend, type CalendarDay, type DayLook } from "./calendar";
import { getLatestSelection } from "./use-booking-params";

type DatesStepProps = BookingText & {
  stay: Stay;
  guests: number;
  selection: Selection;
  availability: Availability;
  quote: Quote | null;
  notice?: string;
  onStayChange: (stay: StayId) => void;
  onGuestsChange: (guests: number) => void;
  onSelectionChange: (selection: Selection) => void;
  onContinue: () => void;
};

const looks: Record<DayState, DayLook> = {
  available: "open",
  checkoutOnly: "open",
  unavailable: "off",
  start: "edge",
  end: "edge",
  inside: "inside",
};

export function DatesStep(props: DatesStepProps) {
  const { locale, t, common, stayNames, stay, guests, selection, availability, quote, notice } = props;
  const text = t.dates;
  const [status, setStatus] = useState("");
  const [showReminder, setShowReminder] = useState(false);

  const start = today();
  const limits: Limits = {
    min: start,
    max: addMonths(start, site.booking.horizonMonths),
    minNights: site.booking.minNights,
    maxNights: site.booking.maxNights,
  };

  const dayStatus: Record<DayState, string> = {
    available: t.calendar.available,
    unavailable: t.calendar.unavailable,
    checkoutOnly: t.calendar.checkoutOnly,
    start: t.calendar.selectedStart,
    end: t.calendar.selectedEnd,
    inside: t.calendar.inStay,
  };

  function getDay(date: IsoDate): CalendarDay {
    const state = getDayState(date, selection, availability, limits);
    return {
      look: looks[state],
      status: dayStatus[state],
      selected: state === "start" || state === "end" || state === "inside",
      disabled: state === "unavailable",
    };
  }

  function onSelect(date: IsoDate) {
    const { selection: next, message } = selectDate(date, getLatestSelection(), availability, limits);
    const { checkIn, checkOut } = next;
    const nightLimit = message === "tooShort" ? limits.minNights : limits.maxNights;
    const nights = checkIn && checkOut ? countNights(checkIn, checkOut) : nightLimit;

    setStatus(
      interpolate(t.calendar.messages[message], {
        date: formatDate(locale, date),
        nights: plural(locale, nights, common.nights),
        from: checkIn ? formatDate(locale, checkIn, "short") : "",
        to: checkOut ? formatDate(locale, checkOut, "short") : "",
      }),
    );
    setShowReminder(false);
    props.onSelectionChange(next);
  }

  function changeStay(id: StayId) {
    setStatus("");
    props.onStayChange(id);
  }

  function clear() {
    setStatus(t.calendar.messages.cleared);
    props.onSelectionChange({});
  }

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-[1fr_auto]">
        <div>
          <label htmlFor="stay" className="mb-1.5 block font-semibold">
            {text.stay}
          </label>
          <Select id="stay" value={stay.id} onChange={(event) => changeStay(event.target.value as StayId)}>
            {stays.map(({ id }) => (
              <option key={id} value={id}>
                {stayNames[id]}
              </option>
            ))}
          </Select>
        </div>
        <GuestCounter {...props} guests={guests} max={stay.maxGuests} />
      </div>
      <p className="mt-2 text-sm text-muted">
        {interpolate(text.maxGuests, { count: formatNumber(locale, stay.maxGuests) })}
      </p>

      <dl className="mt-8 grid grid-cols-2 rounded-card border border-border">
        {(
          [
            ["checkIn", text.checkIn],
            ["checkOut", text.checkOut],
          ] as const
        ).map(([key, label]) => (
          <div key={key} className="p-4 first:border-r first:border-border">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="font-semibold">{selection[key] ? formatDate(locale, selection[key]) : text.choose}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 max-[24rem]:-mx-gutter">
        <Calendar
          key={stay.id}
          locale={locale}
          labels={t.calendar}
          min={limits.min}
          max={limits.max}
          initialDate={selection.checkIn}
          getDay={getDay}
          onSelect={onSelect}
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-6">
        <CalendarLegend
          items={[
            { look: "edge", label: t.calendar.legendSelected },
            { look: "off", label: t.calendar.legendUnavailable },
          ]}
        />
        {selection.checkIn && (
          <Button variant="quiet" onClick={clear}>
            {text.clear}
          </Button>
        )}
      </div>

      <p role="status" className="mt-4 min-h-7 font-semibold">
        {status || notice}
      </p>
      <p role="alert" className="font-semibold text-danger">
        {showReminder && text.selectFirst}
      </p>

      {quote && (
        <p className="mt-2 flex justify-between gap-4 text-lg font-semibold lg:hidden">
          <span>{t.summary.total}</span>
          <span>{formatPrice(locale, quote.total)}</span>
        </p>
      )}
      <Button className="mt-4 w-full sm:w-auto" onClick={() => (quote ? props.onContinue() : setShowReminder(true))}>
        {text.continue}
      </Button>
    </div>
  );
}

type GuestCounterProps = BookingText & {
  guests: number;
  max: number;
  onGuestsChange: (guests: number) => void;
};

function GuestCounter({ locale, t, common, guests, max, onGuestsChange }: GuestCounterProps) {
  const buttonClass =
    "grid size-target place-items-center rounded-full border border-border-strong aria-disabled:cursor-not-allowed aria-disabled:border-border aria-disabled:text-muted";
  const change = (next: number) => next >= 1 && next <= max && onGuestsChange(next);

  return (
    <div role="group" aria-labelledby="guests-label">
      <p id="guests-label" className="mb-1.5 font-semibold">
        {t.dates.guests}
      </p>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={t.dates.decrease}
          aria-disabled={guests <= 1}
          onClick={() => change(guests - 1)}
          className={buttonClass}
        >
          <Minus aria-hidden className="size-4" />
        </button>
        <span role="status" className="min-w-24 text-center">
          {plural(locale, guests, common.guests)}
        </span>
        <button
          type="button"
          aria-label={t.dates.increase}
          aria-disabled={guests >= max}
          onClick={() => change(guests + 1)}
          className={buttonClass}
        >
          <Plus aria-hidden className="size-4" />
        </button>
      </div>
    </div>
  );
}
