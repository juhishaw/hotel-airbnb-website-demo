"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { Button, buttonClass, ButtonLink } from "@/components/ui/button";
import { localePath } from "@/i18n/config";
import { formatDate, formatPrice, formatTime, interpolate, plural } from "@/i18n/format";
import type { BookingRepository } from "@/lib/data";
import { useRepository } from "@/lib/data/use-repository";
import { whatsappLink } from "@/lib/whatsapp";
import { site } from "../../../site.config";
import type { BookingText } from "./booking-flow";

export function Confirmation({ locale, t, common, stayNames }: BookingText) {
  const text = t.confirmation;
  const id = useSearchParams().get("id") ?? "";
  const loadBooking = useCallback((repo: BookingRepository) => repo.getBooking(id), [id]);
  const booking = useRepository(loadBooking);

  const heading = useRef<HTMLHeadingElement>(null);
  const loaded = booking !== undefined;
  useEffect(() => {
    if (loaded) heading.current?.focus();
  }, [loaded]);

  if (!loaded)
    return (
      <p role="status" className="min-h-96">
        {common.loading}
      </p>
    );

  if (!booking || booking.status !== "confirmed") {
    return (
      <div className="max-w-2xl">
        <h1 ref={heading} tabIndex={-1} className="text-display">
          {text.notFoundTitle}
        </h1>
        <p className="mt-4 text-lg text-muted">{text.notFoundText}</p>
        <ButtonLink href={localePath(locale, "/book")} className="mt-8">
          {text.notFoundAction}
        </ButtonLink>
      </div>
    );
  }

  const stayName = stayNames[booking.stayId];
  const { checkInTime, checkOutTime } = site.booking;
  const rows = [
    [text.stay, stayName],
    [
      text.checkIn,
      `${formatDate(locale, booking.checkIn)}, ${interpolate(text.fromTime, { time: formatTime(locale, checkInTime) })}`,
    ],
    [
      text.checkOut,
      `${formatDate(locale, booking.checkOut)}, ${interpolate(text.byTime, { time: formatTime(locale, checkOutTime) })}`,
    ],
    [text.guests, plural(locale, booking.guests, common.guests)],
    [text.paid, formatPrice(locale, booking.total)],
  ];
  const message = interpolate(text.whatsappMessage, {
    stay: stayName,
    from: formatDate(locale, booking.checkIn),
    to: formatDate(locale, booking.checkOut),
    id: booking.id,
  });

  return (
    <div className="max-w-2xl">
      <h1 ref={heading} tabIndex={-1} className="text-display">
        {interpolate(text.title, { name: booking.guest.name.split(" ")[0] })}
      </h1>
      <p className="mt-4 text-lg break-words text-muted">{interpolate(text.text, { email: booking.guest.email })}</p>

      <div className="mt-10 rounded-card bg-surface p-6 shadow-card sm:p-8">
        <p className="text-muted">{text.bookingId}</p>
        <p className="font-display text-title tracking-wide text-accent">{booking.id}</p>
        <dl className="mt-6 border-t border-border">
          {rows.map(([label, value]) => (
            <div key={label} className="flex flex-wrap justify-between gap-x-6 border-b border-border py-3">
              <dt className="text-muted">{label}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="no-print mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className={buttonClass()}>
          {text.message}
          <span className="sr-only">({common.newTab})</span>
        </a>
        <Button variant="secondary" onClick={() => window.print()}>
          {text.print}
        </Button>
        <ButtonLink variant="quiet" href={localePath(locale, "/")} className="sm:px-3">
          {text.home}
        </ButtonLink>
      </div>
    </div>
  );
}
