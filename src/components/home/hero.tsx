import Image from "next/image";
import { buttonClass } from "@/components/ui/button";
import { Select } from "@/components/ui/field";
import { Container } from "@/components/ui/section";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { plural } from "@/i18n/format";
import { photos, stays } from "../../../site.config";

export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <div>
      <div className="relative flex min-h-[min(42rem,82svh)] flex-col justify-end overflow-hidden bg-surface-alt">
        <Image
          src={photos.hero}
          alt={t.content.photos.hero}
          fill
          preload
          fetchPriority="high"
          quality={60}
          sizes="100vw"
          className="photo"
        />
        <div className="scrim-panel relative pb-20 md:pb-24">
          <Container>
            <h1 className="max-w-3xl text-display">{t.content.hero.title}</h1>
            <p className="mt-4 max-w-xl text-lg">{t.content.hero.text}</p>
          </Container>
        </div>
      </div>
      <Container className="relative -mt-10">
        <AvailabilityForm locale={locale} t={t} />
      </Container>
    </div>
  );
}

/** A plain GET form, so it works even before JavaScript has loaded. */
function AvailabilityForm({ locale, t }: { locale: Locale; t: Dictionary }) {
  const { search } = t.ui.home;
  const largest = Math.max(...stays.map((stay) => stay.maxGuests));

  return (
    <form
      action={localePath(locale, "/book")}
      aria-label={search.label}
      className="grid items-end gap-4 rounded-card bg-surface p-5 shadow-float sm:grid-cols-[2fr_1fr] md:grid-cols-[2fr_1fr_auto] md:p-6"
    >
      <div>
        <label htmlFor="search-stay" className="mb-1.5 block font-semibold">
          {search.stay}
        </label>
        <Select id="search-stay" name="stay" defaultValue={stays[1].id}>
          {stays.map((stay) => (
            <option key={stay.id} value={stay.id}>
              {t.content.stays[stay.id].name}
            </option>
          ))}
        </Select>
      </div>
      <div>
        <label htmlFor="search-guests" className="mb-1.5 block font-semibold">
          {search.guests}
        </label>
        <Select id="search-guests" name="guests" defaultValue={2}>
          {Array.from({ length: largest }, (_, i) => i + 1).map((count) => (
            <option key={count} value={count}>
              {plural(locale, count, t.ui.common.guests)}
            </option>
          ))}
        </Select>
      </div>
      <button type="submit" className={buttonClass("primary", "sm:col-span-2 md:col-span-1")}>
        {search.submit}
      </button>
    </form>
  );
}
