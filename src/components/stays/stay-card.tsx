import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatNumber, interpolate, plural } from "@/i18n/format";
import { cn } from "@/lib/cn";
import type { Stay } from "../../../site.config";
import { LivePrice } from "./live-price";

type StayCardProps = { stay: Stay; locale: Locale; t: Dictionary; featured?: boolean };

/** The whole card is clickable, but there is only one link for keyboards and screen readers. */
export function StayCard({ stay, locale, t, featured }: StayCardProps) {
  const { name, summary } = t.content.stays[stay.id];
  const { common, home } = t.ui;

  return (
    <article
      className={cn(
        "group relative grid gap-5 rounded-image has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-(--focus)",
        featured && "md:grid-cols-[3fr_2fr] md:items-end md:gap-10",
      )}
    >
      <Photo
        photo={stay.photos[0]}
        alt={t.content.photos[stay.photos[0]]}
        sizes={featured ? "(min-width: 768px) 60vw, 90vw" : "(min-width: 768px) 45vw, 90vw"}
        className={featured ? "aspect-16/10" : "aspect-4/3"}
      />
      <div>
        <h3 className="text-heading">{name}</h3>
        <p className="mt-2 text-muted">{summary}</p>
        <p className="mt-3 text-sm text-muted">
          {plural(locale, stay.bedrooms, common.bedrooms)},{" "}
          {interpolate(common.upToGuests, { count: formatNumber(locale, stay.maxGuests) }).toLowerCase()}
        </p>
        <p className="mt-4">
          <strong className="text-xl font-semibold">
            <LivePrice stayId={stay.id} locale={locale} />
          </strong>{" "}
          <span className="text-muted">{common.perNight}</span>
        </p>
        <Link
          href={localePath(locale, `/stays/${stay.id}`)}
          className="mt-2 inline-flex min-h-target items-center gap-2 font-semibold text-accent underline-offset-4 outline-none group-hover:underline after:absolute after:inset-0 focus-visible:shadow-none focus-visible:outline-none"
        >
          {interpolate(home.viewStay, { name })}
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
