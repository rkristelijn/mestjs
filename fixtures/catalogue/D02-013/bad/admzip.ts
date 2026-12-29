// catalogue D02-013, bad form. INTENTIONAL (CWE-22): extractAllTo with vulnerable adm-zip.
import AdmZip from 'adm-zip';
export function extract(file: string, dest: string) {
  new AdmZip(file).extractAllTo(dest, true);
}
