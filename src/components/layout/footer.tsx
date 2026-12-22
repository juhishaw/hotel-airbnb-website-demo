import Link from "next/link";
import { Container } from "@/components/ui/section";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { interpolate } from "@/i18n/format";
import { phoneLink } from "@/lib/whatsapp";
import { site } from "../../../site.config";
import { LogoMark } from "./logo";
import { WhatsAppButton } from "./whatsapp-button";

const linkClass = "inline-flex min-h-target min-w-target items-center underline-offset-4 hover:underline";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const { footer, header, common } = t.ui;
  const { name } = t.content.brand;
  const home = localePath(locale, "/");

  return (
    <footer className="border-t border-border bg-surface-alt pt-14 pb-28">
      <Container>
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <LogoMark className="size-10" />
            <p className="mt-3 font-display text-2xl">{name}</p>
            <address className="mt-2 max-w-xs text-muted not-italic">{t.content.location.address}</address>
          </div>
          <div>
            <h2 className="text-xl">{footer.contact}</h2>
            <ul className="mt-2">
              <li>
                <a className={linkClass} href={phoneLink}>
                  {site.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a className={linkClass} href={`mailto:${site.contact.email}`}>
                  {site.contact.email}
                </a>
              </li>
            </ul>
          </div>
          <nav aria-label={footer.explore}>
            <h2 className="text-xl">{footer.explore}</h2>
            <ul className="mt-2">
              <li>
                <Link className={linkClass} href={`${home}#stays`}>
                  {header.nav.stays}
                </Link>
              </li>
              <li>
                <Link className={linkClass} href={localePath(locale, "/book")}>
                  {common.bookNow}
                </Link>
              </li>
              <li>
                <Link className={linkClass} href={localePath(locale, "/admin")} prefetch={false}>
                  {footer.ownerLogin}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-12 border-t border-border pt-6 text-sm text-muted">
          <p>{interpolate(footer.rights, { year: new Date().getFullYear(), name })}</p>
          {site.isDemo && <p className="mt-1">{interpolate(footer.demo, { name })}</p>}
        </div>
      </Container>
      <WhatsAppButton label={t.ui.whatsapp.label} message={t.content.contact.whatsappMessage} newTab={common.newTab} />
    </footer>
  );
}
