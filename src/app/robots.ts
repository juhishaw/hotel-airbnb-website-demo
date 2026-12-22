import type { MetadataRoute } from "next";
import { site } from "../../site.config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/*/admin"] },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
