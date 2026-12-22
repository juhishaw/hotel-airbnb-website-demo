import { Phone } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { interpolate } from "@/i18n/format";
import { phoneLink } from "@/lib/whatsapp";
import { site } from "../../../site.config";
import { LanguageToggle } from "./language-toggle";
import { LogoMark } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

export function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  const { header, common } = t.ui;
  const callLabel = interpolate(header.call, { phone: site.contact.phoneDisplay });
  const home = localePath(locale, "/");
  const links = site.navigation.map((id) => ({ href: `${home}#${id}`, label: header.nav[id] }));

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg">
      <Container className="flex min-h-18 items-center sm:gap-2">
        <Link
          href={home}
          aria-label={interpolate(header.home, { name: t.content.brand.name })}
          className="mr-auto flex min-h-target items-center gap-2.5 rounded-control"
        >
          <LogoMark />
          <span className="font-display text-lg leading-tight min-[23rem]:whitespace-nowrap sm:text-xl">
            {t.content.brand.name}
          </span>
        </Link>

        <nav aria-label={header.mainNavigation} className="hidden xl:block">
          <ul className="flex">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex min-h-target min-w-target items-center justify-center rounded-control px-3 whitespace-nowrap underline-offset-8 hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={phoneLink}
          aria-label={callLabel}
          className="hidden size-target place-items-center rounded-full hover:bg-surface-alt sm:grid"
        >
          <Phone aria-hidden className="size-5" />
        </a>
        <LanguageToggle locale={locale} label={header.switchLanguage} />
        <ThemeToggle labels={header} />
        <ButtonLink href={localePath(locale, "/book")} className="ml-2 whitespace-nowrap max-sm:hidden">
          {common.bookNow}
        </ButtonLink>

        <MobileMenu label={header.menu} closeLabel={common.close}>
          <nav aria-label={header.mainNavigation}>
            <ul className="mt-4">
              {links.map(({ href, label }) => (
                <li key={href} className="border-b border-border">
                  <Link href={href} className="flex min-h-15 items-center font-display text-2xl">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 grid gap-3">
            <ButtonLink href={localePath(locale, "/book")}>{common.bookNow}</ButtonLink>
            <a href={phoneLink} className="inline-flex min-h-target items-center justify-center gap-2 font-semibold">
              <Phone aria-hidden className="size-5" />
              {callLabel}
            </a>
          </div>
        </MobileMenu>
      </Container>
    </header>
  );
}
