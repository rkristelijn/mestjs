// catalogue D01-042, bad form. INTENTIONAL (CWE-88): a ref from the query is read as an option.
import { execFileSync } from 'node:child_process';

export function history(req, res) {
  res.send(execFileSync('git', ['log', '--oneline', req.query.ref], { cwd: '/srv/repos/app' }));
}
