// catalogue D01-042, safe form (near miss): the request value comes after --, so git reads it as a path.
import { execFileSync } from 'node:child_process';

export function history(req, res) {
  res.send(execFileSync('git', ['log', '--oneline', '--', req.query.path], { cwd: '/srv/repos/app' }));
}
