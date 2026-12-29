// catalogue D01-065, safe form: no vm2, named only in a comment.
// VMScript and NodeVM were removed; rules are plain data now.
export function exec(req: any) {
  return JSON.parse(String(req.query.rule));
}
