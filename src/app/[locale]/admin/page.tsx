import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { getBookingText } from "@/components/booking/booking-text";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { localePath } from "@/i18n/config";
import { getPageI18n } from "@/i18n/dictionaries";
import { isValidSession, SESSION_COOKIE } from "@/lib/auth";
import { logout } from "./actions";

type Props = PageProps<"/[locale]/admin">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { t } = await getPageI18n(params);
  return { title: t.ui.admin.metaTitle, robots: { index: false } };
}

export default async function AdminPage({ params }: Props) {
  const { locale, t } = await getPageI18n(params);
  // proxy.ts already checks this. The page checks again so it is never the only lock on the door.
  if (!isValidSession((await cookies()).get(SESSION_COOKIE)?.value)) redirect(localePath(locale, "/admin/login"));

  const { admin } = t.ui;
  const { common, stayNames } = getBookingText(locale, t);

  return (
    <Container className="admin-page pt-10 pb-section">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-title">{admin.title}</h1>
        <div className="flex gap-6">
          <ButtonLink variant="quiet" href={localePath(locale, "/")}>
            {admin.viewSite}
          </ButtonLink>
          <form action={logout.bind(null, locale)}>
            <Button type="submit" variant="quiet">
              {admin.logout}
            </Button>
          </form>
        </div>
      </div>
      <AdminDashboard
        locale={locale}
        t={admin}
        common={common}
        calendar={t.ui.booking.calendar}
        stayNames={stayNames}
      />
    </Container>
  );
}
