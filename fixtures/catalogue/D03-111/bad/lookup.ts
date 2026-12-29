// catalogue D03-111, bad form. INTENTIONAL (CWE-79): trusted URL from element id and document[name].
export function init(name: string): void {
  const base = (document as any)[name];
  const src = document.getElementById('cdn')!.getAttribute('href');
  const s = document.createElement('script');
  s.src = src + '/app.js';
  document.body.append(s, base);
}
