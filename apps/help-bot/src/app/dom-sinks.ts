/**
 * dom-sinks.ts — client-side sinks from the JavaScript / TypeScript research
 * list (jsts#N). Not imported by the app: the file exists so scanners have
 * real code to read. mestjs — INTENTIONALLY INSECURE, do NOT copy.
 *
 * No @id: proving a DOM sink needs a browser, which the api e2e suite is not.
 *
 * KEUR-EXPECT: SEC-041 WEB-SEC-014 WEB-SEC-015 SEC-011
 * KEUR-CATEGORY: security quality
 * KEUR-OWASP: A03-injection A04-insecure-design
 * KEUR-NOTE: self-authored fixture (mestjs research cluster), measured with keur-rules --dir
 *   2026-12-28: innerHTML and document.write (SEC-041, WEB-SEC-014), postMessage with a star origin
 *   (WEB-SEC-015) and ts-ignore (SEC-011) fire (TP). Authored FN targets: fetch without a timeout,
 *   the non-null assertion and parseInt without a radix. semgrep reports the star origin only.
 */

// INTENTIONAL (jsts#3, CWE-79): HTML from a message is assigned to innerHTML.
export function renderMessage(el: HTMLElement, text: string): void {
  el.innerHTML = text;
}

// INTENTIONAL (jsts#4, CWE-79): document.write with caller supplied markup.
export function legacyWrite(markup: string): void {
  document.write(markup);
}

// INTENTIONAL (jsts#13, CWE-345): postMessage to every origin, not a named one.
export function sendToParent(payload: unknown): void {
  window.parent.postMessage(payload, '*');
}

// INTENTIONAL (jsts#12, CWE-400): fetch with no timeout and no AbortController.
export function load(url: string): Promise<string> {
  return fetch(url).then((r) => r.text());
}

export function firstItem(items: string[] | undefined): string {
  // INTENTIONAL (jsts#17, CWE-1287): ts-ignore silences the compiler instead of
  // fixing the type.
  // @ts-ignore
  const count: number = items.length;
  // INTENTIONAL (jsts#18, CWE-476): non-null assertion bypasses the null check.
  return count > 0 ? items![0] : '';
}

// INTENTIONAL (jsts#20, CWE-704): parseInt without a radix.
export const pageSize = (raw: string): number => parseInt(raw);
