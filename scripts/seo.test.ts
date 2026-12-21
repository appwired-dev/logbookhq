/**
 * On-page SEO guard for the public pages in lib/seo-pages.ts.
 *
 *   npm run test:seo
 *
 * Each indexable page targets one search phrase. Its title, meta description
 * and H1 must carry that phrase; titles and descriptions must be unique and
 * short enough not to be cut off in results; every page must take its
 * metadata from the registry, so the sitemap and the pages can't drift apart.
 */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { SEO_PAGES, pageMetadata } from "../lib/seo-pages";
import { GUIDES } from "../lib/guides";
import { PUBLIC_PAGES } from "../lib/site-stats-core";
import sitemap from "../app/sitemap";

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
/** The file that exports a route's metadata: page.tsx, or layout.tsx for client pages such as /signup. */
function routeSource(path: string): { file: string; src: string } {
  const dir = join(ROOT, "app", path === "/" ? "" : path);
  for (const name of ["page.tsx", "layout.tsx"]) {
    const file = join(dir, name);
    if (existsSync(file) && readFileSync(file, "utf8").includes("export const metadata")) return { file, src: readFileSync(file, "utf8") };
  }
  throw new Error(`no metadata export for ${path}`);
}
const pageSource = (path: string) => readFileSync(join(ROOT, "app", path === "/" ? "" : path, "page.tsx"), "utf8");
const has = (text: string, phrase: string) => text.toLowerCase().includes(phrase.toLowerCase());
/** Landing pages are the ones built on the marketing kit's PageHero, whose eyebrow is the page's H1. */
const landing = SEO_PAGES.filter((p) => p.path !== "/" && pageSource(p.path).includes("<PageHero"));

test(`registry: ${SEO_PAGES.length} pages, ${landing.length} of them landing pages`, () => {
  assert.ok(SEO_PAGES.length >= 14);
  assert.ok(landing.length >= 9);
});

test("titles are unique and at most 60 characters", () => {
  const long = SEO_PAGES.filter((p) => p.title.length > 60).map((p) => `${p.path} (${p.title.length})`);
  assert.deepEqual(long, []);
  const titles = SEO_PAGES.map((p) => p.title.toLowerCase());
  assert.equal(new Set(titles).size, titles.length, "duplicate title");
});

test("descriptions are unique, at most 155 characters, and at least 70 where the page targets a phrase", () => {
  const bad = SEO_PAGES.filter((p) => p.description.length > 155 || (p.phrase && p.description.length < 70))
    .map((p) => `${p.path} (${p.description.length})`);
  assert.deepEqual(bad, []);
  const descs = SEO_PAGES.map((p) => p.description.toLowerCase());
  assert.equal(new Set(descs).size, descs.length, "duplicate description");
});

test("each phrase is unique and appears in its page's title and description", () => {
  const phrases = SEO_PAGES.flatMap((p) => (p.phrase ? [p.phrase.toLowerCase()] : []));
  assert.equal(new Set(phrases).size, phrases.length, "two pages target the same phrase");
  const missing = SEO_PAGES.filter((p) => p.phrase && !(has(p.title, p.phrase) && has(p.description, p.phrase))).map((p) => p.path);
  assert.deepEqual(missing, []);
});

test("each landing page's H1 (its PageHero eyebrow) carries its phrase", () => {
  const missing = landing.filter((p) => {
    const eyebrow = /<PageHero[\s\S]*?eyebrow="([^"]+)"/.exec(pageSource(p.path))?.[1] ?? "";
    return !has(eyebrow, p.phrase ?? "");
  }).map((p) => p.path);
  assert.deepEqual(missing, []);
});

test("every page takes its metadata from the registry", () => {
  const unwired = SEO_PAGES.filter((p) => !routeSource(p.path).src.includes(`pageMetadata("${p.path}")`)).map((p) => p.path);
  assert.deepEqual(unwired, []);
});

test("metadata: canonical, share title and share URL are the page's own", () => {
  for (const p of SEO_PAGES) {
    const m = pageMetadata(p.path);
    assert.equal(m.alternates?.canonical, p.path, p.path);
    assert.equal((m.openGraph as { url?: string })?.url, p.path, p.path);
    assert.equal((m.openGraph as { title?: string })?.title, p.title, p.path);
  }
});

test("sitemap lists exactly the registry, with valid content dates that aren't in the future", () => {
  const entries = sitemap();
  assert.deepEqual(entries.map((e) => new URL(e.url).pathname), SEO_PAGES.map((p) => p.path));
  const today = new Date().toISOString().slice(0, 10);
  for (const p of SEO_PAGES) {
    assert.match(p.lastModified, /^\d{4}-\d{2}-\d{2}$/, p.path);
    assert.ok(!Number.isNaN(Date.parse(p.lastModified)) && p.lastModified <= today, `${p.path} lastModified ${p.lastModified}`);
  }
});

test("a counted public page missing from the registry is noindex", () => {
  const listed = new Set(SEO_PAGES.map((p) => p.path));
  const leaks = (PUBLIC_PAGES as readonly string[]).filter((p) => !listed.has(p) && !/index:\s*false/.test(routeSource(p).src));
  assert.deepEqual(leaks, [], "add it to lib/seo-pages.ts or mark it noindex");
});

test("the multi-regime hub links to every other landing page", () => {
  const src = pageSource("/multi-regime-pilot-logbook");
  const related = /<RelatedLinks[\s\S]*?\/>/.exec(src)?.[0] ?? "";
  const missing = landing.filter((p) => p.path !== "/multi-regime-pilot-logbook" && !related.includes(`href: "${p.path}"`)).map((p) => p.path);
  assert.deepEqual(missing, []);
});

const guides = Object.values(GUIDES);

test("each guide is registered, its H1 carries the phrase, and it links to signup and a landing page", () => {
  for (const g of guides) {
    const page = SEO_PAGES.find((p) => p.path === g.path);
    assert.ok(page, `${g.path} not in SEO_PAGES`);
    assert.ok(has(g.heading, page.phrase ?? ""), `${g.path} H1`);
    const src = pageSource(g.path);
    assert.ok(src.includes('href="/signup"'), `${g.path} signup link`);
    assert.ok(landing.some((l) => src.includes(`href="${l.path}"`)), `${g.path} landing link`);
  }
});

test("each landing page links to one guide, and every guide has a landing page", () => {
  const used = landing.map((p) => {
    const ids = [...pageSource(p.path).matchAll(/<GuideLink id="(\w+)"/g)].map((m) => m[1]);
    assert.equal(ids.length, 1, p.path);
    return ids[0];
  });
  assert.deepEqual([...new Set(used)].sort(), Object.keys(GUIDES).sort());
});

test("homepage links to the guides index", () => {
  assert.ok(pageSource("/").includes('href="/guides"'));
});

console.log(`\n${passed + failed} test(s) — ${passed} passed, ${failed} failed`);
if (failed > 0) process.exitCode = 1;
