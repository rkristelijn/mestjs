// catalogue D06-090, bad form. INTENTIONAL (CWE-347): key fetched from jku in token header.
import jwt from 'jsonwebtoken';
export async function check(t: string) {
  const h = (jwt.decode(t, { complete: true }) as any).header;
  const jwks = await (await fetch(h.jku)).json();
  return jwt.verify(t, toPem(jwks.keys[0]));
}
