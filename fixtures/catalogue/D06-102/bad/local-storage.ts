// catalogue D06-102, bad form. INTENTIONAL (CWE-922): tokens in localStorage.
export function saveTokens(t: { access: string; refresh: string }) {
  localStorage.setItem('access_token', t.access);
  localStorage.setItem('refresh_token', t.refresh);
}
