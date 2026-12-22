import { Amenities } from "@/components/home/amenities";
import { FaqAndContact } from "@/components/home/faq-contact";
import { Gallery } from "@/components/home/gallery";
import { Hero } from "@/components/home/hero";
import { Location } from "@/components/home/location";
import { PriceComparison } from "@/components/home/price-comparison";
import { Reviews } from "@/components/home/reviews";
import { StaysSection } from "@/components/home/stays-section";
import { Story } from "@/components/home/story";
import { StructuredData } from "@/components/home/structured-data";
import { Section } from "@/components/ui/section";
import { getPageI18n } from "@/i18n/dictionaries";
import { site } from "../../../site.config";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale, t } = await getPageI18n(params);
  const { openPhoto, previousPhoto, nextPhoto, photoPosition, galleryDialog } = t.ui.home;

  return (
    <>
      <StructuredData locale={locale} t={t} />
      <Hero locale={locale} t={t} />
      <Story t={t} />
      <StaysSection locale={locale} t={t} />
      <PriceComparison locale={locale} t={t} />
      <Amenities t={t} />
      <Section id="gallery" title={t.content.gallery.title} text={t.content.gallery.text}>
        <Gallery
          locale={locale}
          items={site.gallery.map((photo) => ({ photo, alt: t.content.photos[photo] }))}
          labels={{ openPhoto, previousPhoto, nextPhoto, photoPosition, galleryDialog, close: t.ui.common.close }}
        />
      </Section>
      <Reviews t={t} />
      <Location t={t} />
      <FaqAndContact t={t} />
    </>
  );
}
