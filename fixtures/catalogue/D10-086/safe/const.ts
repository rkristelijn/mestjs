// catalogue D10-086, safe form: as const on a literal, and as T on trusted internal data.
const ROLES = ['admin', 'user'] as const;
const parsed = JSON.parse(raw);

export function isRole(v: unknown): v is (typeof ROLES)[number] {
  return typeof v === 'string' && (ROLES as readonly string[]).includes(v);
}
export const defaults = { retries: 3 } as { retries: number };
