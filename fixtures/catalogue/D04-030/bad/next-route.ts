// catalogue D04-030, bad form. INTENTIONAL (CWE-601): Next.js route redirects to the next parameter.
import { NextResponse, type NextRequest } from 'next/server';
export const GET = (req: NextRequest) => NextResponse.redirect(new URL(req.nextUrl.searchParams.get('next')!, req.url));
