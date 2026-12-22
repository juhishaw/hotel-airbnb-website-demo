import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFlow } from "@/components/booking/booking-flow";
import { getBookingText } from "@/components/booking/booking-text";
import { Container } from "@/components/ui/section";
import { getPageI18n } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/book">): Promise<Metadata> {
  const { locale, t } = await getPageI18n(params);
  return pageMetadata({
    locale,
    path: "/book",
    title: t.ui.booking.title,
    description: t.ui.booking.metaDescription,
    brand: t.content.brand.name,
  });
}

export default async function BookPage({ params }: PageProps<"/[locale]/book">) {
  const { locale, t } = await getPageI18n(params);
  return (
    <Container className="pt-10 pb-section">
      <h1 className="mb-8 text-display">{t.ui.booking.title}</h1>
      {/* The flow reads the URL, so it renders in the browser. The placeholder keeps its space. */}
      <Suspense fallback={<p className="min-h-[60rem] text-muted">{t.ui.common.loading}</p>}>
        <BookingFlow {...getBookingText(locale, t)} />
      </Suspense>
    </Container>
  );
}
