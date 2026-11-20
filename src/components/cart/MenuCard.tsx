import { Leaf, Plus } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { formatINR, type MenuItem } from "@/lib/menu-data";
import { cn } from "@/lib/utils";

import { useCart } from "./cart-context";
import { QtyStepper } from "./QtyStepper";

export function MenuCard({ item, headingLevel = "h3", className }: { item: MenuItem; headingLevel?: "h2" | "h3"; className?: string }) {
  const { add, qtyOf, setQty, setOpen } = useCart();
  const qty = qtyOf(item.id);
  const Heading = headingLevel;

  return (
    <article
      className={cn(
        "lift group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card hover:border-primary/50",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          width={720}
          height={540}
          className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {item.tag && (
            <span className="rounded-full bg-background/85 px-2.5 py-1 font-display text-[0.7rem] font-bold uppercase tracking-[0.14em] text-primary-soft backdrop-blur">
              {item.tag}
            </span>
          )}
          {item.veg && (
            <span className="inline-flex items-center gap-1 rounded-full bg-background/85 px-2.5 py-1 text-xs font-semibold text-success backdrop-blur">
              <Leaf aria-hidden="true" className="h-3 w-3" />
              Veg
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <Heading className="text-xl leading-tight">{item.name}</Heading>
          <p className="shrink-0 font-display text-xl font-bold text-accent">{formatINR(item.price)}</p>
        </div>
        <p className="mt-2 flex-1 text-muted-foreground">{item.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          {qty > 0 ? (
            <>
              <QtyStepper qty={qty} onChange={(q) => setQty(item.id, q)} itemName={item.name} />
              <Button variant="quiet" size="sm" onClick={() => setOpen(true)}>
                View order
              </Button>
            </>
          ) : (
            <Button
              variant="line"
              size="lg"
              className="w-full"
              onClick={() => {
                add(item.id);
                toast.success(`${item.name} added`, {
                  action: { label: "View order", onClick: () => setOpen(true) },
                });
              }}
              aria-label={`Add ${item.name} to order, ${formatINR(item.price)}`}
            >
              <Plus aria-hidden="true" />
              Add
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
