// catalogue D01-037, safe form: spawn without a shell, args as array.
import { spawn } from 'child_process';

export function listDir(dir: string) {
  return spawn('ls', ['-l', dir], { shell: false });
}
