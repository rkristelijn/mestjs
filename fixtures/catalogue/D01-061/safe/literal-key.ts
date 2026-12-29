// catalogue D01-061, safe form: literal key and a loop callback.
const handlers: Record<string, (a: string) => void> = { a: () => {}, b: () => {} };

export function dispatch(arg: string) {
  handlers['a'](arg);
  ['a', 'b'].forEach((k) => handlers[k](arg));
}
