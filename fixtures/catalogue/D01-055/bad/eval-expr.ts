// catalogue D01-055, bad form. INTENTIONAL (CWE-95): eval of a built expression.
export function run(name: string, arg: string) {
  return eval(name + '(' + arg + ')');
}
export const alias = (code: string) => eval(`${code};`);
