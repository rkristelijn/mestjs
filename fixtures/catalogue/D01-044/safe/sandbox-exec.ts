// catalogue D01-044, safe form: exec of a remote sandbox API, no local shell involved.
import type { Box } from './box';

export async function lockfile(box: Box) {
  return box.exec('cat pnpm-lock.yaml', 60_000);
}
