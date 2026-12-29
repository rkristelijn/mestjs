// catalogue D06-094, safe form: jose jwtVerify with issuer and audience.
import { jwtVerify } from 'jose';
export async function check(token: string, key: Uint8Array) {
  const { payload } = await jwtVerify(token, key, {
    algorithms: ['HS256'],
    issuer: 'https://auth.example.invalid',
    audience: 'api',
  });
  return payload;
}
