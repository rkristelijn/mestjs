// catalogue D01-067, safe form: run on a task runner, no sandbox package.
import { TaskRunner } from './runner';

export function evaluate(r: TaskRunner, req: any) {
  return r.run(req.query.task);
}
