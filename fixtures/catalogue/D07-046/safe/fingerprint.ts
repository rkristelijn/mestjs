// catalogue D07-046, safe form: a stored change fingerprint and a secret's name, nothing secret compared.
type Seen = { signature: string };
type Registry = { secret: string; host: string };
export const changed = (seen: Seen | undefined, current: Seen) => seen?.signature !== current.signature;
export const hostsFor = (regs: Registry[], name: string) => regs.filter((r) => r.secret === name).map((r) => r.host);
