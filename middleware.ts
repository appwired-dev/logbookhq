import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

/**
 * CPU / bot protection (Dec 31, 2026).
 *
 * Scraping and AI-training crawlers were burning Vercel function CPU.
 * This middleware now runs on page/API routes (not static assets) and:
 *   1. 403s known bad-bot user agents before any function runs.
 *   2. Rate-limits POSTs to the auth entry points per IP (edge pre-filter;
 *      the server actions keep their own DB-backed limits in
 *      app/login/actions.ts — this just stops floods earlier/cheaper).
 *   3. Runs the Supabase session logic ONLY on the routes it ran on before
 *      (signed-in app + auth/recovery), exactly as before. Public marketing
 *      pages still get no auth.getUser() call and no cookie writes, so they
 *      stay statically prerendered + edge-cached.
 *
 * Search crawlers we want (Googlebot, Bingbot, DuckDuckBot) are never
 * blocked. Webhook/cron endpoints that legitimately receive non-browser
 * calls (Stripe webhook, any /webhook or /cron path) are exempt from the
 * user-agent block so payments/scheduled jobs can't break.
 */

// Lowercase substrings matched against the User-Agent header.
const BAD_BOT_UA = [
  "gptbot",
  "oai-searchbot",
  "chatgpt-user",
  "ahrefsbot",
  "dotbot",
  "ccbot",
  "claudebot",
  "anthropic-ai",
  "perplexitybot",
  "bytespider",
  "petalbot",
  "mj12bot",
  "semrushbot",
  "dataforseobot",
  "python-requests",
  "seo-check",
  "seo-monitor",
  "scrapy",
];

// Never block these, even if a future bad-bot substring would match.
const GOOD_BOT_UA = ["googlebot", "bingbot", "duckduckbot"];

// Non-browser callers we must not break: Stripe webhooks and cron jobs.
function isUaExemptPath(path: string): boolean {
  return (
    path.startsWith("/api/stripe/") ||
    path.includes("/webhook") ||
    path.includes("/cron")
  );
}

// Routes that ran the Supabase session middleware before this change.
function isSessionPath(path: string): boolean {
  return (
    path === "/app" ||
    path.startsWith("/app/") ||
    path === "/login" ||
    path === "/signup" ||
    path === "/forgot-password" ||
    path === "/reset-password" ||
    path.startsWith("/auth/")
  );
}

// Auth entry points that accept credential POSTs (server actions POST back
// to the page URL). 20/min/IP is far above a human retrying a password.
const AUTH_POST_PATHS = ["/login", "/signup", "/forgot-password", "/reset-password"];
const AUTH_POST_LIMIT = 20;
const AUTH_POST_WINDOW_MS = 60_000;

// Best-effort in-memory buckets (per edge instance). This is a flood
// pre-filter, not the authoritative limit — that stays in the actions.
const authPostBuckets = new Map<string, { count: number; resetAt: number }>();

function authPostRateLimited(request: NextRequest, path: string): boolean {
  if (request.method !== "POST") return false;
  if (!AUTH_POST_PATHS.includes(path) && !path.startsWith("/auth/")) return false;

  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip");
  // No IP (shouldn't happen on Vercel): fail open rather than bucket every
  // visitor together and lock out real sign-ins.
  if (!ip) return false;

  const now = Date.now();
  // Opportunistic prune so the map can't grow without bound.
  if (authPostBuckets.size > 10_000) {
    for (const [key, bucket] of authPostBuckets) {
      if (bucket.resetAt <= now) authPostBuckets.delete(key);
    }
  }

  const bucket = authPostBuckets.get(ip);
  if (!bucket || bucket.resetAt <= now) {
    authPostBuckets.set(ip, { count: 1, resetAt: now + AUTH_POST_WINDOW_MS });
    return false;
  }
  bucket.count += 1;
  return bucket.count > AUTH_POST_LIMIT;
}

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const ua = (request.headers.get("user-agent") ?? "").toLowerCase();

  const isGoodBot = GOOD_BOT_UA.some((bot) => ua.includes(bot));
  if (!isGoodBot && !isUaExemptPath(path) && BAD_BOT_UA.some((bot) => ua.includes(bot))) {
    return new NextResponse("Forbidden", {
      status: 403,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }

  if (authPostRateLimited(request, path)) {
    return new NextResponse("Too many attempts. Please wait a minute and try again.", {
      status: 429,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "retry-after": "60",
      },
    });
  }

  // Unchanged behaviour for the signed-in app and auth/recovery routes.
  if (isSessionPath(path)) {
    return await updateSession(request);
  }

  return NextResponse.next();
}

export const config = {
  // Run on pages and API routes so bad bots are stopped before a function
  // runs, but never on static assets (no CPU to save there, and blocking
  // robots.txt/sitemap.xml would stop crawlers reading our rules).
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|woff|woff2|ttf|map|txt|xml)$).*)",
  ],
};
