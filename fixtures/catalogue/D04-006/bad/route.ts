// catalogue D04-006, bad form. INTENTIONAL (CWE-352): db write in GET handler.
import { db } from '@/lib/db';

export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get('id');
  await db.post.delete({ where: { id: String(id) } });
  return Response.json({ ok: true });
}
