// catalogue D07-025, safe form: MD5 only as a cache key (ETag), not for security.
import { createHash } from 'node:crypto';
export const etag = (body: string) => `"${createHash('md5').update(body).digest('base64')}"`;
