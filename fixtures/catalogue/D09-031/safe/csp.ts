// catalogue D09-031, safe form: trusted types enforced by CSP.
export const CSP =
  "default-src 'self'; script-src 'self'; require-trusted-types-for 'script'; trusted-types app-sanitizer";

export function show(el: HTMLElement, userHtml: string) {
  el.innerHTML = window.trustedTypes!.createPolicy('app-sanitizer', {
    createHTML: (s: string) => s.replace(/</g, '&lt;'),
  }).createHTML(userHtml) as unknown as string;
}
