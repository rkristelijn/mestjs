// catalogue D06-094, bad form. INTENTIONAL (CWE-345): jose jwtVerify without issuer or audience.
import { jwtVerify } from 'jose';
export async function check(token: string, key: Uint8Array) {
  const { payload } = await jwtVerify(token, key, { algorithms: ['HS256'] });
  return payload;
}
