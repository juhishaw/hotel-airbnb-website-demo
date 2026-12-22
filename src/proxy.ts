import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, LOCALE_COOKIE, localePath, splitLocale } from "@/i18n/config";
import { isValidSession, SESSION_COOKIE } from "@/lib/auth";

/**
 * Runs before every page:
 * 1. sends visitors without a valid session from /admin to the login page
 * 2. sends returning visitors to the language they chose
 * 3. serves English at "/" while the files live in app/[locale]
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const { locale: urlLocale, path } = splitLocale(url.pathname);

  const redirect = (pathname: string) => {
    url.pathname = pathname;
    return NextResponse.redirect(url);
  };

  const isAdminPage = /^\/admin(\/|$)/.test(path) && path !== "/admin/login";
  if (isAdminPage && !isValidSession(request.cookies.get(SESSION_COOKIE)?.value)) {
    return redirect(localePath(urlLocale ?? defaultLocale, "/admin/login"));
  }

  // "/en/book" is a duplicate of "/book".
  if (urlLocale === defaultLocale) return redirect(path);

  if (!urlLocale) {
    const saved = request.cookies.get(LOCALE_COOKIE)?.value;
    if (isLocale(saved) && saved !== defaultLocale) return redirect(localePath(saved, path));
    url.pathname = `/${defaultLocale}${path}`;
    return NextResponse.rewrite(url);
  }
}

export const config = {
  // Everything except Next.js internals and files such as /sitemap.xml
  matcher: ["/((?!_next|.*\\..*).*)"],
};
