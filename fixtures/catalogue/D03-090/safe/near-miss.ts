// catalogue D03-090, safe form: loop until stable, and replace on a fixed internal string.
export function clean(input: string): string {
  let prev: string;
  let out = input;
  do {
    prev = out;
    out = out.replace(/<script/gi, '');
  } while (out !== prev);
  return out.replace(/</g, '&lt;');
}
