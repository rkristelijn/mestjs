// catalogue D02-034, bad form. INTENTIONAL (CWE-1321): prototype assigned, nothing frozen.
declare global { interface Object { tryGet(k: string): unknown } }
Object.prototype.tryGet = function (k: string) {
  return (this as Record<string, unknown>)[k];
};
export {};
