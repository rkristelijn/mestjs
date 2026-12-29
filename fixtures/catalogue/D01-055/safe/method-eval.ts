// catalogue D01-055, safe form: methods named eval on other objects, not the global eval.
import Redis from 'ioredis';

export async function runScript(redis: Redis, script: string, key: string) {
  return redis.eval(script, 1, key);
}
export const evalInPage = (page: { eval: (s: string) => unknown }, s: string) => page.eval(s);
