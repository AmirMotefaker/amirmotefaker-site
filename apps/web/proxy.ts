import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const clerkProxy = clerkMiddleware();
type ProxyArgs = Parameters<typeof clerkProxy>;

/*
 * Clerk is only activated when a REAL publishable key is configured.
 * The placeholder key (pk_test_ + base64("example.clerk.accounts.dev")) makes
 * clerkMiddleware hijack every browser visit with a dev-browser handshake
 * redirect to an invalid FAPI host ("Invalid host" / host_invalid) and the
 * whole site appears down. Public pages don't use auth at all, so when no
 * real key exists we serve the site directly.
 */
function isRealClerkKey(key: string | undefined): boolean {
  if (!key) return false;
  const prefix = key.startsWith("pk_live_") ? "pk_live_" : key.startsWith("pk_test_") ? "pk_test_" : "";
  if (!prefix) return false;
  try {
    const domain = atob(key.slice(prefix.length));
    return domain.endsWith(".clerk.accounts.dev") && !domain.startsWith("example.");
  } catch {
    return false;
  }
}

function compatibilityRedirect(request: ProxyArgs[0]) {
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

  // The archive is now fully static (no searchParams rendering). Map legacy
  // `?page=N` pagination onto the static /news/page/N route segments so
  // historical inbound links keep resolving with a permanent redirect.
  const archivePageMatch = pathname.match(/^\/(fa|en)\/news\/?$/);
  if (archivePageMatch) {
    const requested = request.nextUrl.searchParams.get("page");
    const parsed = requested ? Number(requested) : NaN;
    if (requested && Number.isFinite(parsed) && parsed >= 2) {
      const url = request.nextUrl.clone();
      url.pathname = `/${archivePageMatch[1]}/news/page/${parsed}`;
      url.search = "";
      return NextResponse.redirect(url, 308);
    }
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

export default function proxy(...args: ProxyArgs) {
  const [request] = args;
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

  // No real Clerk instance is configured — serve the public site without auth.
  // (With the placeholder key, clerkMiddleware redirects every browser visit
  // to an invalid handshake host and breaks the entire site.)
  if (!isRealClerkKey(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)) {
    return NextResponse.next();
  }

  return clerkProxy(...args);
}

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
