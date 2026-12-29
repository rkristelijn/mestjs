// catalogue D06-090, safe form: JWKS from a preconfigured URL.
import { createRemoteJWKSet, jwtVerify } from 'jose';
const jwks = createRemoteJWKSet(new URL('https://auth.example.invalid/.well-known/jwks.json'));
export const check = (t: string) => jwtVerify(t, jwks, { issuer: 'https://auth.example.invalid' });
