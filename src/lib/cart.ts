import type { MenuItem } from "./menu-data";

export interface CartLine {
  id: string;
  qty: number;
}

export const MAX_QTY_PER_ITEM = 20;

export function addLine(lines: CartLine[], id: string, qty = 1): CartLine[] {
  const existing = lines.find((l) => l.id === id);
  if (existing) {
    return lines.map((l) =>
      l.id === id ? { ...l, qty: Math.min(MAX_QTY_PER_ITEM, l.qty + qty) } : l,
    );
  }
  return [...lines, { id, qty: Math.min(MAX_QTY_PER_ITEM, Math.max(1, qty)) }];
}

export function setLineQty(lines: CartLine[], id: string, qty: number): CartLine[] {
  if (qty <= 0) return removeLine(lines, id);
  return lines.map((l) => (l.id === id ? { ...l, qty: Math.min(MAX_QTY_PER_ITEM, qty) } : l));
}

export function removeLine(lines: CartLine[], id: string): CartLine[] {
  return lines.filter((l) => l.id !== id);
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.qty, 0);
}

export function cartSubtotal(lines: CartLine[], items: MenuItem[]): number {
  return lines.reduce((sum, l) => {
    const item = items.find((i) => i.id === l.id);
    return item ? sum + item.price * l.qty : sum;
  }, 0);
}
