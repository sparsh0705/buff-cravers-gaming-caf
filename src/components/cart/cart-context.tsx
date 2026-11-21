import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { addLine, cartCount, cartSubtotal, removeLine, setLineQty, type CartLine, type CartSelections } from "@/lib/cart";
import { MENU_ITEMS } from "@/lib/menu-data";
import type { OrderMethod } from "@/lib/validation";

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (id: string, selections?: CartSelections) => void;
  setQty: (lineId: string, qty: number) => void;
  remove: (lineId: string) => void;
  clear: () => void;
  qtyOf: (id: string) => number;
  open: boolean;
  setOpen: (open: boolean) => void;
  method: OrderMethod;
  setMethod: (m: OrderMethod) => void;
  station: string;
  setStation: (s: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "buffcravers-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [open, setOpen] = useState(false);
  const [method, setMethod] = useState<OrderMethod>("counter");
  const [station, setStation] = useState("");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          setLines(
            parsed.filter(
              (l): l is CartLine =>
                typeof l === "object" &&
                l !== null &&
                typeof (l as CartLine).id === "string" &&
                typeof (l as CartLine).qty === "number" &&
                MENU_ITEMS.some((i) => i.id === (l as CartLine).id),
            ),
          );
        }
      }
    } catch {
      /* ignore corrupt storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  const add = useCallback((id: string, selections?: CartSelections) => setLines((l) => addLine(l, id, 1, selections)), []);
  const setQty = useCallback((lineId: string, qty: number) => setLines((l) => setLineQty(l, lineId, qty)), []);
  const remove = useCallback((lineId: string) => setLines((l) => removeLine(l, lineId)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: cartCount(lines),
      subtotal: cartSubtotal(lines, MENU_ITEMS),
      add,
      setQty,
      remove,
      clear,
      qtyOf: (id) => lines.filter((l) => l.id === id).reduce((sum, l) => sum + l.qty, 0),
      open,
      setOpen,
      method,
      setMethod,
      station,
      setStation,
    }),
    [lines, add, setQty, remove, clear, open, method, station],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
