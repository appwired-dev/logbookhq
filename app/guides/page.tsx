import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/kit";
import { GuideBreadcrumbLd } from "@/components/marketing/guide";
import { GUIDES } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo-pages";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata("/guides");

export default function GuidesIndex() {
  return (
    <MarketingShell>
      <GuideBreadcrumbLd trail={[{ name: "Guides", path: "/guides" }]} />
      <div className="mx-auto max-w-3xl px-5 pt-16 sm:pt-20 pb-20">
        <h1 style={{ fontFamily: "var(--lp-display)", fontWeight: 700, color: "var(--lp-ink)", fontSize: "clamp(32px,6vw,52px)", lineHeight: 1.05 }}>
          Pilot logbook guides
        </h1>
        <p className="lp-lede mt-4">Plain answers about what to log, how to total it and how to move it off paper.</p>
        <ul className="mt-8 grid gap-4">
          {Object.values(GUIDES).map((g) => (
            <li key={g.path}>
              <Link href={g.path} className="lp-panel block p-5">
                <h2 className="text-lg font-semibold" style={{ color: "var(--lp-ink)" }}>{g.heading}</h2>
                <p className="mt-2 text-sm" style={{ color: "var(--lp-ink-2)" }}>{g.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </MarketingShell>
  );
}
