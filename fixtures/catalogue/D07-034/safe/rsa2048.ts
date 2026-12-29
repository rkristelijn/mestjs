// catalogue D07-034, safe form: RSA key of 3072 bits.
import { generateKeyPairSync } from 'node:crypto';

export const keys = generateKeyPairSync('rsa', {
  modulusLength: 3072,
  publicKeyEncoding: { type: 'spki', format: 'pem' },
  privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
});
