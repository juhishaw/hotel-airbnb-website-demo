import { ArrowLeft, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LivePrice } from "@/components/stays/live-price";
import { StayCard } from "@/components/stays/stay-card";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { Container } from "@/components/ui/section";
import { localePath } from "@/i18n/config";
import { getPageI18n } from "@/i18n/dictionaries";
import { formatNumber, formatPrice, formatTime, interpolate, plural } from "@/i18n/format";
import { pageMetadata } from "@/lib/seo";
import { getStay, photos, site, stays } from "../../../../../site.config";

type Props = PageProps<"/[locale]/stays/[stay]">;

export const dynamicParams = false;
export const generateStaticParams = () => stays.map(({ id }) => ({ stay: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, t } = await getPageI18n(params);
  const stay = getStay((await params).stay);
  if (!stay) return {};
  const { name, summary } = t.content.stays[stay.id];
  return pageMetadata({
    locale,
    path: `/stays/${stay.id}`,
    title: name,
    description: summary,
    brand: t.content.brand.name,
    photo: photos[stay.photos[0]],
  });
}

export default async function StayPage({ params }: Props) {
  const { locale, t } = await getPageI18n(params);
  const stay = getStay((await params).stay);
  if (!stay) notFound();

  const { name, summary, description, features } = t.content.stays[stay.id];
  const { common, stay: ui } = t.ui;
  const [mainPhoto, ...morePhotos] = stay.photos;
  const bookHref = `${localePath(locale, "/book")}?stay=${stay.id}`;

  const facts = [
    interpolate(common.upToGuests, { count: formatNumber(locale, stay.maxGuests) }),
    plural(locale, stay.bedrooms, common.bedrooms),
    plural(locale, stay.bathrooms, common.bathrooms),
    interpolate(common.area, { count: formatNumber(locale, stay.areaSqFt) }),
  ];
  const goodToKnow = [
    interpolate(ui.checkIn, { time: formatTime(locale, site.booking.checkInTime) }),
    interpolate(ui.checkOut, { time: formatTime(locale, site.booking.checkOutTime) }),
    ui.cancellation,
    interpolate(ui.cleaningFee, { amount: formatPrice(locale, stay.cleaningFee) }),
  ];

  return (
    <Container className="pt-4 pb-section">
      <Link
        href={`${localePath(locale, "/")}#stays`}
        className="inline-flex min-h-target items-center gap-2 rounded-control text-muted underline-offset-4 hover:underline"
      >
        <ArrowLeft aria-hidden className="size-4" />
        {ui.back}
      </Link>
      <h1 className="mt-2 text-display">{name}</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">{summary}</p>

      <section
        aria-label={interpolate(ui.photos, { name })}
        className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:grid-rows-2 md:gap-4"
      >
        <Photo
          photo={mainPhoto}
          alt={t.content.photos[mainPhoto]}
          preload
          fetchPriority="high"
          sizes="(min-width: 768px) 66vw, 95vw"
          className="col-span-2 aspect-3/2 md:row-span-2"
        />
        {morePhotos.map((photo) => (
          <Photo
            key={photo}
            photo={photo}
            alt={t.content.photos[photo]}
            sizes="(min-width: 768px) 33vw, 50vw"
            className="aspect-4/3 md:aspect-auto"
          />
        ))}
      </section>

      <div className="mt-12 grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-20">
        <div>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 border-b border-border pb-6 font-semibold">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <p className="mt-8 max-w-prose text-lg">{description}</p>
          <h2 className="mt-12 text-heading">{ui.features}</h2>
          <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 border-b border-border py-3">
                <Check aria-hidden className="mt-1 size-5 shrink-0 text-accent" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <aside
          aria-label={common.bookNow}
          className="self-start rounded-card bg-surface p-6 shadow-float max-lg:order-first sm:p-8 lg:sticky lg:top-28"
        >
          <p>
            <strong className="font-display text-title leading-tight font-normal">
              <LivePrice stayId={stay.id} locale={locale} />
            </strong>{" "}
            <span className="text-muted">{common.perNight}</span>
          </p>
          <p className="mt-1 text-sm text-muted">{ui.taxNote}</p>
          <ButtonLink href={bookHref} className="mt-5 w-full">
            {ui.checkDates}
          </ButtonLink>
          <h2 className="mt-8 text-xl">{ui.goodToKnow}</h2>
          <ul className="mt-2 space-y-2 text-muted">
            {goodToKnow.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </div>

      <section aria-labelledby="other-stays" className="mt-section">
        <h2 id="other-stays" className="text-title">
          {ui.otherStays}
        </h2>
        <div className="mt-10 grid gap-14 md:grid-cols-2 md:gap-10">
          {stays
            .filter(({ id }) => id !== stay.id)
            .map((other) => (
              <StayCard key={other.id} stay={other} locale={locale} t={t} />
            ))}
        </div>
      </section>
    </Container>
  );
}
