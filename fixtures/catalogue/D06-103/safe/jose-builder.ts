// catalogue D06-103, safe form: jose SignJWT builder with chosen claims.
import { SignJWT } from 'jose';
export function issue(userId: string, key: Uint8Array) {
  return new SignJWT({ sub: userId }).setProtectedHeader({ alg: 'HS256' }).setExpirationTime('15m').sign(key);
}
