// catalogue D07-026, bad form. INTENTIONAL (CWE-327): DES and ECB ciphers.
import { createCipheriv } from 'node:crypto';

export const a = (k: Buffer, iv: Buffer) => createCipheriv('des-ede3', k, iv);
export const b = (k: Buffer) => createCipheriv('aes-128-ecb', k, null);
