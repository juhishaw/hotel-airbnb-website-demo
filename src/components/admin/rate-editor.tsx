"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { controlClass, Field } from "@/components/ui/field";
import { formatPrice, interpolate } from "@/i18n/format";
import { repository } from "@/lib/data";
import { useRates } from "@/lib/data/use-repository";
import { stays, type StayId } from "../../../site.config";
import type { AdminText } from "./admin-dashboard";

const MIN_RATE = 500;
const MAX_RATE = 500000;

export function RateEditor(text: AdminText) {
  const { t } = text;
  const rates = useRates();
  const [status, setStatus] = useState("");
  return (
    <section aria-labelledby="rates-title">
      <h2 id="rates-title" className="text-heading">
        {t.rates.title}
      </h2>
      <p className="mt-1 text-muted">{t.rates.text}</p>
      <div className="mt-5 grid gap-6">
        {stays.map(({ id }) => (
          <RateForm key={id} {...text} stayId={id} rate={rates[id]} onStatus={setStatus} />
        ))}
      </div>
      <p role="status" className="mt-4 min-h-7 font-semibold">
        {status}
      </p>
    </section>
  );
}

type RateFormProps = AdminText & { stayId: StayId; rate: number; onStatus: (status: string) => void };

function RateForm({ locale, t, stayNames, stayId, rate, onStatus }: RateFormProps) {
  // Empty until the owner types, so the field keeps showing the saved price if it changes elsewhere.
  const [draft, setDraft] = useState<string | null>(null);
  const value = draft ?? String(rate);
  const [error, setError] = useState<string>();
  const name = stayNames[stayId];

  async function save(event: FormEvent) {
    event.preventDefault();
    const next = Number(value);
    if (!Number.isInteger(next) || next < MIN_RATE || next > MAX_RATE) {
      onStatus("");
      setError(interpolate(t.rates.error, { min: formatPrice(locale, MIN_RATE), max: formatPrice(locale, MAX_RATE) }));
      document.getElementById(`rate-${stayId}`)?.focus();
      return;
    }
    setError(undefined);
    await repository.setRate(stayId, next);
    setDraft(null);
    onStatus(interpolate(t.rates.saved, { name, amount: formatPrice(locale, next) }));
  }

  return (
    <form noValidate onSubmit={save}>
      <Field id={`rate-${stayId}`} label={interpolate(t.rates.field, { name })} error={error}>
        {(control) => (
          <div className="flex gap-3">
            <input
              {...control}
              inputMode="numeric"
              value={value}
              onChange={(event) => setDraft(event.target.value.trim())}
              className={controlClass}
            />
            <Button type="submit" variant="secondary" aria-label={interpolate(t.rates.saveFor, { name })}>
              {t.rates.save}
            </Button>
          </div>
        )}
      </Field>
    </form>
  );
}
