import { Minus, Plus } from "lucide-react";

import { MAX_QTY_PER_ITEM } from "@/lib/cart";
import { cn } from "@/lib/utils";

export function QtyStepper({
  qty,
  onChange,
  itemName,
  className,
}: {
  qty: number;
  onChange: (qty: number) => void;
  itemName: string;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={`Quantity of ${itemName}`}
      className={cn("inline-flex items-center rounded-md border border-border-strong bg-surface", className)}
    >
      <button
        type="button"
        onClick={() => onChange(qty - 1)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-l-md text-foreground hover:bg-card"
        aria-label={qty === 1 ? `Remove ${itemName}` : `Decrease ${itemName}`}
      >
        <Minus aria-hidden="true" className="h-4 w-4" />
      </button>
      <span className="min-w-8 text-center font-display text-base font-bold tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        onClick={() => onChange(qty + 1)}
        disabled={qty >= MAX_QTY_PER_ITEM}
        className="inline-flex h-11 w-11 items-center justify-center rounded-r-md text-foreground hover:bg-card disabled:opacity-40"
        aria-label={`Increase ${itemName}`}
      >
        <Plus aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>
  );
}
