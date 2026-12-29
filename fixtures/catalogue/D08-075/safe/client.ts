// catalogue D08-075, safe form: token sent in header, query holds a page number.
export async function load(token: string) {
  return fetch('https://api.example.invalid/data?page=2', {
    headers: { Authorization: `Bearer ${token}` },
  });
}
