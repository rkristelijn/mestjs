// catalogue D07-006, safe form: MD5 for a file checksum, not for a password.
import { createHash } from 'node:crypto';

export function fileChecksum(data: Buffer) {
  return createHash('md5').update(data).digest('hex');
}
