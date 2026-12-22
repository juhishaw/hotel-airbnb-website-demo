"use client";

import { Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatNumber, interpolate } from "@/i18n/format";
import { cn } from "@/lib/cn";
import { DatesTakenError, type BookingRepository } from "@/lib/data";
import { useRates, useRepository } from "@/lib/data/use-repository";
import { countNights } from "@/lib/dates";
import { bookAndPay, createDemoProvider, PaymentDeclinedError } from "@/lib/payment";
import { calculateQuote } from "@/lib/pricing";
import { isStayAvailable } from "@/lib/stay-selection";
import { findInvalidFields, normalizePhone } from "@/lib/validation";
import type { StayId } from "../../../site.config";
import { DatesStep } from "./dates-step";
import { DetailsStep } from "./details-step";
import { PaymentStep, type PaymentProblem } from "./payment-step";
import { PriceSummary } from "./price-summary";
import { steps, useBookingParams, type Step } from "./use-booking-params";
import { useGuestDraft } from "./use-guest-draft";

export type BookingText = {
  locale: Locale;
  t: Dictionary["ui"]["booking"];
  common: Dictionary["ui"]["common"];
  stayNames: Record<StayId, string>;
};

/** Holds the state for the three booking steps. Each step only displays and reports back. */
export function BookingFlow(text: BookingText) {
  const { locale, t, common, stayNames } = text;
  const router = useRouter();
  const { stay, guests, step: requestedStep, selection: requested, update } = useBookingParams();
  const [guest, setGuest, clearGuest] = useGuestDraft();
  const [paying, setPaying] = useState(false);
  const [problem, setProblem] = useState<PaymentProblem | null>(null);

  const nightlyRate = useRates()[stay.id];
  const loadAvailability = useCallback(
    async (repo: BookingRepository) => ({ stayId: stay.id, nights: await repo.getAvailability(stay.id) }),
    [stay.id],
  );
  const loaded = useRepository(loadAvailability);
  // Just after switching stays, the loaded nights still belong to the previous one.
  const availability = loaded?.stayId === stay.id ? loaded.nights : undefined;

  // A saved or shared link may name dates that have since been taken. While paying, the nights are
  // held by this very booking, so they no longer look free.
  const { checkIn, checkOut } = requested;
  const datesTaken =
    !paying && checkIn && availability
      ? checkOut
        ? !isStayAvailable({ checkIn, checkOut }, availability)
        : Boolean(availability[checkIn])
      : false;
  const selection = datesTaken ? {} : requested;

  const quote =
    selection.checkIn && selection.checkOut
      ? calculateQuote(stay, nightlyRate, countNights(selection.checkIn, selection.checkOut))
      : null;

  // Never show a step whose earlier steps aren't finished, whatever the URL says.
  const detailsReady = findInvalidFields(guest).length === 0;
  const step: Step = !quote ? "dates" : requestedStep === "payment" && !detailsReady ? "details" : requestedStep;

  // Move focus to the new step's heading, so screen reader and keyboard users start in the right place.
  const heading = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef(step);
  useEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  }, [step]);

  async function pay({ shouldFail } = { shouldFail: false }) {
    if (paying || !quote || !selection.checkIn || !selection.checkOut) return;
    setPaying(true);
    setProblem(null);
    try {
      const booking = await bookAndPay(
        {
          stayId: stay.id,
          checkIn: selection.checkIn,
          checkOut: selection.checkOut,
          guests,
          guest: { ...guest, name: guest.name.trim(), email: guest.email.trim(), phone: normalizePhone(guest.phone)! },
          total: quote.total,
        },
        createDemoProvider({ shouldFail }),
      );
      router.push(`${localePath(locale, "/book/confirmation")}?id=${booking.id}`);
      clearGuest();
    } catch (error) {
      setProblem(
        error instanceof PaymentDeclinedError
          ? "declined"
          : error instanceof DatesTakenError
            ? "datesTaken"
            : "unknown",
      );
      setPaying(false);
    }
  }

  const goTo = (next: Step) => {
    setProblem(null);
    update({ step: next });
  };
  const position = steps.indexOf(step) + 1;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-16">
      <div className="min-w-0">
        <Progress {...text} current={step} />
        <h2 ref={heading} tabIndex={-1} className="mt-8 mb-6 scroll-mt-28 text-title">
          <span className="sr-only">
            {interpolate(t.steps.position, {
              current: formatNumber(locale, position),
              total: formatNumber(locale, steps.length),
            })}
            :{" "}
          </span>
          {t[step].title}
        </h2>

        {step === "dates" && (
          <DatesStep
            {...text}
            stay={stay}
            guests={guests}
            selection={selection}
            availability={availability ?? {}}
            quote={quote}
            notice={datesTaken ? t.payment.errors.datesTaken : undefined}
            onStayChange={(id) => update({ stay: id, selection: {} })}
            onGuestsChange={(count) => update({ guests: count })}
            onSelectionChange={(next) => update({ selection: next })}
            onContinue={() => goTo("details")}
          />
        )}
        {step === "details" && (
          <DetailsStep
            {...text}
            guest={guest}
            onGuestChange={setGuest}
            onBack={() => goTo("dates")}
            onContinue={() => goTo("payment")}
          />
        )}
        {step === "payment" && quote && selection.checkIn && selection.checkOut && (
          <PaymentStep
            {...text}
            stay={stay}
            guests={guests}
            checkIn={selection.checkIn}
            checkOut={selection.checkOut}
            guest={guest}
            quote={quote}
            paying={paying}
            problem={problem}
            onPay={pay}
            onEditDates={() => goTo("dates")}
            onEditDetails={() => goTo("details")}
          />
        )}
      </div>

      <div className="lg:sticky lg:top-28">
        <PriceSummary
          locale={locale}
          t={t.summary}
          nightsText={common.nights}
          stayName={stayNames[stay.id]}
          quote={quote}
        />
      </div>
    </div>
  );
}

function Progress({ t, current }: BookingText & { current: Step }) {
  const currentIndex = steps.indexOf(current);
  return (
    <nav aria-label={t.steps.label}>
      <ol className="flex gap-2 sm:gap-4">
        {steps.map((step, index) => {
          const done = index < currentIndex;
          return (
            <li
              key={step}
              aria-current={step === current ? "step" : undefined}
              className={cn(
                "flex flex-1 items-center gap-1.5 border-t-3 pt-2 text-sm",
                index <= currentIndex ? "border-accent font-semibold" : "border-border text-muted",
              )}
            >
              {t.steps[step]}
              {done && <Check aria-hidden className="size-4 text-accent" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
