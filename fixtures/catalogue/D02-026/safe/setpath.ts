// catalogue D02-026, safe form: keys checked against a block list while walking.
const BLOCK = new Set(['__proto__', 'constructor', 'prototype']);
export function setPath(obj: any, path: string, value: unknown) {
  const keys = path.split('.');
  if (keys.some((k) => BLOCK.has(k))) throw new Error('bad key');
  let cur = obj;
  for (const k of keys.slice(0, -1)) cur = cur[k] = cur[k] || {};
  cur[keys[keys.length - 1]] = value;
}
