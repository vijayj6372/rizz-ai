import { NextResponse, type NextRequest } from "next/server";
import {
  DEFAULT_LANGUAGE,
  LOCALE_HEADER_NAME,
  PATHNAME_HEADER_NAME,
  parseLocalePathname,
} from "@/lib/i18n";

const STATIC_EXT_RE = /\.[a-zA-Z0-9]+$/;

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/images/") ||
    pathname.startsWith("/fonts/") ||
    STATIC_EXT_RE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const parsed = parseLocalePathname(pathname);

  if (parsed.locale) {
    if (parsed.needsRedirect) {
      const redirectPath = parsed.canonicalSegment
        ? parsed.strippedPathname === "/"
          ? `/${parsed.canonicalSegment}`
          : `/${parsed.canonicalSegment}${parsed.strippedPathname}`
        : parsed.strippedPathname;
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = redirectPath;
      redirectUrl.search = search;
      return NextResponse.redirect(redirectUrl, 308);
    }

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set(LOCALE_HEADER_NAME, parsed.locale);
    requestHeaders.set("x-rizz-url-locale", "1");
    requestHeaders.set(PATHNAME_HEADER_NAME, parsed.strippedPathname);

    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = parsed.strippedPathname;
    rewriteUrl.search = search;

    return NextResponse.rewrite(rewriteUrl, {
      request: {
        headers: requestHeaders,
      },
    });
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(LOCALE_HEADER_NAME, DEFAULT_LANGUAGE);
  requestHeaders.set("x-rizz-url-locale", "0");
  requestHeaders.set(PATHNAME_HEADER_NAME, pathname);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|manifest.webmanifest|opengraph-image|twitter-image|images|fonts|.*\\..*).*)",
  ],
};
