// catalogue D10-049, bad form. INTENTIONAL (CWE-367): existence check, then read by the same name.
import fs from 'node:fs';

export function load(path: string) {
  if (fs.existsSync(path)) {
    return fs.readFileSync(path, 'utf8');
  }
  return null;
}
