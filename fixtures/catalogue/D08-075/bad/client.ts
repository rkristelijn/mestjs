// catalogue D08-075, bad form. INTENTIONAL (CWE-598): token placed in request URL.
export async function load(token: string) {
  return fetch(`https://api.example.invalid/data?token=${token}`);
}
