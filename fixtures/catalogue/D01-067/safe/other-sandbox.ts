// catalogue D01-067, safe form: a sandbox object of our own runner, not the sandbox npm package.
import type { Sandbox } from './runner';

export function lint(sandbox: Sandbox, command: string) {
  return sandbox.run(command, { timeoutMs: 30_000 });
}
