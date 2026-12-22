import { formatDate, formatNumber, formatPrice, plural } from "@/i18n/format";
import { cn } from "@/lib/cn";
import type { Booking } from "@/lib/data";
import { today } from "@/lib/dates";
import type { AdminText } from "./admin-dashboard";

type BookingsProps = AdminText & { bookings: Booking[] };

/** A table on wide screens, cards on phones. */
export function BookingsTable(props: BookingsProps) {
  const { locale, t, stayNames, bookings } = props;
  const text = t.bookings;
  const statusOf = (booking: Booking) =>
    booking.status === "pending" ? text.pending : booking.checkOut <= today() ? text.completed : text.confirmed;

  return (
    <section aria-labelledby="bookings-title" className="mt-14">
      <h2 id="bookings-title" className="text-heading">
        {text.title}
      </h2>
      {bookings.length === 0 ? (
        <p className="mt-4 text-muted">{text.empty}</p>
      ) : (
        <>
          <BookingCards {...props} statusOf={statusOf} />
          {/* Focusable, so keyboard users can scroll the table sideways if it doesn't fit. */}
          <div
            tabIndex={0}
            role="group"
            aria-labelledby="bookings-title"
            className="mt-4 overflow-x-auto rounded-card bg-surface shadow-card max-md:hidden"
          >
            <table className="w-full min-w-[54rem] text-left">
              <thead>
                <tr className="text-sm text-muted">
                  {[text.guest, text.stay, text.dates].map((label) => (
                    <th key={label} scope="col" className="px-4 py-3 font-normal">
                      {label}
                    </th>
                  ))}
                  {[text.guests, text.total].map((label) => (
                    <th key={label} scope="col" className="px-4 py-3 text-right font-normal">
                      {label}
                    </th>
                  ))}
                  {[text.status, text.id].map((label) => (
                    <th key={label} scope="col" className="px-4 py-3 font-normal">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => {
                  const status = statusOf(booking);
                  return (
                    <tr key={booking.id} className="border-t border-border">
                      <th scope="row" className="px-4 py-3 font-semibold">
                        {booking.guest.name}
                      </th>
                      <td className="px-4 py-3">{stayNames[booking.stayId]}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {formatDate(locale, booking.checkIn, "short")} – {formatDate(locale, booking.checkOut, "short")}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums">{formatNumber(locale, booking.guests)}</td>
                      <td className="px-4 py-3 text-right tabular-nums">{formatPrice(locale, booking.total)}</td>
                      <td
                        className={cn(
                          "px-4 py-3",
                          status === text.confirmed ? "font-semibold text-success" : "text-muted",
                        )}
                      >
                        {status}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-muted">{booking.id}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}

function BookingCards({
  locale,
  common,
  stayNames,
  bookings,
  statusOf,
}: BookingsProps & { statusOf: (b: Booking) => string }) {
  return (
    <ul className="mt-4 grid gap-3 md:hidden">
      {bookings.map((booking) => (
        <li key={booking.id} className="rounded-card bg-surface p-4 shadow-card">
          <p className="flex justify-between gap-4 font-semibold">
            <span>{booking.guest.name}</span>
            <span className="tabular-nums">{formatPrice(locale, booking.total)}</span>
          </p>
          <p className="mt-1">
            {stayNames[booking.stayId]}, {plural(locale, booking.guests, common.guests)}
          </p>
          <p>
            {formatDate(locale, booking.checkIn, "short")} – {formatDate(locale, booking.checkOut, "short")}
          </p>
          <p className="mt-1 flex justify-between gap-4 text-sm text-muted">
            <span>{statusOf(booking)}</span>
            <span>{booking.id}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
