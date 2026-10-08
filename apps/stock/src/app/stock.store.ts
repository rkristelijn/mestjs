// stock.store.ts — in-memory stock/inventory store
// Simulates a warehouse inventory for the mestjs demo shop.

export interface StockItem {
  sku: string;
  name: string;
  quantity: number;
  reserved: number;
  warehouseId: string;
}

const store: StockItem[] = [
  { sku: 'ITEM-001', name: 'Widget A',      quantity: 120, reserved: 10, warehouseId: 'WH-NL' },
  { sku: 'ITEM-002', name: 'Widget B',      quantity:   5, reserved:  5, warehouseId: 'WH-NL' },
  { sku: 'ITEM-003', name: 'Gadget Pro',    quantity:  42, reserved:  0, warehouseId: 'WH-DE' },
  { sku: 'ITEM-004', name: 'Doohickey',     quantity:   0, reserved:  0, warehouseId: 'WH-NL' },
  { sku: 'ITEM-005', name: 'Thingamajig',   quantity: 300, reserved: 20, warehouseId: 'WH-DE' },
];

export function getAll(): StockItem[] {
  return store;
}

export function getBySku(sku: string): StockItem | undefined {
  return store.find((s) => s.sku === sku);
}

export function getAvailable(sku: string): number {
  const item = getBySku(sku);
  if (!item) return 0;
  return Math.max(0, item.quantity - item.reserved);
}

export function updateQuantity(sku: string, delta: number): StockItem | undefined {
  const item = getBySku(sku);
  if (!item) return undefined;
  item.quantity = Math.max(0, item.quantity + delta);
  return item;
}
