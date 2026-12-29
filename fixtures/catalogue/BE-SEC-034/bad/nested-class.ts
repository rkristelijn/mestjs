// catalogue BE-SEC-034, bad form. INTENTIONAL (CWE-1333): nested quantifier on a character class.
export function isSkuList(input: string): boolean {
  return /^([A-Z0-9]+)+;$/.test(input);
}
