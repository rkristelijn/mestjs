// catalogue D09-022, bad form. INTENTIONAL (CWE-693): CSP only has script-src.
export function setCsp(res: { setHeader(k: string, v: string): void }) {
  res.setHeader('Content-Security-Policy', "script-src 'self' https://cdn.example.invalid");
}
