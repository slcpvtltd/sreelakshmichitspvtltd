import { NextResponse, type NextRequest } from "next/server";

/**
 * Maintenance mode switch.
 *
 * Set the environment variable MAINTENANCE_MODE=true to show the
 * maintenance page on every URL. Remove it (or set it to false) to bring
 * the normal website back.
 */
const MAINTENANCE_PATH = "/maintenance";

export function proxy(request: NextRequest) {
  const isMaintenance = process.env.MAINTENANCE_MODE === "true";
  const { pathname } = request.nextUrl;

  if (isMaintenance) {
    if (pathname === MAINTENANCE_PATH) {
      return NextResponse.next();
    }
    // Show the maintenance page at whatever URL was requested.
    // 503 + Retry-After tells Google this is temporary, so SEO rankings are kept.
    return NextResponse.rewrite(new URL(MAINTENANCE_PATH, request.url), {
      status: 503,
      headers: { "Retry-After": "86400" },
    });
  }

  // When the site is live, nobody should land on the maintenance page.
  if (pathname === MAINTENANCE_PATH) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Run on every page, but skip Next.js internals and static files
  // (images, PDF, favicon, robots.txt, sitemap.xml) so the page can load its logo.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico|pdf)$).*)",
  ],
};
