import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { photos, site, stays } from "../../../site.config";

/** Tells search engines this is a place to stay, and answers the FAQ in results. */
export function StructuredData({ locale, t }: { locale: Locale; t: Dictionary }) {
  const { location, contact, url } = site;
  const rates = stays.map((stay) => stay.nightlyRate);

  const graph = [
    {
      "@type": "LodgingBusiness",
      name: t.content.brand.name,
      description: t.content.seo.description,
      url: new URL(localePath(locale, "/"), url).toString(),
      image: photos.hero,
      telephone: contact.phone,
      email: contact.email,
      priceRange: `₹${Math.min(...rates)}–₹${Math.max(...rates)}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: t.content.location.address,
        addressRegion: location.region,
        addressCountry: location.countryCode,
      },
      geo: { "@type": "GeoCoordinates", latitude: location.latitude, longitude: location.longitude },
      checkinTime: site.booking.checkInTime,
      checkoutTime: site.booking.checkOutTime,
    },
    {
      "@type": "FAQPage",
      mainEntity: t.content.faq.items.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];

  // Escaping "<" stops any text in the dictionary from closing the script tag.
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
