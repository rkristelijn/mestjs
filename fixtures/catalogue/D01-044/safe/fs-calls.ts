// catalogue D01-044, safe form: fs functions instead of a shell.
import { mkdir, rm, readFile } from 'fs/promises';

export async function prepare(dir: string) {
  await mkdir(dir, { recursive: true });
  await rm(dir + '/old', { recursive: true, force: true });
  return readFile(dir + '/config.json', 'utf8');
}
