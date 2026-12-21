import type { Metadata } from "next";
import Link from "next/link";
import { Guide } from "@/components/marketing/guide";
import { pageMetadata } from "@/lib/seo-pages";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata("/guides/paper-logbook-to-digital");

export default function PaperToDigitalGuide() {
  return (
    <Guide
      id="paper"
      intro={<>To convert a paper logbook to digital, you type it once into a spreadsheet, prove the totals match your pages, and import the file. The checking is what makes it worth doing.</>}
    >
      <h2>1. Total the paper first</h2>
      <p>
        Before typing anything, make sure each page adds up and the running totals carry forward correctly.
        Write down your grand totals: total time, PIC, co-pilot, dual, night, instrument, multi-engine and
        cross-country. These are what you will check against. If you find an arithmetic error, note how you
        corrected it.
      </p>

      <h2>2. Set up one row per flight</h2>
      <p>A spreadsheet with these columns covers a typical log:</p>
      <ul>
        <li>date, aircraft type, registration;</li>
        <li>pilot-in-command, co-pilot, your role;</li>
        <li>route (departure, stops, arrival);</li>
        <li>day time, night time, actual and hood instrument time, simulator time;</li>
        <li>approaches, take-offs and landings by day and night;</li>
        <li>remarks.</li>
      </ul>
      <p>
        Use one date format and decimal hours throughout. Type what the page says; do not tidy old entries from
        memory.
      </p>

      <h2>3. Type in batches and check each one</h2>
      <p>
        Do one paper page, or a few, then compare the spreadsheet subtotal with the page total. A mistake is easy
        to find in thirty rows and very hard to find in three thousand.
      </p>

      <h2>4. Import and reconcile</h2>
      <p>
        Pilot Logbook HQ reads CSV, Excel and Apple Numbers files, maps your column names, and compares the
        imported totals with yours before saving. You can map and check a logbook of any size for free; keeping
        more than 100 flights needs a paid plan. It reads spreadsheet and export files, not photos or scans of
        paper pages, and it has no opening-balance field, so hours you do not enter as flights are not in your
        totals.
      </p>

      <h2>5. Keep the paper</h2>
      <p>
        The paper book holds the original entries, signatures and endorsements. Store it, and photograph the
        pages as a backup. Then pick one date after which the digital log is the one you write in first.
      </p>
      <p>
        If you fly under more than one authority, the{" "}
        <Link href="/multi-regime-pilot-logbook">multi-regime pilot logbook</Link> page explains how one imported
        history is checked against each. Or <Link href="/signup">start free</Link> and try the import with your
        first page of flights.
      </p>
    </Guide>
  );
}
