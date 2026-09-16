import { NextResponse } from "next/server";
type ProxyRequest = Parameters<typeof NextResponse.next>[0] extends never ? never : import("next/server").NextRequest;
function compatibilityRedirect(request: ProxyRequest) {
  const pathname = request.nextUrl.pathname;

  // Legacy WordPress news links were historically rendered with an already
  // encoded slug passed through Next Link, producing a second encoding layer
  // (%25d8... instead of %d8...). Normalize those URLs before the app router
  // resolves the static article route so existing links and indexed URLs do
  // not fall through to the 404 boundary.
  if (/^\/(fa|en)\/news\//.test(pathname) && /%25[0-9a-f]{2}/i.test(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = decodeURIComponent(pathname);

    return NextResponse.redirect(url, 308);
  }

  const match = pathname.match(/^\/(fa|en)\/products\/tasvin\/?$/);

  if (match) {
    const locale = match[1];
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}/products/tasvia`;

    return NextResponse.redirect(url, 308);
  }

  return null;
}

export default function proxy(request: ProxyRequest) {
  const redirect = compatibilityRedirect(request);

  if (redirect) {
    return redirect;
  }

  // CI route smoke tests verify the public routing surface only. Explicitly
  // bypass Clerk there so the test never depends on external auth credentials
  // or network availability. This flag is never set in production.
  if (process.env.NEWS_ROUTING_SMOKE === "1") {
    return NextResponse.next();
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
