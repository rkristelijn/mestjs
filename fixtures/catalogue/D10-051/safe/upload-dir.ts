// catalogue D10-051, safe form: upload directory and files owner-only or group-readable.
import fs from 'node:fs';

fs.mkdirSync('/var/app/uploads', { recursive: true, mode: 0o750 });
export function save(name: string, data: Buffer) {
  fs.writeFileSync(`/var/app/uploads/${name}`, data, { mode: 0o640 });
}
