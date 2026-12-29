// catalogue D07-038, safe form: node:crypto AES-GCM with random IV.
import { createCipheriv, randomBytes } from 'node:crypto';

export function encrypt(data: Buffer, key: Buffer) {
  const iv = randomBytes(12);
  const c = createCipheriv('aes-256-gcm', key, iv);
  return { iv, body: Buffer.concat([c.update(data), c.final()]), tag: c.getAuthTag() };
}
