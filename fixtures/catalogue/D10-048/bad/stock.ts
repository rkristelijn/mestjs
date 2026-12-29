// catalogue D10-048, bad form. INTENTIONAL (CWE-362): stock read then written back, lost updates.
export async function buy(id: string, qty: number) {
  const item = await repo.findOneBy({ id });
  if (item.stock < qty) throw new Error('sold out');
  item.stock = item.stock - qty;
  await repo.save(item);
}
