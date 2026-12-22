"use client";

import { FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDate, formatPrice, interpolate, plural } from "@/i18n/format";
import type { Guest } from "@/lib/data";
import type { Quote } from "@/lib/pricing";
import type { Stay } from "../../../site.config";
import type { BookingText } from "./booking-flow";

export type PaymentProblem = "declined" | "datesTaken" | "unknown";

type PaymentStepProps = BookingText & {
  stay: Stay;
  guests: number;
  checkIn: string;
  checkOut: string;
  guest: Guest;
  quote: Quote;
  paying: boolean;
  problem: PaymentProblem | null;
  onPay: (options?: { shouldFail: boolean }) => void;
  onEditDates: () => void;
  onEditDetails: () => void;
};

export function PaymentStep(props: PaymentStepProps) {
  const { locale, t, common, stayNames, stay, guests, checkIn, checkOut, guest, quote, paying, problem } = props;
  const text = t.payment;

  const rows = [
    { label: text.stay, value: stayNames[stay.id] },
    {
      label: text.dates,
      value: `${formatDate(locale, checkIn)} – ${formatDate(locale, checkOut)}`,
      edit: props.onEditDates,
      editLabel: text.changeDates,
    },
    { label: text.guests, value: plural(locale, guests, common.guests) },
    {
      label: text.bookedBy,
      value: [guest.name, guest.email, guest.phone].join("\n"),
      edit: props.onEditDetails,
      editLabel: text.changeDetails,
    },
  ];

  return (
    <div className="max-w-xl">
      <dl className="border-t border-border">
        {rows.map(({ label, value, edit, editLabel }) => (
          <div
            key={label}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 border-b border-border py-3"
          >
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="col-start-1 font-semibold wrap-anywhere whitespace-pre-line">{value}</dd>
            {edit && (
              <dd className="col-start-2 row-span-2 row-start-1">
                <Button
                  variant="quiet"
                  aria-label={editLabel}
                  onClick={edit}
                  disabled={paying}
                  className="min-w-target"
                >
                  {text.change}
                </Button>
              </dd>
            )}
          </div>
        ))}
      </dl>

      <p className="mt-6 flex gap-3 rounded-card bg-accent-soft p-4">
        <FlaskConical aria-hidden className="mt-0.5 size-5 shrink-0" />
        {text.testMode}
      </p>

      <p role="alert" className="mt-4 font-semibold text-danger empty:hidden">
        {problem && text.errors[problem]}
      </p>
      <p role="status" className="sr-only">
        {paying && text.processing}
      </p>

      <div className="mt-6 grid gap-3">
        <Button aria-disabled={paying} onClick={() => props.onPay()} className="min-h-14 text-lg">
          {paying ? text.processing : interpolate(text.pay, { amount: formatPrice(locale, quote.total) })}
        </Button>
        <Button variant="quiet" aria-disabled={paying} onClick={() => props.onPay({ shouldFail: true })}>
          {text.simulateFailure}
        </Button>
      </div>
      <p className="mt-3 text-center text-sm text-muted">{text.secure}</p>
    </div>
  );
}
