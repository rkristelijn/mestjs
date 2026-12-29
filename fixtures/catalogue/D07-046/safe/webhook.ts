// catalogue D07-046, safe form: constant-time compare.
import { createHmac, timingSafeEqual } from 'node:crypto';
export const verify = (body: string, signature: string, key: string) => {
  const expected = Buffer.from(createHmac('sha256', key).update(body).digest('hex'));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
};
