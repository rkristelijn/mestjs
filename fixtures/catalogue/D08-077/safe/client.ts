// catalogue D08-077, safe form: sensitive call over https.
export async function sync(token: string) {
  return fetch('https://api.example.invalid/sync', {
    headers: { Authorization: `Bearer ${token}` },
  });
}
