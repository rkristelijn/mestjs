// catalogue D01-041, bad form. INTENTIONAL (CWE-88): value may start with a dash.
import { execFile } from 'child_process';

export function remote(req: any, cb: (e: unknown, o: string) => void) {
  execFile('git', ['ls-remote', req.query.repo], cb);
}
