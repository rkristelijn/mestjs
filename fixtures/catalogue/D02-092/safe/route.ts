// catalogue D02-092, safe form: request json validated with safeParse.
import { z } from 'zod';
import { db } from '@/lib/db';

const Order = z.object({ sku: z.string(), qty: z.number().int().min(1).max(10) });
export async function POST(request: Request) {
  const parsed = Order.safeParse(await request.json());
  if (!parsed.success) return Response.json({ ok: false }, { status: 400 });
  await db.order.create({ data: parsed.data });
  return Response.json({ ok: true });
}
