// catalogue D08-077, bad form. INTENTIONAL (CWE-319): sensitive call over plain http.
export async function sync(token: string) {
  return fetch('http://api.example.invalid/sync', {
    headers: { Authorization: `Bearer ${token}` },
  });
}
