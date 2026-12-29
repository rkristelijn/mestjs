// catalogue KEUR-NODE-030, bad form. INTENTIONAL (CWE-22): preservePaths keeps ../ and absolute names.
import * as tar from 'tar';

export function restore(file) {
  return tar.x({ file, cwd: '/srv/restore', preservePaths: true, filter: () => true });
}
