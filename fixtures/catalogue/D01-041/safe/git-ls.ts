// catalogue D01-041, safe form: validated value placed after --.
import { execFile } from 'child_process';

export function remote(req: any, cb: (e: unknown, o: string) => void) {
  const repo = String(req.query.repo);
  if (repo.startsWith('-') || !/^https:\/\/[\w.\/-]+$/.test(repo)) throw new Error('bad repo');
  execFile('git', ['ls-remote', '--', repo], cb);
}
