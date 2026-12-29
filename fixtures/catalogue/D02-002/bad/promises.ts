// catalogue D02-002, bad form. INTENTIONAL (CWE-22): function parameter used as file name.
import { appendFile, chmod } from 'fs/promises';
export async function log(name: string, line: string) {
  await appendFile(name, line);
  await chmod(name, 0o600);
}
