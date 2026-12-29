// catalogue KEUR-NODE-031, safe form (near miss): sh -c with a fixed literal command, and a
// config object whose shell field names a login shell for display only.
import { execFileSync } from 'node:child_process';

export const profile = { user: 'build', shellName: '/bin/zsh' };

export function diskFree() {
  return execFileSync('sh', ['-c', 'df -h /'], { encoding: 'utf8' });
}
