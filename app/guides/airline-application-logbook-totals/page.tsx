import type { Metadata } from "next";
import Link from "next/link";
import { Guide } from "@/components/marketing/guide";
import { pageMetadata } from "@/lib/seo-pages";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata("/guides/airline-application-logbook-totals");

export default function AirlineTotalsGuide() {
  return (
    <Guide
      id="airline"
      intro={<>Working out airline application logbook totals is slow when you leave it until the form is open. Prepare the numbers once, with a note of how you got each one.</>}
    >
      <h2>Read the definitions on each application</h2>
      <p>
        Operators do not all ask for the same categories or define them the same way. Read the posting and the
        form first: whether simulator time counts, what they mean by PIC, and whether they want figures for a
        recent period. Minimums change, so take them from the operator&rsquo;s current posting and not from a forum
        or a guide like this one.
      </p>

      <h2>Totals worth having ready</h2>
      <ul>
        <li>total flight time;</li>
        <li>pilot-in-command, and PIC under supervision shown separately;</li>
        <li>co-pilot / second-in-command;</li>
        <li>multi-engine, and turbine;</li>
        <li>night, instrument and cross-country;</li>
        <li>simulator, kept apart from flight time;</li>
        <li>time by aircraft type;</li>
        <li>hours in the last 12 months, or whatever period the form names.</li>
      </ul>

      <h2>Check them before you submit</h2>
      <ul>
        <li>Make sure PIC plus co-pilot plus dual does not exceed your total without a reason you can explain.</li>
        <li>Make the figures on your résumé, the form and the logbook you bring to interview agree.</li>
        <li>Record the date each total was taken, and keep a copy of what you sent.</li>
      </ul>
      <p>
        On what belongs in the PIC column, see <Link href="/guides/logging-pic-time">logging PIC time</Link>.
      </p>

      <h2>What Pilot Logbook HQ totals for you, and what it does not</h2>
      <p>
        The dashboard shows total time, PIC, FO, cross-country, instrument, single- and multi-engine, simulator
        instrument time and approaches, and the app charts your hours by aircraft type. There is no turbine
        total or PIC-under-supervision field: add up your turbine types yourself and mark supervised time in the
        remarks. For a particular period, export that date range and total it. CSV export is free; PDF export is
        part of the paid plans.
      </p>
      <p>
        Check two settings before copying a number. If you log simulator sessions with day or night hours they
        are included in total time, and if you turn on half credit for augmenting time your total reflects it.
      </p>
      <p>
        If your flying crosses authorities, the <Link href="/icao-pilot-logbook">ICAO pilot logbook</Link> page
        covers keeping one record. You can also <Link href="/signup">start a free logbook</Link>.
      </p>
    </Guide>
  );
}
