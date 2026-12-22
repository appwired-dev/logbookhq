/**
 * Structured-data guard (schema.org JSON-LD).
 *
 *   npm run test:schema
 *
 * Google shows what the markup says, so it must say only what the product
 * does: one SoftwareApplication entity, its offers equal to the plans on
 * /pricing, prices in CAD, and no rating or review anywhere (there are none
 * to show; fabricated ones break Google's rules).
 */
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { PLAN_OFFERS, SOFTWARE_APP_LD } from "../lib/seo";
import { FREE_FLIGHT_LIMIT } from "../lib/limits";

let passed = 0;
let failed = 0;
function test(name: string, fn: () => void): void {
  try {
    fn();
    passed++;
    console.log(`PASS  ${name}`);
  } catch (e) {
    failed++;
    console.log(`FAIL  ${name}`);
    console.log(`      ${e instanceof Error ? e.message : String(e)}\n`);
  }
}

const ROOT = join(__dirname, "..");
const read = (rel: string) => readFileSync(join(ROOT, rel), "utf8");
function sources(dir: string): string[] {
  return readdirSync(join(ROOT, dir)).flatMap((name) => {
    const rel = join(dir, name);
    if (statSync(join(ROOT, rel)).isDirectory()) return rel.endsWith(join("app", "app")) ? [] : sources(rel);
    return /\.(ts|tsx)$/.test(name) ? [rel] : [];
  });
}

const offers = SOFTWARE_APP_LD.offers;

test("each offer matches a plan on /pricing (name and price)", () => {
  const pricing = read("app/pricing/page.tsx");
  for (const p of PLAN_OFFERS) {
    const tier = `name: "${p.name}", price: "$${p.price}"`;
    assert.ok(pricing.includes(tier), `${p.name} at $${p.price} not on /pricing`);
  }
  const tiers = [...pricing.matchAll(/name: "([A-Za-z]+)", price: "\$/g)].map((m) => m[1]);
  assert.deepEqual(tiers, PLAN_OFFERS.map((p) => p.name), "plans on /pricing and offers differ");
});

test("the free offer states the real flight cap", () => {
  assert.equal(PLAN_OFFERS[0].description, `Up to ${FREE_FLIGHT_LIMIT} flights`);
});

test("aggregate offer: CAD, low/high price and count agree with the offers", () => {
  const prices = offers.offers.map((o) => Number(o.price));
  assert.equal(offers.priceCurrency, "CAD");
  assert.ok(offers.offers.every((o) => o.priceCurrency === "CAD"));
  assert.equal(Number(offers.lowPrice), Math.min(...prices));
  assert.equal(Number(offers.highPrice), Math.max(...prices));
  assert.equal(offers.offerCount, offers.offers.length);
});

test("recurring plans carry a billing period, one-time plans don't", () => {
  const period = Object.fromEntries(offers.offers.map((o) => [o.name, (o as { priceSpecification?: { billingDuration: string } }).priceSpecification?.billingDuration ?? null]));
  assert.deepEqual(period, { Free: null, Monthly: "P1M", Annual: "P1Y", Lifetime: null });
});

test("one SoftwareApplication entity: home and pricing use the shared object", () => {
  for (const f of ["app/page.tsx", "app/pricing/page.tsx"]) assert.ok(read(f).includes("SOFTWARE_APP_LD"), f);
  const literal = sources("app").concat(sources("components")).filter((f) => /"@type":\s*\[?"(SoftwareApplication|WebApplication)"/.test(read(f)));
  assert.deepEqual(literal, [], "declare it once, in lib/seo.ts");
});

test("no rating or review markup anywhere", () => {
  const hits = sources("app").concat(sources("components"), sources("lib"))
    .filter((f) => /aggregateRating|ratingValue|"@type":\s*"Review"|reviewRating/.test(read(f)));
  assert.deepEqual(hits, []);
});

test("no FAQPage markup anywhere", () => {
  const hits = sources("app").concat(sources("components"), sources("lib")).filter((f) => /FAQPage/.test(read(f)));
  assert.deepEqual(hits, []);
});

test("serialises to valid JSON-LD", () => {
  const json = JSON.parse(JSON.stringify({ "@context": "https://schema.org", "@graph": [SOFTWARE_APP_LD] }));
  assert.equal(json["@graph"][0]["@id"], "https://pilotlogbookhq.com/#app");
  assert.equal(json["@graph"][0].publisher["@id"], "https://pilotlogbookhq.com/#org");
});

console.log(`\n${passed + failed} test(s) — ${passed} passed, ${failed} failed`);
if (failed > 0) process.exitCode = 1;
