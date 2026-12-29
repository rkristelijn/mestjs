// catalogue D01-044, bad form. INTENTIONAL (CWE-78): shell used for mkdir and rm.
import { exec } from 'child_process';

export function prepare(dir: string) {
  exec('mkdir -p ' + dir);
  exec('rm -rf ' + dir + '/old');
}
