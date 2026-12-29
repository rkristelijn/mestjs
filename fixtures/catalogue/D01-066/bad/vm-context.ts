// catalogue D01-066, bad form. INTENTIONAL (CWE-94): request value as context.
import vm from 'vm';

export function run(req: any) {
  const context = req.query.ctx;
  return vm.runInNewContext('x + 1', context);
}
