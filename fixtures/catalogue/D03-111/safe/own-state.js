// catalogue D03-111, safe form: config held in a module constant, no global reads.
const cfg = Object.freeze({ apiBase: 'https://example.invalid' });
export function apiBase() {
  return cfg.apiBase;
}
