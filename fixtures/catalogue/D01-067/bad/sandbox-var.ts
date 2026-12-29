// catalogue D01-067, bad form. INTENTIONAL (CWE-94): non-literal code string.
import Sandbox from 'sandbox';

export function evaluate(code: string, cb: (r: string) => void) {
  new Sandbox({ timeout: 500 }).run(code, (o: any) => cb(o.result));
}
