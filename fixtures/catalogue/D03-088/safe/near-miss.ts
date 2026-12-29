// catalogue D03-088, safe form: backslash escaped first, multi-char search string is fine.
export const quote = (s: string): string =>
  s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
export const strip = (s: string): string => s.replace('<br>', '\n');
