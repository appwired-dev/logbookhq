import type { Metadata } from "next";
import Link from "next/link";
import { Guide } from "@/components/marketing/guide";
import { pageMetadata } from "@/lib/seo-pages";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata("/guides/logging-pic-time");

export default function LoggingPicTimeGuide() {
  return (
    <Guide
      id="pic"
      intro={<>Most arguments about logging PIC time come from mixing up two things: who was responsible for the flight, and what a particular rule lets you write in the pilot-in-command column.</>}
      sources={[
        { href: "https://laws-lois.justice.gc.ca/eng/regulations/SOR-96-433/page-32.html", label: "Canadian Aviation Regulations, including CAR 401.08 (personal logs)" },
        { href: "https://tc.canada.ca/en/corporate-services/acts-regulations/list-regulations/canadian-aviation-regulations-sor-96-433/standards/standard-421-flight-crew-permits-licences-ratings-canadian-aviation-regulations-cars", label: "Standard 421: flight crew permits, licences and ratings" },
        { href: "https://tc.canada.ca/en/aviation/licensing-pilots-personnel/co-pilot-flight-time-criteria", label: "Transport Canada: co-pilot flight time criteria" },
        { href: "https://www.ecfr.gov/current/title-14/section-61.51", label: "14 CFR 61.51: pilot logbooks (United States)" },
      ]}
    >
      <h2>Start with the crew position</h2>
      <p>
        In Canada, CAR 401.08 has your personal log record the crew position you held on each flight. Settle that
        first. The pilot-in-command is the pilot responsible for the operation and safety of the aircraft
        during flight time. Holding the controls does not by itself make you that pilot.
      </p>
      <ul>
        <li><strong>Dual instruction.</strong> Time received from an instructor is recorded as dual, separately from your PIC time.</li>
        <li><strong>Solo.</strong> Solo flight time is time when you are the only flight crew member.</li>
        <li><strong>Co-pilot.</strong> Time as co-pilot goes in its own column, not in PIC.</li>
      </ul>

      <h2>PIC under supervision</h2>
      <p>
        PIC under supervision is time, other than flight instruction, that a co-pilot accumulates while acting
        as pilot-in-command under the supervision of the pilot-in-command, in a program that meets Standard
        421.11. Large aeroplane operators may run these programs; small aeroplane and helicopter operators need
        the Minister&rsquo;s authorization first.
      </p>
      <p>
        It does not all count. For an aeroplane ATPL, Standard 421 allows not more than 50% of PIC under
        supervision time, for a total of up to 100 hours, toward the PIC experience requirement. Mark these
        flights so you can separate them later.
      </p>

      <h2>Co-pilot time toward a higher licence</h2>
      <p>
        Transport Canada&rsquo;s guidance is that all of your co-pilot flight time may be used toward the total
        flight time required for a higher licence. That is total time: it does not turn co-pilot hours into
        PIC hours. The proof is yours to provide, so keep records that show the aircraft or operation needed
        a co-pilot.
      </p>

      <h2>Where the FAA differs</h2>
      <p>
        US rules separate <em>logging</em> PIC time from <em>acting</em> as PIC. Under 14 CFR 61.51(e)(1), a sport,
        recreational, private, commercial or airline transport pilot may log PIC time while the sole
        manipulator of the controls of an aircraft they are rated for, or have sport pilot privileges for (there
        is an exception for time logged under 61.159(c)). That ground does not require you to be the pilot
        responsible for the flight. The same paragraph gives other grounds, including being the sole occupant,
        and sets separate conditions for student pilots and flight instructors.
      </p>
      <p>
        So the same flight can be PIC under one rule and not under the other. If you hold both certificates,
        note which basis you used.
      </p>

      <h2>Keeping PIC time straight in your logbook</h2>
      <ul>
        <li>Give every flight one crew position, and write the other pilot&rsquo;s name in.</li>
        <li>Note supervised PIC time, and any time you log differently for another authority, in the remarks.</li>
        <li>Total PIC on its own, then check it against your paper pages before an application or a ride.</li>
      </ul>
      <p>
        In Pilot Logbook HQ each flight has one role (PIC, dual, FO/co-pilot, third pilot or check pilot) and the
        dashboard totals PIC separately. There is no separate PIC-under-supervision field, so use the remarks for
        that. If you fly under more than one authority, see how the{" "}
        <Link href="/faa-easa-logbook">FAA + EASA logbook</Link> handles switching between them, or{" "}
        <Link href="/signup">start a free logbook</Link>.
      </p>
    </Guide>
  );
}
