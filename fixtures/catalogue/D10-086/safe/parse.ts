// catalogue D10-086, safe form: JSON.parse result validated with a schema, no assertion.
import { z } from 'zod';

const Order = z.object({ id: z.string(), qty: z.number() });

export function read(raw: string) {
  const order = Order.parse(JSON.parse(raw));
  return order.qty * 2;
}
