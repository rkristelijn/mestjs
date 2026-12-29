// catalogue D01-061, bad form. INTENTIONAL (CWE-94): handler by variable key.
const handlers: Record<string, (a: string) => void> = { a: () => {}, b: () => {} };

export function dispatch(req: any) {
  const fn = handlers[req.body.name];
  return fn.call(null, req.body.arg);
}
