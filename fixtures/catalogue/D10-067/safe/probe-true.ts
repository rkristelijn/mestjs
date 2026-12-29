// catalogue D10-067, safe form: catch returns true in a plain probe helper that is not a guard or auth check.
export function isAlive(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

export function canParse(url: string): boolean {
  try {
    new URL(url);
  } catch {
    return true;
  }
  return false;
}
