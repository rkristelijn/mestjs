// catalogue D02-013, safe form: entries listed and validated before any extraction.
import AdmZip from 'adm-zip';
import path from 'path';
export function extract(file: string, dest: string) {
  const zip = new AdmZip(file);
  const root = path.resolve(dest);
  for (const e of zip.getEntries()) {
    if (!path.resolve(root, e.entryName).startsWith(root + path.sep)) throw new Error('bad entry');
  }
  zip.extractAllTo(root, true);
}
