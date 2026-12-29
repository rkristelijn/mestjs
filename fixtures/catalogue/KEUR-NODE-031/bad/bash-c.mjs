// catalogue KEUR-NODE-031, bad form. INTENTIONAL (CWE-78): bash -c with a template literal command.
import { execFileSync } from 'node:child_process';

export function archive(dir) {
  return execFileSync('bash', ['-c', `tar czf /tmp/out.tgz ${dir}`]);
}
