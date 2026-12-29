// catalogue D04-006, safe form: GET reads, the write sits in POST.
import { db } from '@/lib/db';

export async function GET(req: Request) {
  const posts = await db.post.findMany();
  return Response.json(posts);
}

export async function POST(req: Request) {
  const { id } = await req.json();
  await db.post.delete({ where: { id } });
  return Response.json({ ok: true });
}
