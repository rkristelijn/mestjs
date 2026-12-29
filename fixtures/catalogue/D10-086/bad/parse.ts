// catalogue D10-086, bad form. INTENTIONAL (CWE-20): assertion on JSON.parse result, no validation.
interface Order { id: string; qty: number }

export function read(raw: string) {
  const order = JSON.parse(raw) as Order;
  return order.qty * 2;
}
