// catalogue D06-102, safe form: server sets HttpOnly cookie, browser stores nothing.
export async function login(body: string) {
  await fetch('/api/login', { method: 'POST', body, credentials: 'include' });
}
