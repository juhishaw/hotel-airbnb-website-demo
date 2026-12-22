import type { Metadata } from "next";
import { Suspense } from "react";
import { getBookingText } from "@/components/booking/booking-text";
import { Confirmation } from "@/components/booking/confirmation";
import { Container } from "@/components/ui/section";
import { getPageI18n } from "@/i18n/dictionaries";

type Props = PageProps<"/[locale]/book/confirmation">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { t } = await getPageI18n(params);
  return { title: t.ui.booking.confirmation.bookingId, robots: { index: false } };
}

export default async function ConfirmationPage({ params }: Props) {
  const { locale, t } = await getPageI18n(params);
  return (
    <Container className="pt-12 pb-section">
      <Suspense fallback={<p className="min-h-96">{t.ui.common.loading}</p>}>
        <Confirmation {...getBookingText(locale, t)} />
      </Suspense>
    </Container>
  );
}
