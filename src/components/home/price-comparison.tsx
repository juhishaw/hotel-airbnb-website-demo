import { Container } from "@/components/ui/section";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatPercent, formatPrice, interpolate, plural } from "@/i18n/format";
import { calculateQuote } from "@/lib/pricing";
import { stays } from "../../../site.config";

const EXAMPLE_STAY = stays[1];
const EXAMPLE_NIGHTS = 2;

/** The sales argument for booking direct, using the same price calculation as checkout. */
export function PriceComparison({ locale, t }: { locale: Locale; t: Dictionary }) {
  const { compare } = t.ui.home;
  const quote = calculateQuote(EXAMPLE_STAY, EXAMPLE_STAY.nightlyRate, EXAMPLE_NIGHTS);
  const price = (amount: number) => formatPrice(locale, amount);
  const context = {
    nights: plural(locale, EXAMPLE_NIGHTS, t.ui.common.nights),
    stay: t.content.stays[EXAMPLE_STAY.id].name,
  };

  const rows = [
    {
      label: compare.room,
      direct: price(quote.roomTotal + quote.cleaningFee),
      airbnb: price(quote.roomTotal + quote.cleaningFee),
    },
    { label: compare.serviceFee, direct: compare.none, airbnb: price(quote.airbnbFee) },
    { label: compare.tax, direct: price(quote.tax), airbnb: price(quote.tax) },
  ];
  const cell = "py-3 text-right tabular-nums";

  return (
    <section aria-labelledby="compare-title" className="bg-surface-alt py-section">
      <Container className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-20">
        <div className="reveal">
          <h2 id="compare-title" className="text-title">
            {compare.title}
          </h2>
          <p className="mt-4 text-lg text-muted">{interpolate(compare.text, context)}</p>
        </div>
        <div className="rounded-card bg-surface p-5 shadow-card sm:p-8">
          <table className="w-full max-sm:text-sm">
            <caption className="sr-only">{interpolate(compare.caption, context)}</caption>
            <thead>
              <tr className="align-bottom">
                <th scope="col" className="pb-3 text-left font-normal text-muted">
                  {compare.item}
                </th>
                <th scope="col" className="pb-3 pl-3 text-right font-semibold">
                  {compare.direct}
                </th>
                <th scope="col" className="pb-3 pl-3 text-right font-normal text-muted">
                  {compare.airbnb}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ label, direct, airbnb }) => (
                <tr key={label} className="border-t border-border">
                  <th scope="row" className="py-3 text-left font-normal">
                    {label}
                  </th>
                  <td className={cell}>{direct}</td>
                  <td className={`${cell} text-muted`}>{airbnb}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-text font-semibold">
                <th scope="row" className="pt-4 text-left">
                  {compare.total}
                </th>
                <td className="pt-4 text-right tabular-nums">{price(quote.total)}</td>
                <td className="pt-4 text-right text-muted tabular-nums">{price(quote.total + quote.airbnbFee)}</td>
              </tr>
            </tfoot>
          </table>
          <p className="mt-6 text-heading font-display text-success">
            {interpolate(compare.save, { amount: price(quote.airbnbFee) })}
          </p>
          <p className="mt-1 text-sm text-muted">
            {interpolate(t.ui.booking.summary.savingsNote, {
              rate: formatPercent(locale, quote.airbnbFee / (quote.roomTotal + quote.cleaningFee)),
            })}
          </p>
        </div>
      </Container>
    </section>
  );
}
