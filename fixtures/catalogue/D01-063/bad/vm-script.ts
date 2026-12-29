// catalogue D01-063, bad form. INTENTIONAL (CWE-94): destructured vm import.
import { Script, compileFunction } from 'vm';

export const handler = async (event: any) => {
  const s = new Script(event.body);
  const f = compileFunction(event.code, ['x']);
  return [s.runInThisContext(), f(1)];
};
