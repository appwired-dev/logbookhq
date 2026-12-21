import type { Metadata } from "next";
import { OG_BASE } from "./seo";

/**
 * Search metadata for every indexable public page, in one place: the phrase
 * the page targets, its <title>, meta description, share text and sitemap
 * entry. Pages export `pageMetadata("/path")`, app/sitemap.ts is generated
 * from this list, and scripts/seo.test.ts holds the rules (unique, lengths,
 * the phrase in title, description and H1).
 *
 * Every claim here must match the live product. `lastModified` is the date the
 * page's visible content last changed — not the deploy date — so crawlers can
 * trust it.
 */
export type SeoPage = {
  path: string;
  /** The search phrase the page is built to rank for; null for utility pages. */
  phrase: string | null;
  /** At most 60 characters, so it is not cut off in results. */
  title: string;
  /** 70–155 characters for pages with a phrase. */
  description: string;
  /** Share-card text, when it should differ from the meta description. */
  ogDescription?: string;
  lastModified: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
};

export const SEO_PAGES: readonly SeoPage[] = [
  {
    path: "/",
    phrase: "online pilot logbook",
    title: "Online Pilot Logbook for Every Authority — Pilot Logbook HQ",
    description:
      "An online pilot logbook that imports the logbook you already keep, tracks currency under every authority you fly, and shows your career at a glance.",
    ogDescription:
      "One logbook that tracks currency and limits under every authority you fly. Import CSV, Excel or Apple Numbers. Free up to 100 flights.",
    lastModified: "2026-12-21",
    changeFrequency: "weekly",
    priority: 1.0,
  },
  {
    path: "/pricing",
    phrase: "pilot logbook pricing",
    title: "Pilot Logbook Pricing — Free to 100 Flights, Then $4.99/mo",
    description:
      "Pilot logbook pricing: free up to 100 flights, then $4.99/mo, $49/yr or $249 lifetime. All prices CAD. Cancel anytime.",
    ogDescription: "Free up to 100 flights, then $4.99/mo, $49/yr, or $249 lifetime (CAD). Cancel anytime.",
    lastModified: "2026-09-14",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/signup",
    phrase: null,
    title: "Create your account — Pilot Logbook HQ",
    description:
      "Start your pilot logbook free: up to 100 flights, no card required. Import CSV, Excel or Apple Numbers files from the logbook you keep now.",
    lastModified: "2026-05-19",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  // Content / SEO landing pages: the multi-regime pillar, its authority pages,
  // and the competitor-alternative pages.
  {
    path: "/multi-regime-pilot-logbook",
    phrase: "multi-regime pilot logbook",
    title: "Multi-regime pilot logbook — one logbook, every authority",
    description:
      "A multi-regime pilot logbook: one logbook that tracks currency and flight-time limits under Transport Canada, EASA, FAA, UK CAA and more.",
    ogDescription:
      "Fly under more than one aviation authority? Keep one logbook that tracks currency and flight-time limits under Transport Canada, EASA, FAA, UK CAA and more — instead of a spreadsheet per regulator.",
    lastModified: "2026-12-21",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/foreflight-logbook-alternative",
    phrase: "ForeFlight logbook alternative",
    title: "ForeFlight logbook alternative for multi-authority pilots",
    description:
      "A ForeFlight logbook alternative for multi-authority pilots: one logbook on any device, currency under your regulator, and a built-in ForeFlight import.",
    ogDescription:
      "One logbook on every device, currency under whichever regulator you fly, and a built-in import for your ForeFlight export.",
    lastModified: "2026-12-21",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/logten-pro-alternative",
    phrase: "LogTen Pro alternative",
    title: "LogTen Pro alternative — web-based and multi-regime",
    description:
      "A LogTen Pro alternative that runs in any browser, not just on Apple: multi-authority currency, regulator-layout exports and a $249 lifetime option.",
    ogDescription:
      "Runs in any browser, not just on Apple: multi-authority currency built in, regulator-layout exports, and a $249 lifetime option instead of a subscription.",
    lastModified: "2026-12-21",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/transport-canada-pilot-logbook",
    phrase: "Transport Canada pilot logbook",
    title: "Transport Canada pilot logbook (CARs currency & limits)",
    description:
      "A Transport Canada pilot logbook: recency under the CARs, CAR 700.27 flight-time limits, and your FAA time too if you also fly N-registered.",
    ogDescription:
      "A pilot logbook built for Canadian flying: keep your personal log, track recency under the CARs, and watch your 700-series flight-time limits — and still handle FAA time if you fly N-registered.",
    lastModified: "2026-12-21",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/myflightbook-alternative",
    phrase: "MyFlightbook alternative",
    title: "MyFlightbook alternative — modern, multi-regime logbook",
    description:
      "A MyFlightbook alternative for pilots under more than one authority: multi-regime currency, regulator-layout export and a built-in MyFlightbook import.",
    ogDescription:
      "A faster, modern logbook with multi-regime currency and regulator-layout export that imports your MyFlightbook CSV.",
    lastModified: "2026-12-21",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/easa-pilot-logbook",
    phrase: "EASA pilot logbook",
    title: "EASA pilot logbook — Part-FCL currency, limits & export",
    description:
      "An EASA pilot logbook that tracks Part-FCL recency and ORO.FTL limits, exports the AMC1 FCL.050 column layout, and still counts FAA and UK CAA time.",
    ogDescription:
      "Tracks Part-FCL recency and ORO.FTL limits, exports in the EASA standard (AMC1 FCL.050) column layout, and counts your FAA and UK CAA time too.",
    lastModified: "2026-12-21",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/faa-easa-logbook",
    phrase: "FAA + EASA logbook",
    title: "FAA + EASA logbook for dual-licensed pilots",
    description:
      "Hold an FAA certificate and an EASA licence? One FAA + EASA logbook: import once, track currency and limits under either authority, switch anytime.",
    ogDescription:
      "Hold an FAA certificate and an EASA licence? Keep one pilot logbook: import once, and track currency and flight-time limits under whichever authority you set — switch between them anytime.",
    lastModified: "2026-12-21",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/uk-caa-pilot-logbook",
    phrase: "UK CAA pilot logbook",
    title: "UK CAA pilot logbook — Part-FCL currency, limits & export",
    description:
      "A UK CAA pilot logbook that tracks retained Part-FCL recency and ORO.FTL limits, exports the standard column layout, and still counts EASA and FAA time.",
    ogDescription:
      "Tracks retained Part-FCL recency and ORO.FTL limits, exports in the standard column layout, and counts your EASA and FAA time too.",
    lastModified: "2026-12-21",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/icao-pilot-logbook",
    phrase: "ICAO pilot logbook",
    title: "ICAO pilot logbook — recency, limits & multi-regime export",
    description:
      "An ICAO pilot logbook for international pilots: an Annex 1-style record and typical reference limits that switch to your authority’s exact rules.",
    ogDescription:
      "A clean ICAO-style record and typical reference limits, that switches to your actual authority (CA/FAA/EASA/UK) for the exact rules.",
    lastModified: "2026-12-21",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  // Guides (lib/guides.ts).
  {
    path: "/guides",
    phrase: "pilot logbook guides",
    title: "Pilot logbook guides — Pilot Logbook HQ",
    description:
      "Pilot logbook guides: logging PIC time, Transport Canada requirements, moving from paper to digital and totals for airline applications.",
    lastModified: "2026-12-21",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/guides/logging-pic-time",
    phrase: "logging PIC time",
    title: "Logging PIC time: what counts in Canada and the US",
    description:
      "Logging PIC time: crew position, PIC under supervision, co-pilot and dual time under the CARs, and how the FAA’s logging rule differs.",
    lastModified: "2026-12-21",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/guides/transport-canada-logbook-requirements",
    phrase: "Transport Canada logbook requirements",
    title: "Transport Canada logbook requirements (CAR 401.08)",
    description:
      "Transport Canada logbook requirements under CAR 401.08: what your personal log records for each flight and who may make entries.",
    lastModified: "2026-12-21",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/guides/paper-logbook-to-digital",
    phrase: "convert a paper logbook to digital",
    title: "How to convert a paper logbook to digital",
    description:
      "How to convert a paper logbook to digital: total the pages, type one row per flight, check in batches, then import and reconcile.",
    lastModified: "2026-12-21",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/guides/airline-application-logbook-totals",
    phrase: "airline application logbook totals",
    title: "Airline application logbook totals: what to prepare",
    description:
      "Airline application logbook totals: the hour categories to prepare, how to check them, and what to read on each posting first.",
    lastModified: "2026-12-21",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/terms",
    phrase: null,
    title: "Terms of Service — Pilot Logbook HQ",
    description: "Terms governing your use of Pilot Logbook HQ.",
    lastModified: "2026-05-19",
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    path: "/privacy",
    phrase: null,
    title: "Privacy Policy — Pilot Logbook HQ",
    description: "How Pilot Logbook HQ collects, uses, and protects your information.",
    lastModified: "2026-10-04",
    changeFrequency: "yearly",
    priority: 0.3,
  },
];

export function seoPage(path: string): SeoPage {
  const page = SEO_PAGES.find((p) => p.path === path);
  if (!page) throw new Error(`no SEO_PAGES entry for ${path}`);
  return page;
}

/** A page's Next.js metadata: title, description, canonical and share card, from SEO_PAGES. */
export function pageMetadata(path: string): Metadata {
  const page = seoPage(path);
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      ...OG_BASE,
      title: page.title,
      description: page.ogDescription ?? page.description,
      url: page.path,
    },
  };
}
