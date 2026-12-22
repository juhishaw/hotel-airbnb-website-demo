import type { Metadata } from "next";
import { defaultLocale, getLocaleConfig, localeCodes, localePath, type Locale } from "@/i18n/config";
import { photos } from "../../site.config";

type PageMeta = {
  locale: Locale;
  /** Path without a language prefix, e.g. "/book" */
  path: string;
  title: string;
  description: string;
  brand: string;
  photo?: string;
};

/** The same page in every language, for hreflang tags and the sitemap. */
export function alternateUrls(path: string): Record<string, string> {
  return Object.fromEntries([
    ...localeCodes.map((code) => [code, localePath(code, path)]),
    ["x-default", localePath(defaultLocale, path)],
  ]);
}

/** Unsplash URLs are cropped by query; local files are used as they are. */
const shareImage = (photo: string) =>
  photo.startsWith("https://images.unsplash.com") ? `${photo}?w=1200&h=630&fit=crop&q=70` : photo;

export function pageMetadata({ locale, path, title, description, brand, photo = photos.hero }: PageMeta): Metadata {
  const url = localePath(locale, path);
  const images = [{ url: shareImage(photo), width: 1200, height: 630 }];
  return {
    title,
    description,
    alternates: { canonical: url, languages: alternateUrls(path) },
    openGraph: {
      title,
      description,
      url,
      images,
      siteName: brand,
      type: "website",
      locale: getLocaleConfig(locale).intl.replace("-", "_"),
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
