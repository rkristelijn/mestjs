// catalogue D01-038, safe form: exec on another object, no shelljs import.
import { Queue } from './queue';

export function run(q: Queue, req: any) {
  return q.exec(req.query.job);
}
