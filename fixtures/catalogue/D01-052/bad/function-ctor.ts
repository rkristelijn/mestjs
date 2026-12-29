// catalogue D01-052, bad form. INTENTIONAL (CWE-95): Function constructor.
export function build(body: string) {
  const a = new Function(body);
  const b = Function('x', 'return ' + body);
  return [a, b];
}
