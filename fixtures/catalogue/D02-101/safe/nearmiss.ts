// catalogue D02-101, safe form: mimetype logged, magic bytes decide.
import { fileTypeFromBuffer } from 'file-type';

export async function accept(file: Express.Multer.File) {
  console.log('client says', file.mimetype);
  const t = await fileTypeFromBuffer(file.buffer);
  return t !== undefined && ['image/png', 'image/jpeg'].includes(t.mime);
}
