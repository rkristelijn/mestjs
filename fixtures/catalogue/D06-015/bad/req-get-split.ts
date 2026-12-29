// catalogue D06-015, bad form. INTENTIONAL (CWE-348): first hop of the raw header as client IP.
export function clientIp(req): string {
  const fwd = (req.get('x-forwarded-for') as string | undefined)?.split(',')[0];
  return (fwd ?? req.socket.remoteAddress).trim();
}
