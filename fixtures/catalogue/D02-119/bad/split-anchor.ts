// catalogue D02-119, bad form. INTENTIONAL (CWE-185): alternation splits the anchors.
export const isRole = (s: string) => /^admin|user$/.test(s);
export const isExt = (s: string) => /png|jpg/.test(s);
