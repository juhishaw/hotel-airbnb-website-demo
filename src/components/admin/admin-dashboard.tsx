"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatNumber, formatPrice } from "@/i18n/format";
import { repository, type Booking, type BookingRepository } from "@/lib/data";
import { useRepository } from "@/lib/data/use-repository";
import { addDays, nightsBetween, today } from "@/lib/dates";
import type { StayId } from "../../../site.config";
import { AvailabilityEditor } from "./availability-editor";
import { BookingsTable } from "./bookings-table";
import { RateEditor } from "./rate-editor";

export type AdminText = {
  locale: Locale;
  t: Dictionary["ui"]["admin"];
  common: Dictionary["ui"]["common"];
  calendar: Dictionary["ui"]["booking"]["calendar"];
  stayNames: Record<StayId, string>;
};

const bookingsQuery = (repo: BookingRepository) => repo.listBookings();

function summarize(bookings: Booking[]) {
  const start = today();
  const end = addDays(start, 30);
  const upcoming = bookings.filter((b) => b.status === "confirmed" && b.checkOut > start);
  return {
    count: upcoming.length,
    nights: upcoming.flatMap((b) => nightsBetween(b.checkIn, b.checkOut)).filter((n) => n >= start && n < end).length,
    revenue: upcoming.reduce((sum, b) => sum + b.total, 0),
  };
}

export function AdminDashboard(text: AdminText) {
  const { locale, t, common } = text;
  const bookings = useRepository(bookingsQuery);
  const [status, setStatus] = useState("");

  if (!bookings)
    return (
      <p role="status" className="mt-10 min-h-96">
        {common.loading}
      </p>
    );

  const { count, nights, revenue } = summarize(bookings);
  const stats = [
    { label: t.stats.upcoming, value: formatNumber(locale, count) },
    { label: t.stats.nights, value: formatNumber(locale, nights) },
    { label: t.stats.revenue, value: formatPrice(locale, revenue) },
  ];

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-card bg-surface-alt px-5 py-3">
        <p>{t.demoNote}</p>
        <Button variant="quiet" onClick={() => repository.reset().then(() => setStatus(t.resetDone))}>
          {t.reset}
        </Button>
        <p role="status" className="w-full font-semibold empty:hidden">
          {status}
        </p>
      </div>

      <section aria-labelledby="stats-title" className="mt-10">
        <h2 id="stats-title" className="sr-only">
          {t.stats.title}
        </h2>
        <dl className="grid grid-cols-2 gap-6 sm:grid-cols-3">
          {stats.map(({ label, value }) => (
            <div
              key={label}
              className="flex flex-col-reverse justify-end border-t-2 border-accent pt-3 max-sm:last:col-span-2"
            >
              <dt className="text-muted">{label}</dt>
              <dd className="font-body text-3xl font-semibold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <BookingsTable {...text} bookings={bookings} />

      <div className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-16 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <AvailabilityEditor {...text} />
        <RateEditor {...text} />
      </div>
    </>
  );
}
