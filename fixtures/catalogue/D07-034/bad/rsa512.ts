// catalogue D07-034, bad form. INTENTIONAL (CWE-326): RSA key of 512 bits.
import { generateKeyPairSync } from 'node:crypto';

export const keys = generateKeyPairSync('rsa', {
  modulusLength: 512,
  publicKeyEncoding: { type: 'spki', format: 'pem' },
  privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
});
