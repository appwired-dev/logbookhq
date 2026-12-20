import type { MetadataRoute } from "next";
import { SEO_PAGES } from "@/lib/seo-pages";

// Lists the public routes Google should crawl + index, from lib/seo-pages.ts.
// Private routes (/app, /api, /share/[token]) are excluded — those are either
// auth-gated or per-user secret links — and so are noindex pages (/login).
// lastModified is each page's content-change date, NOT build time: a bulk
// "everything changed on every deploy" signal trains crawlers to ignore lastmod.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://pilotlogbookhq.com";
  return SEO_PAGES.map((p) => ({
    url: p.path === "/" ? base : `${base}${p.path}`,
    lastModified: p.lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
