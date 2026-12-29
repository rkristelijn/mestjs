// catalogue D07-030, safe form: random 16-byte IV per message.
import { createCipheriv, randomBytes } from 'node:crypto';

export function enc(key: Buffer, data: Buffer) {
  const iv = randomBytes(16);
  return { iv, body: createCipheriv('aes-256-cbc', key, iv).update(data) };
}
