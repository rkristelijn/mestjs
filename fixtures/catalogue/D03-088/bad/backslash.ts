// catalogue D03-088, bad form. INTENTIONAL (CWE-79): escape char not escaped itself.
export const quote = (s: string): string => s.replace(/'/g, "\\'");
export const js = (s: string): string =>
  `'${s.replace("'", "\\'")}'`;
