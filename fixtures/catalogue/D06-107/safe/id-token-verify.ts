// catalogue D06-107, safe form: issuer and audience required, nonce compared.
import { jwtVerify } from 'jose';
export async function check(id_token: string, key: Uint8Array, nonce: string) {
  const { payload } = await jwtVerify(id_token, key, { issuer: 'https://idp.example.invalid', audience: 'app' });
  if (payload.nonce !== nonce) throw new Error('nonce');
  return payload;
}
