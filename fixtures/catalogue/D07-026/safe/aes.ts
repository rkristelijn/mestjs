// catalogue D07-026, safe form: AES-GCM and RSA-OAEP with 2048 bits.
import { createCipheriv, generateKeyPairSync, constants, publicEncrypt } from 'node:crypto';

export const a = (k: Buffer, iv: Buffer) => createCipheriv('aes-256-gcm', k, iv);
const { publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
export const b = (buf: Buffer) => publicEncrypt({ key: publicKey, padding: constants.RSA_PKCS1_OAEP_PADDING }, buf);
