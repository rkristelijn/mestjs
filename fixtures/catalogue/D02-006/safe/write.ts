// catalogue D02-006, safe form: client name only stored as metadata, never in the path.
import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
export function save(uploadDir: string, file: Express.Multer.File) {
  const id = randomUUID();
  db.insert({ id, label: file.originalname });
  fs.writeFileSync(path.join(uploadDir, id), file.buffer);
}
