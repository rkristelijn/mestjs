// catalogue D04-075, safe near miss: a scope filter, not an authorization default.
export function inScope(run: { repoScope?: string }) {
  if (!run.repoScope) return true;
  return run.repoScope === 'all';
}
