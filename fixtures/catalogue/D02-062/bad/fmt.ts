// catalogue D02-062, bad form. INTENTIONAL (CWE-134): template literal as console format.
export function warn(user: string, detail: string) {
  console.warn(`login failed for ${user}: %s`, detail);
}
