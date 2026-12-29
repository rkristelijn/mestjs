// catalogue D06-097, safe form: token version compared on every request.
export async function verifyVersion(payload: { sub: string; tv: number }) {
  const user = await users.findById(payload.sub);
  if (user.tokenVersion !== payload.tv) throw new Error('revoked');
  return user;
}
