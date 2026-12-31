import type { MetadataRoute } from "next";

// Tells crawlers what's fair game. The signed-in app (/app/**) and API
// (/api/**) are not for search engines. The per-user share routes
// (/share/[token]) shouldn't be indexed either — they're unguessable but
// not secret; explicit disallow keeps them out of search if a URL leaks.
//
// Scraping / AI-training crawlers are disallowed outright (Dec 31, 2026):
// they burn Vercel CPU and send no search traffic. Googlebot, Bingbot and
// DuckDuckBot stay allowed under the "*" rule. Middleware also 403s the
// bad bots by user agent, for the ones that ignore robots.txt.
const BLOCKED_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "AhrefsBot",
  "DotBot",
  "CCBot",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Bytespider",
  "PetalBot",
  "MJ12bot",
  "SemrushBot",
  "DataForSeoBot",
  "python-requests",
  "seo-check",
  "seo-monitor",
  "Scrapy",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: BLOCKED_BOTS,
        disallow: "/",
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/app/", "/api/", "/share/"],
      },
    ],
    sitemap: "https://pilotlogbookhq.com/sitemap.xml",
  };
}
