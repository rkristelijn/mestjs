// catalogue D06-107, bad form. INTENTIONAL (CWE-345): id_token verified without iss, aud, nonce.
import { jwtVerify } from 'jose';
export async function check(id_token: string, key: Uint8Array) {
  return jwtVerify(id_token, key);
}
