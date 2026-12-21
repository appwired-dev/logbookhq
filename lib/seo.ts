/**
 * Shared OpenGraph fields for marketing routes.
 *
 * Next merges metadata field-by-field, so any route that exports its own
 * `openGraph` object REPLACES the layout's wholesale — silently dropping
 * siteName/type/locale and the social share image. Every marketing page
 * exports its own openGraph, so those pages shipped with no share image and no
 * site attribution. Spread OG_BASE into each page's openGraph to restore them
 * while keeping the page's own title/description/url. Twitter cards then derive
 * from these (twitter.card is set site-wide in app/layout.tsx).
 */
export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Pilot Logbook HQ — multi-regime pilot logbook",
};

export const OG_BASE = {
  siteName: "Pilot Logbook HQ",
  type: "website" as const,
  locale: "en_US",
  images: [OG_IMAGE],
};

/**
 * The plans as /pricing lists them, in CAD. Keep in step with TIERS in
 * app/pricing/page.tsx — scripts/structured-data.test.ts compares the two.
 */
export const PLAN_OFFERS = [
  { name: "Free", price: "0", description: "Up to 100 flights" },
  { name: "Monthly", price: "4.99", billingDuration: "P1M", unitCode: "MON" },
  { name: "Annual", price: "49", billingDuration: "P1Y", unitCode: "ANN" },
  { name: "Lifetime", price: "249", description: "One-time payment" },
] as const;

const PRICING_URL = "https://pilotlogbookhq.com/pricing";

/**
 * The one SoftwareApplication entity, referenced by @id wherever it appears
 * (homepage, pricing), with each real plan as an Offer. No rating or review:
 * there are none to show, and fabricated ones are against Google's rules.
 */
export const SOFTWARE_APP_LD = {
  "@type": ["SoftwareApplication", "WebApplication"],
  "@id": "https://pilotlogbookhq.com/#app",
  name: "Pilot Logbook HQ",
  url: "https://pilotlogbookhq.com",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "An online pilot logbook: import the logbook you already keep (CSV, Excel or Apple Numbers), track currency and flight-time limits under every authority you fly, and see your career at a glance.",
  publisher: { "@id": "https://pilotlogbookhq.com/#org" },
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "CAD",
    lowPrice: "0",
    highPrice: "249",
    offerCount: PLAN_OFFERS.length,
    url: PRICING_URL,
    offers: PLAN_OFFERS.map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: p.price,
      priceCurrency: "CAD",
      url: PRICING_URL,
      ...("description" in p ? { description: p.description } : {}),
      ...("billingDuration" in p
        ? {
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: p.price,
              priceCurrency: "CAD",
              billingDuration: p.billingDuration,
              unitCode: p.unitCode,
            },
          }
        : {}),
    })),
  },
};
