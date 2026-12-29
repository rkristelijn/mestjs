// catalogue D07-030, bad form. INTENTIONAL (CWE-329): all-zero IV.
import { createCipheriv } from 'node:crypto';

export const enc = (key: Buffer, data: Buffer) =>
  createCipheriv('aes-256-cbc', key, Buffer.alloc(16)).update(data);
