// catalogue D10-051, bad form. INTENTIONAL (CWE-732): upload directory created world-writable.
import fs from 'node:fs';

fs.mkdirSync('/var/app/uploads', { recursive: true, mode: 0o777 });
export function save(name: string, data: Buffer) {
  fs.writeFileSync(`/var/app/uploads/${name}`, data, { mode: 0o666 });
}
