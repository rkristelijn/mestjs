// catalogue D01-090, safe form: HMAC verified before JSON.parse.
import crypto from 'crypto';

export function load(value: string, mac: string) {
  const expected = crypto.createHmac('sha256', process.env.COOKIE_KEY!).update(value).digest();
  const given = Buffer.from(mac, 'hex');
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) return null;
  return JSON.parse(Buffer.from(value, 'base64').toString());
}
