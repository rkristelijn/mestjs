// catalogue D09-031, bad form. INTENTIONAL (CWE-79): CSP without trusted types.
export const CSP = "default-src 'self'; script-src 'self'";

export function show(el: HTMLElement, userHtml: string) {
  el.innerHTML = userHtml;
}
