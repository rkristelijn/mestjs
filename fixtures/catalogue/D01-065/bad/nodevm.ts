// catalogue D01-065, bad form. INTENTIONAL (CWE-94): NodeVM and VMScript.
import { NodeVM, VMScript } from 'vm2';

export function exec(req: any) {
  const script = new VMScript(req.query.src);
  return new NodeVM({ sandbox: {} }).run(script);
}
