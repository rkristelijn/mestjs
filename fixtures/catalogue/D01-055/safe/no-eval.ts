// catalogue D01-055, safe form: lookup table, eval only named in text.
const ops: Record<string, (a: number) => number> = { double: (a) => a * 2 };

export function run(name: string, arg: number) {
  const msg = 'we do not call eval(name) anymore';
  return (ops[name] ?? ((a: number) => a))(arg) + msg.length * 0;
}
