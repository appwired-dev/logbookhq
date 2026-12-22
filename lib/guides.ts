/**
 * The guides under /guides. Titles, descriptions and sitemap entries live in
 * lib/seo-pages.ts; this is what the guide pages, the index and the landing
 * pages need to link to each other.
 */
export const GUIDES = {
  pic: {
    path: "/guides/logging-pic-time",
    heading: "Logging PIC time: what counts in Canada and the US",
    crumb: "Logging PIC time",
    summary: "Pilot-in-command, under supervision, co-pilot and dual: which is which, and where the FAA differs.",
    published: "2026-12-21",
  },
  transportCanada: {
    path: "/guides/transport-canada-logbook-requirements",
    heading: "Transport Canada logbook requirements (CAR 401.08)",
    crumb: "Transport Canada logbook requirements",
    summary: "What a Canadian personal log has to record for each flight, and who may write in it.",
    published: "2026-12-21",
  },
  paper: {
    path: "/guides/paper-logbook-to-digital",
    heading: "How to convert a paper logbook to digital",
    crumb: "Paper logbook to digital",
    summary: "Type it up once, check the totals against your pages, then import it.",
    published: "2026-12-21",
  },
  airline: {
    path: "/guides/airline-application-logbook-totals",
    heading: "Airline application logbook totals: what to prepare",
    crumb: "Airline application totals",
    summary: "The hour categories to work out before you fill in an application, and how to check them.",
    published: "2026-12-21",
  },
} as const;

export type GuideKey = keyof typeof GUIDES;
