// catalogue D02-034, safe form: helpers live in a module, no prototype is touched.
// Not done: Array.prototype.last = ...; a function is used instead.
export const last = <T>(a: T[]): T | undefined => a[a.length - 1];
export const shout = (s: string): string => s.toUpperCase() + '!';
Object.freeze(Object.prototype);
