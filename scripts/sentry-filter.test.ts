/**
 * Unit tests for the browser Sentry noise filter (lib/sentry-network-filter.ts).
 *
 *   npm run test:sentry
 *
 * Pure and offline. The event shapes mirror what @sentry/browser hands to
 * beforeSend.
 */
import assert from "node:assert/strict";
import type { ErrorEvent } from "@sentry/nextjs";
import { isTransientNetworkNoise, type PageState } from "../lib/sentry-network-filter";

let failed = 0;
function test(name: string, fn: () => void): void {
  try {
    fn();
    console.log(`PASS  ${name}`);
  } catch (e) {
    failed++;
    console.log(`FAIL  ${name}: ${e instanceof Error ? e.message : String(e)}`);
  }
}

const ONLINE: PageState = { offline: false, leaving: false };
const OFFLINE: PageState = { offline: true, leaving: false };
const LEAVING: PageState = { offline: false, leaving: true };
const CHUNK = "https://pilotlogbookhq.com/_next/static/chunks/app/page-abc.js";

function event(type: string, value: string, opts: { handled?: boolean; files?: string[] } = {}): ErrorEvent {
  const { handled = false, files } = opts;
  return {
    type: undefined,
    exception: {
      values: [{
        type,
        value,
        mechanism: { type: "auto.browser.global_handlers.onunhandledrejection", handled },
        ...(files ? { stacktrace: { frames: files.map((filename) => ({ filename })) } } : {}),
      }],
    },
  };
}

const ALERT = "NetworkError: A network error occurred.";

test("drops the alerted error: stackless DOMException, online", () => {
  assert.equal(isTransientNetworkNoise(event("Error", ALERT), ONLINE), true);
});
test("drops the same DOMException when typed NetworkError", () => {
  assert.equal(isTransientNetworkNoise(event("NetworkError", "A network error occurred."), ONLINE), true);
});
test("drops it when window.onerror added only the page URL as a frame", () => {
  assert.equal(isTransientNetworkNoise(event("Error", ALERT, { files: ["https://pilotlogbookhq.com/"] }), ONLINE), true);
});
test("keeps it when a script frame says where it came from", () => {
  assert.equal(isTransientNetworkNoise(event("Error", ALERT, { files: [CHUNK] }), ONLINE), false);
});
test("keeps a deliberately captured (handled) network error", () => {
  assert.equal(isTransientNetworkNoise(event("Error", ALERT, { handled: true }), LEAVING), false);
});
test("keeps a NetworkError with a specific message", () => {
  const e = event("Error", "NetworkError: Failed to execute 'send' on 'XMLHttpRequest': Failed to load '/api/x'.");
  assert.equal(isTransientNetworkNoise(e, ONLINE), false);
});

const FETCH_MESSAGES = [
  "Failed to fetch",
  "Failed to fetch (abc.supabase.co)",
  "Load failed (pilotlogbookhq.com)",
  "NetworkError when attempting to fetch resource.",
  "network error",
];
for (const message of FETCH_MESSAGES) {
  const e = event("TypeError", message, { files: [CHUNK] });
  test(`keeps "${message}" while online on a live page`, () => {
    assert.equal(isTransientNetworkNoise(e, ONLINE), false);
  });
  test(`drops "${message}" when offline or leaving`, () => {
    assert.equal(isTransientNetworkNoise(e, OFFLINE), true);
    assert.equal(isTransientNetworkNoise(e, LEAVING), true);
  });
}

test("keeps application errors, even offline", () => {
  for (const [type, value] of [
    ["TypeError", "Cannot read properties of undefined (reading 'id')"],
    ["Error", "Failed to fetch flights: 500"],
    ["Error", "Failed to fetch"],
    ["ChunkLoadError", "Loading chunk 42 failed."],
  ]) {
    assert.equal(isTransientNetworkNoise(event(type, value), OFFLINE), false, `${type}: ${value}`);
  }
});
test("keeps a wrapped error (cause chain) and a message-only event", () => {
  const chained = event("Error", ALERT);
  chained.exception!.values!.push({ type: "Error", value: "Import failed" });
  assert.equal(isTransientNetworkNoise(chained, ONLINE), false);
  assert.equal(isTransientNetworkNoise({ type: undefined, message: ALERT }, OFFLINE), false);
});

if (failed) process.exitCode = 1;
