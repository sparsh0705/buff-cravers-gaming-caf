import type { MenuItem } from "./menu-data";

export interface CartSelections {
  pizza1?: string;
  pizza2?: string;
  drink1?: string;
  drink2?: string;
}

export interface CartLine {
  id: string;
  qty: number;
  lineId?: string;
  selections?: CartSelections;
}

export const MAX_QTY_PER_ITEM = 20;

function sameSelections(a?: CartSelections, b?: CartSelections) {
  return JSON.stringify(a ?? {}) === JSON.stringify(b ?? {});
}

export function addLine(lines: CartLine[], id: string, qty = 1, selections?: CartSelections): CartLine[] {
  const existing = lines.find((l) => l.id === id && sameSelections(l.selections, selections));
  if (existing) {
    const key = existing.lineId ?? existing.id;
    return lines.map((l) => (l.lineId ?? l.id) === key ? { ...l, qty: Math.min(MAX_QTY_PER_ITEM, l.qty + qty) } : l);
  }
  const lineId = selections ? `${id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}` : id;
  return [...lines, { id, lineId, selections, qty: Math.min(MAX_QTY_PER_ITEM, Math.max(1, qty)) }];
}

export function setLineQty(lines: CartLine[], lineId: string, qty: number): CartLine[] {
  if (qty <= 0) return removeLine(lines, lineId);
  return lines.map((l) => (l.lineId ?? l.id) === lineId ? { ...l, qty: Math.min(MAX_QTY_PER_ITEM, qty) } : l);
}

export function removeLine(lines: CartLine[], lineId: string): CartLine[] {
  return lines.filter((l) => (l.lineId ?? l.id) !== lineId);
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
