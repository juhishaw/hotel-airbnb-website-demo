import type { MetadataRoute } from "next";
import { localeCodes, localePath } from "@/i18n/config";
import { alternateUrls } from "@/lib/seo";
import { site, stays } from "../../site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const absolute = (path: string) => new URL(path, site.url).toString();
  const paths = ["/", "/book", ...stays.map((stay) => `/stays/${stay.id}`)];

  return paths.flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(alternateUrls(path)).map(([code, url]) => [code, absolute(url)]),
    );
    return localeCodes.map((locale) => ({
      url: absolute(localePath(locale, path)),
      alternates: { languages },
    }));
  });
}
