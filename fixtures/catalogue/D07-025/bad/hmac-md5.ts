// catalogue D07-025, bad form. INTENTIONAL (CWE-328): HMAC-MD5 for a webhook signature.
import crypto from 'node:crypto';
export const sign = (body: string, key: string) => crypto.createHmac('md5', key).update(body).digest('hex');
