// catalogue D08-073, bad form. INTENTIONAL (CWE-312): personal data in a signed, readable payload.
import { SignJWT } from 'jose';
export const issue = (key: Uint8Array, u: { id: string; ssn: string; phone: string }) =>
  new SignJWT({ sub: u.id, ssn: u.ssn, phone: u.phone }).setProtectedHeader({ alg: 'HS256' }).setExpirationTime('15m').sign(key);
