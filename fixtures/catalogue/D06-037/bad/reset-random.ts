// catalogue D06-037, bad form. INTENTIONAL (CWE-640): Math.random token, stored plain, no expiry.
export async function createReset(userId: string) {
  const token = Math.random().toString(36).slice(2);
  await db.resets.insert({ userId, token });
  return token;
}
