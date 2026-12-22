"use client";

import { useCallback, useState } from "react";
import { Calendar, CalendarLegend, type CalendarDay } from "@/components/booking/calendar";
import { Select } from "@/components/ui/field";
import { formatDate, interpolate } from "@/i18n/format";
import { repository, type Availability, type BookingRepository } from "@/lib/data";
import { useRepository } from "@/lib/data/use-repository";
import { addMonths, today, type IsoDate } from "@/lib/dates";
import { site, stays, type StayId } from "../../../site.config";
import type { AdminText } from "./admin-dashboard";

const noNights: Availability = {};

export function AvailabilityEditor({ locale, t, calendar, stayNames }: AdminText) {
  const text = t.availability;
  const [stayId, setStayId] = useState<StayId>(stays[0].id);
  const [status, setStatus] = useState("");
  const load = useCallback((repo: BookingRepository) => repo.getAvailability(stayId), [stayId]);
  const availability = useRepository(load) ?? noNights;
  const start = today();

  function getDay(date: IsoDate): CalendarDay {
    if (date < start) return { look: "off", status: calendar.unavailable, disabled: true };
    const night = availability[date];
    if (night === "booked") return { look: "edge", status: text.booked, disabled: true };
    if (night === "blocked") return { look: "marked", status: text.blocked, selected: true };
    return { look: "open", status: text.open };
  }

  async function toggle(date: IsoDate) {
    if (date < start) return;
    const day = formatDate(locale, date);
    const night = availability[date];
    if (night === "booked") return setStatus(interpolate(text.cannotChange, { date: day }));
    await repository.setBlocked(stayId, date, !night);
    setStatus(interpolate(night ? text.nowOpen : text.nowBlocked, { date: day }));
  }

  return (
    <section aria-labelledby="availability-title">
      <h2 id="availability-title" className="text-heading">
        {text.title}
      </h2>
      <p className="mt-1 text-muted">{text.text}</p>
      <div className="mt-5 max-w-sm">
        <label htmlFor="admin-stay" className="mb-1.5 block font-semibold">
          {text.stay}
        </label>
        <Select id="admin-stay" value={stayId} onChange={(event) => setStayId(event.target.value as StayId)}>
          {stays.map(({ id }) => (
            <option key={id} value={id}>
              {stayNames[id]}
            </option>
          ))}
        </Select>
      </div>
      <div className="mt-6 max-[24rem]:-mx-gutter">
        <Calendar
          locale={locale}
          labels={calendar}
          min={start}
          max={addMonths(start, site.booking.horizonMonths)}
          getDay={getDay}
          onSelect={toggle}
        />
      </div>
      <CalendarLegend
        items={[
          { look: "edge", label: text.legendBooked },
          { look: "marked", label: text.legendBlocked },
        ]}
      />
      <p role="status" className="mt-4 min-h-7 font-semibold">
        {status}
      </p>
    </section>
  );
}
