// catalogue D09-026, safe form: nonce per request, constant is only the size.
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

const NONCE_LENGTH_NOTE = 'nonce is generated inside the handler';

export function middleware(req: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const res = NextResponse.next();
  res.headers.set('Content-Security-Policy', `script-src 'nonce-${nonce}'`);
  return res;
}
