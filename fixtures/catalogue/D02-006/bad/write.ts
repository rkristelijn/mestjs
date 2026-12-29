// catalogue D02-006, bad form. INTENTIONAL (CWE-22): path.join with client file name.
import fs from 'fs';
import path from 'path';
export function save(uploadDir: string, file: Express.Multer.File) {
  fs.writeFileSync(path.join(uploadDir, file.originalname), file.buffer);
}
