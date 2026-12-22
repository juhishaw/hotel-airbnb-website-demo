"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { controlClass, Field } from "@/components/ui/field";
import { plural } from "@/i18n/format";
import type { Guest } from "@/lib/data";
import { findInvalidFields, type GuestField } from "@/lib/validation";
import type { BookingText } from "./booking-flow";

type DetailsStepProps = BookingText & {
  guest: Guest;
  onGuestChange: (guest: Guest) => void;
  onBack: () => void;
  onContinue: () => void;
};

export function DetailsStep({ locale, t, guest, onGuestChange, onBack, onContinue }: DetailsStepProps) {
  const text = t.details;
  const [submitted, setSubmitted] = useState(false);
  const [alert, setAlert] = useState("");

  // Errors appear after the first attempt, then clear as each field is corrected.
  const invalid = submitted ? findInvalidFields(guest) : [];
  const errorFor = (field: GuestField) => (invalid.includes(field) ? text.errors[field] : undefined);
  const set = (field: keyof Guest) => (event: { target: { value: string } }) =>
    onGuestChange({ ...guest, [field]: event.target.value });

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const problems = findInvalidFields(guest);
    setSubmitted(true);
    if (problems.length === 0) return onContinue();
    setAlert(plural(locale, problems.length, text.errorSummary));
    document.getElementById(problems[0])?.focus();
  }

  return (
    <form noValidate onSubmit={onSubmit} className="grid max-w-xl gap-6">
      <p className="text-muted">{text.text}</p>
      <p role="alert" className="font-semibold text-danger empty:hidden">
        {invalid.length > 0 && alert}
      </p>

      <Field id="name" label={text.name} error={errorFor("name")}>
        {(control) => (
          <input
            {...control}
            type="text"
            autoComplete="name"
            required
            value={guest.name}
            onChange={set("name")}
            className={controlClass}
          />
        )}
      </Field>
      <Field id="email" label={text.email} hint={text.emailHint} error={errorFor("email")}>
        {(control) => (
          <input
            {...control}
            type="email"
            autoComplete="email"
            required
            value={guest.email}
            onChange={set("email")}
            className={controlClass}
          />
        )}
      </Field>
      <Field id="phone" label={text.phone} hint={text.phoneHint} error={errorFor("phone")}>
        {(control) => (
          <input
            {...control}
            type="tel"
            autoComplete="tel"
            required
            value={guest.phone}
            onChange={set("phone")}
            className={controlClass}
          />
        )}
      </Field>
      <Field
        id="requests"
        label={
          <>
            {text.requests} <span className="font-normal text-muted">({text.optional})</span>
          </>
        }
        hint={text.requestsHint}
      >
        {(control) => (
          <textarea
            {...control}
            rows={3}
            value={guest.requests ?? ""}
            onChange={set("requests")}
            className={controlClass}
          />
        )}
      </Field>

      <div className="flex flex-col gap-3 sm:flex-row-reverse sm:justify-end sm:gap-6">
        <Button type="submit">{text.continue}</Button>
        <Button variant="quiet" onClick={onBack}>
          {text.back}
        </Button>
      </div>
    </form>
  );
}
