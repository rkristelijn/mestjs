// catalogue D01-038, bad form. INTENTIONAL (CWE-78): non-literal command.
import * as sh from 'shelljs';

export function run(cmd: string) {
  const full = `git ${cmd}`;
  return sh.exec(full).stdout;
}
