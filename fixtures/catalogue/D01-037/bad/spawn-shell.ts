// catalogue D01-037, bad form. INTENTIONAL (CWE-78): spawn with shell enabled.
import { spawn } from 'child_process';

export function listDir(dir: string) {
  return spawn('ls', ['-l', dir], { shell: true });
}
