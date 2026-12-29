// catalogue D10-049, safe form: open directly and handle the error.
import fs from 'node:fs';

export function load(path: string) {
  try {
    return fs.readFileSync(path, 'utf8');
  } catch (e: any) {
    if (e.code === 'ENOENT') return null;
    throw e;
  }
}
