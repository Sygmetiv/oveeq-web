import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/lib/i18n";

// Same idea as the reference middleware.ts (renamed proxy.ts in Next 16):
// any path without a locale prefix is redirected to /<locale>/<path>.
// The locale comes from Accept-Language, falling back to English.
function pickLocale(request: NextRequest) {
  const header = request.headers.get("accept-language") || "";
  const preferred = header.split(",").map((part) => part.split(";")[0].trim().slice(0, 2).toLowerCase());
  return preferred.find((l) => (locales as readonly string[]).includes(l)) || defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = `/${pickLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, static assets (assets, vendors), metadata files and the old *.html URLs
  // (those get permanent redirects in next.config.ts).
  matcher: ["/((?!_next|api|assets|vendors|favicon.ico|robots.txt|sitemap.xml|.*\\.html$).*)"],
};
