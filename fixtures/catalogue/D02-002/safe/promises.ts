// catalogue D02-002, safe form: literal paths, parameter only used as content.
import { appendFile, chmod } from 'fs/promises';
export async function log(line: string) {
  await appendFile('/var/log/app.log', line);
  await chmod('/var/log/app.log', 0o600);
}
