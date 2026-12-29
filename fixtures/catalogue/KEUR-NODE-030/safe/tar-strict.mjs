// catalogue KEUR-NODE-030, safe form: preservePaths stays off, only files and dirs are accepted.
import * as tar from 'tar';

export function restore(file) {
  return tar.x({
    file,
    cwd: '/srv/restore',
    preservePaths: false,
    filter: (_p, e) => e.type === 'File' || e.type === 'Directory',
  });
}
