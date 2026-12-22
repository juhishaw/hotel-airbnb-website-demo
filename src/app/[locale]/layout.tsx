import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { localeCodes } from "@/i18n/config";
import { getPageI18n } from "@/i18n/dictionaries";
import { getFonts } from "@/lib/fonts";
import { pageMetadata } from "@/lib/seo";
import { buildThemeCss, themeInitScript } from "@/lib/theme";
import "@/styles/globals.css";
import { site } from "../../../site.config";
import { theme } from "../../../theme.config";

export function generateStaticParams() {
  return localeCodes.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale, t } = await getPageI18n(params);
  return {
    metadataBase: new URL(site.url),
    ...pageMetadata({ locale, path: "/", brand: t.content.brand.name, ...t.content.seo }),
    title: { default: t.content.seo.title, template: `%s | ${t.content.brand.name}` },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: theme.light.colors.bg },
    { media: "(prefers-color-scheme: dark)", color: theme.dark.colors.bg },
  ],
};

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale, t } = await getPageI18n(params);
  const fonts = getFonts(locale);

  return (
    // The theme script sets data-theme before React loads, hence suppressHydrationWarning.
    // data-scroll-behavior tells Next.js to jump, not glide, to the top of a new page.
    <html lang={locale} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {fonts.preload.map((href) => (
          <link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
        <style dangerouslySetInnerHTML={{ __html: buildThemeCss(theme) + fonts.css }} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-50 rounded-control bg-accent px-5 py-3 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {t.ui.common.skipToContent}
        </a>
        <Header locale={locale} t={t} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer locale={locale} t={t} />
      </body>
    </html>
  );
}
