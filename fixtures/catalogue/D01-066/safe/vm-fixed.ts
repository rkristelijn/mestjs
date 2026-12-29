// catalogue D01-066, safe form: context built field by field.
import vm from 'vm';

export function run(req: any) {
  const context = vm.createContext({ x: Number(req.query.x) });
  return vm.runInContext('x + 1', context);
}
