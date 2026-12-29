// catalogue D01-062, bad form. INTENTIONAL (CWE-94): node:vm is not a security boundary.
import vm from 'node:vm';
export const evaluateRule = (code: string, input: unknown) => vm.runInNewContext(code, { input });
