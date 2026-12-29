// catalogue BE-SEC-034, safe form (near miss): one quantifier per group, a group repeated a fixed number of times.
export function isSkuList(input: string): boolean {
  return /^[A-Z0-9]+;$/.test(input) || /^([A-Z]{3}-)\d{4}$/.test(input);
}
