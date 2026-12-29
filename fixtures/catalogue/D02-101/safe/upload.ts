// catalogue D02-101, safe form: magic bytes are read with file-type after upload.
import { fileTypeFromFile } from 'file-type';

export async function check(path: string): Promise<boolean> {
  const t = await fileTypeFromFile(path);
  return t?.mime === 'image/png' && true;
}
