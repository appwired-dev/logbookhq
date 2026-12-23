// Decides which browser errors are connection noise and not worth a Sentry
// event. Deliberately narrow: anything not matched here is reported.
import type { ErrorEvent } from "@sentry/nextjs";

/**
 * How a failed fetch (or response body read) reads in each engine. The SDK
 * appends " (host)" to some of them for cross-origin and absolute URLs.
 */
const FETCH_FAILURE =
  /^(Failed to fetch|Load failed|NetworkError when attempting to fetch resource\.|network error)( \([^)]*\))?$/;

/** A frame in a script file, as opposed to none, or only the page URL (window.onerror adds that one). */
const SCRIPT_FILE = /\/_next\/|\.[cm]?js(\?|$)/;

export interface PageState {
  /** navigator.onLine === false */
  offline: boolean;
  /** pagehide has fired: the tab is closing or navigating away. */
  leaving: boolean;
}

export function isTransientNetworkNoise(event: ErrorEvent, page: PageState): boolean {
  const values = event.exception?.values;
  // A chain (error.cause) means code wrapped this: report it.
  if (values?.length !== 1) return false;
  const { type, value = "", mechanism, stacktrace } = values[0];

  // Only errors nothing handled. A deliberate captureException (global-error.tsx,
  // where the visitor saw a crash page) is always reported.
  if (mechanism?.handled !== false) return false;

  // Chrome's bare DOMException (code 19). With no script frame there is nothing
  // to act on. Stackless it arrives as type "Error" with the name in the value.
  const text = type === "NetworkError" ? `NetworkError: ${value}` : value;
  if (text === "NetworkError: A network error occurred.") {
    return !stacktrace?.frames?.some((f) => SCRIPT_FILE.test(f.filename ?? ""));
  }

  // A failed fetch can also mean our API or Supabase is unreachable, so drop it
  // only when the visitor's side is demonstrably the cause.
  return type === "TypeError" && FETCH_FAILURE.test(value) && (page.offline || page.leaving);
}
