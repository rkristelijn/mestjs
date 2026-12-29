// catalogue D02-062, safe form: literal format, user value only as an argument.
export function warn(user: string, detail: string) {
  console.warn('login failed for %s: %s', user, detail);
}
