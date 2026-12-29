// catalogue D02-092, bad form. INTENTIONAL (CWE-20): route handler reads json without parse.
import { db } from '@/lib/db';

export async function POST(request: Request) {
  const body = await request.json();
  await db.order.create({ data: body });
  return Response.json({ ok: true });
}
