import Link from "next/link";
import type { ReactNode } from "react";
import { Article, CtaBand, MarketingShell } from "@/components/marketing/kit";
import { GUIDES, type GuideKey } from "@/lib/guides";
import { seoPage } from "@/lib/seo-pages";

const SITE = "https://pilotlogbookhq.com";

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...trail].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE}${c.path}`,
    })),
  };
}

export function GuideBreadcrumbLd({ trail }: { trail: { name: string; path: string }[] }) {
  return <JsonLd data={breadcrumbLd(trail)} />;
}

/**
 * One guide: visible breadcrumb, H1, body, sources and a signup call to action,
 * with Article + BreadcrumbList structured data and nothing else.
 */
export function Guide({ id, intro, sources, children }: {
  id: GuideKey;
  intro: ReactNode;
  /** Regulation and government pages the text relies on. */
  sources?: { href: string; label: string }[];
  children: ReactNode;
}) {
  const g = GUIDES[id];
  const page = seoPage(g.path);
  return (
    <MarketingShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.heading,
          description: page.description,
          datePublished: g.published,
          dateModified: page.lastModified,
          image: `${SITE}/opengraph-image`,
          mainEntityOfPage: `${SITE}${g.path}`,
          author: { "@id": `${SITE}/#org` },
          publisher: { "@id": `${SITE}/#org` },
        }}
      />
      <GuideBreadcrumbLd trail={[{ name: "Guides", path: "/guides" }, { name: g.crumb, path: g.path }]} />
      <div className="mx-auto max-w-3xl px-5 pt-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="lp-mono text-xs flex flex-wrap items-center gap-x-2" style={{ color: "var(--lp-ink-3)" }}>
          <Link className="lp-link inline-flex items-center min-h-[44px]" href="/">Home</Link>
          <span aria-hidden>/</span>
          <Link className="lp-link inline-flex items-center min-h-[44px]" href="/guides">Guides</Link>
        </nav>
        <h1 className="mt-2" style={{ fontFamily: "var(--lp-display)", fontWeight: 700, color: "var(--lp-ink)", fontSize: "clamp(30px,5vw,46px)", lineHeight: 1.08, textWrap: "balance" }}>
          {g.heading}
        </h1>
        <p className="lp-lede mt-4">{intro}</p>
      </div>
      <Article>
        {children}
        {sources && (
          <>
            <h2>Sources</h2>
            <p>Regulations change. Check the current text before you rely on any of this; this guide is not legal advice.</p>
            <ul>
              {sources.map((s) => (
                <li key={s.href}><a href={s.href} rel="noopener">{s.label}</a></li>
              ))}
            </ul>
          </>
        )}
      </Article>
      <CtaBand title={<>Check your own logbook against this.</>} />
    </MarketingShell>
  );
}

/** The one link a landing page carries to its most relevant guide. */
export function GuideLink({ id }: { id: GuideKey }) {
  const g = GUIDES[id];
  return (
    <p className="mx-auto max-w-3xl px-5 py-2 text-sm" style={{ color: "var(--lp-ink-2)" }}>
      Read the guide:{" "}
      <Link className="lp-link lp-cyan-text underline underline-offset-2 inline-block py-3" href={g.path}>{g.heading}</Link>
    </p>
  );
}
