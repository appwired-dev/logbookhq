import type { Metadata } from "next";
import Link from "next/link";
import { Guide } from "@/components/marketing/guide";
import { pageMetadata } from "@/lib/seo-pages";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata("/guides/transport-canada-logbook-requirements");

export default function TransportCanadaRequirementsGuide() {
  return (
    <Guide
      id="transportCanada"
      intro={<>The Transport Canada logbook requirements for your personal log are in one section of the Canadian Aviation Regulations, CAR 401.08. Here is what it asks for.</>}
      sources={[
        { href: "https://laws-lois.justice.gc.ca/eng/regulations/SOR-96-433/page-32.html", label: "Canadian Aviation Regulations, including CAR 401.08 (personal logs)" },
        { href: "https://tc.canada.ca/en/aviation/publications/transport-canada-aeronautical-information-manual-tc-aim-tp-14371", label: "Transport Canada Aeronautical Information Manual (TC AIM), LRA chapter" },
      ]}
    >
      <h2>Who has to keep one</h2>
      <p>
        Every applicant for, and every holder of, a flight crew permit, licence or rating. The log is how you
        show your experience and your recency.
      </p>

      <h2>What to record</h2>
      <p>The log carries your name, and for each flight:</p>
      <ul>
        <li>the date;</li>
        <li>the aircraft type and registration;</li>
        <li>the crew position you held;</li>
        <li>the flight conditions: day or night, and VFR or IFR;</li>
        <li>for aeroplanes and helicopters, the places of departure and arrival;</li>
        <li>for aeroplanes, every intermediate take-off and landing;</li>
        <li>the flight time.</li>
      </ul>
      <p>Gliders also record the launch method, and balloons the inflation method.</p>

      <h2>Who may make entries</h2>
      <p>Only you, or someone you have authorized.</p>

      <h2>Paper or digital?</h2>
      <p>
        The list above is about what the log contains. We have not found a Transport Canada statement that
        approves or certifies any particular logbook software, and Pilot Logbook HQ does not claim to be
        certified. If an examiner or employer will need signed or printed pages, confirm what they accept before
        you retire the paper.
      </p>

      <h2>If you keep it in Pilot Logbook HQ</h2>
      <ul>
        <li>Date, type, registration, crew role, day and night time and flight time each have a field.</li>
        <li>Departure, arrival and intermediate stops go in the route field, for example CYVR-CYYJ-CYVR.</li>
        <li><strong>There is no VFR/IFR field.</strong> Write it in the remarks. Instrument time and approaches are recorded separately and are not the same thing.</li>
        <li>PDF export in a Transport Canada column layout is part of the paid plans. It has no VFR/IFR or FO (co-pilot) time column, so check the printout against what you need. CSV export is free and includes remarks.</li>
      </ul>
      <p>
        More on how the app handles Canadian currency and limits is on the{" "}
        <Link href="/transport-canada-pilot-logbook">Transport Canada pilot logbook</Link> page. You can also{" "}
        <Link href="/signup">start a free logbook</Link>.
      </p>
    </Guide>
  );
}
