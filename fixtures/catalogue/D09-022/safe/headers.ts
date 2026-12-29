// catalogue D09-022, safe form: default-src, frame-ancestors, form-action set.
export function setCsp(res: { setHeader(k: string, v: string): void }) {
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; frame-ancestors 'none'; form-action 'self'",
  );
}
