import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatPercent, formatPrice, interpolate, plural } from "@/i18n/format";
import type { Quote } from "@/lib/pricing";
import { site } from "../../../site.config";

type PriceSummaryProps = {
  locale: Locale;
  t: Dictionary["ui"]["booking"]["summary"];
  nightsText: Dictionary["ui"]["common"]["nights"];
  stayName: string;
  quote: Quote | null;
};

export function PriceSummary({ locale, t, nightsText, stayName, quote }: PriceSummaryProps) {
  const price = (amount: number) => formatPrice(locale, amount);

  return (
    <section aria-labelledby="summary-title" className="rounded-card bg-surface p-6 shadow-card sm:p-7">
      <h2 id="summary-title" className="text-heading">
        {t.title}
      </h2>
      <p className="mt-1 text-muted">{stayName}</p>
      {quote ? (
        <>
          <dl className="mt-5 space-y-3">
            <Row
              label={interpolate(t.nightsTimesRate, {
                rate: price(quote.nightlyRate),
                nights: plural(locale, quote.nights, nightsText),
              })}
              value={price(quote.roomTotal)}
            />
            <Row label={t.cleaningFee} value={price(quote.cleaningFee)} />
            <Row label={interpolate(t.tax, { rate: formatPercent(locale, quote.taxRate) })} value={price(quote.tax)} />
            <div className="flex justify-between gap-4 border-t border-border pt-4 text-xl font-semibold">
              <dt>{t.total}</dt>
              <dd className="tabular-nums">{price(quote.total)}</dd>
            </div>
          </dl>
          <p className="mt-1 text-sm text-muted">{t.noHidden}</p>
          <p className="mt-5 border-t border-border pt-5 text-lg font-semibold text-success">
            {interpolate(t.savings, { amount: price(quote.airbnbFee) })}
          </p>
          <p className="mt-0.5 text-sm text-muted">
            {interpolate(t.savingsNote, { rate: formatPercent(locale, site.booking.airbnbGuestFeeRate) })}
          </p>
        </>
      ) : (
        <p className="mt-5 border-t border-border pt-5 text-muted">{t.empty}</p>
      )}
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt>{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  );
}
