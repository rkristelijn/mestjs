// catalogue D09-018, safe form: CSP3 strict-dynamic with a nonce; 'unsafe-inline' is only a fallback for old browsers and is ignored.
export const csp = (nonce: string) => `script-src 'nonce-${nonce}' 'strict-dynamic' 'unsafe-inline' https:; object-src 'none'; base-uri 'none'`;
