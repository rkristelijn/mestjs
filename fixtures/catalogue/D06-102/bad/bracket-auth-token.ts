// catalogue D06-102, bad form. INTENTIONAL (CWE-922): bearer token kept in localStorage.
export function remember(jwtValue: string) {
  localStorage.setItem('authToken', jwtValue);
  sessionStorage['accessToken'] = jwtValue;
}
