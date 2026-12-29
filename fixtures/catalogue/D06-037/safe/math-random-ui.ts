// catalogue D06-037, safe form: Math.random only for a UI jitter, not a token.
export function retryDelay(attempt: number) {
  const jitter = Math.random() * 100;
  return 2 ** attempt * 100 + jitter;
}
