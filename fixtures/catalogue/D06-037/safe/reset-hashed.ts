// catalogue D06-037, safe form: random token, hashed at rest, expiry and single use.
import { randomBytes, createHash } from 'node:crypto';
export async function createReset(userId: string) {
  const token = randomBytes(32).toString('hex');
  const hash = createHash('sha256').update(token).digest('hex');
  await db.resets.insert({ userId, hash, expiresAt: Date.now() + 900_000, usedAt: null });
  return token;
}
