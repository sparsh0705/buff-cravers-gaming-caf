import { Drumstick, Leaf, Plus, Settings2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MENU_ITEMS, formatINR, type MenuItem } from "@/lib/menu-data";
import { cn } from "@/lib/utils";

import { useCart } from "./cart-context";
import { QtyStepper } from "./QtyStepper";

const CUSTOM_COMBOS = new Set(["squad-pizza-box", "duo-snack-pack"]);
const pizzas = MENU_ITEMS.filter((i) => i.category === "pizza");
const drinks = MENU_ITEMS.filter((i) => i.category === "drinks" || i.category === "coffee");

export function MenuCard({ item, headingLevel = "h3", className }: { item: MenuItem; headingLevel?: "h2" | "h3"; className?: string }) {
  const { add, qtyOf, setQty, setOpen } = useCart();
  const qty = qtyOf(item.id);
  const Heading = headingLevel;
  const customizable = CUSTOM_COMBOS.has(item.id);
  const [customOpen, setCustomOpen] = useState(false);
  const [pizza1, setPizza1] = useState(pizzas[0]?.id ?? "");
  const [pizza2, setPizza2] = useState(pizzas[1]?.id ?? pizzas[0]?.id ?? "");
  const [drink1, setDrink1] = useState(drinks[0]?.id ?? "");
  const [drink2, setDrink2] = useState(drinks[1]?.id ?? drinks[0]?.id ?? "");

  const addCustomized = () => {
    if (item.id === "squad-pizza-box") add(item.id, { pizza1, pizza2 });
    else add(item.id, { drink1, drink2 });
    setCustomOpen(false);
    toast.success(`${item.name} customized and added`, { action: { label: "View order", onClick: () => setOpen(true) } });
  };

  return (
    <>
      <article className={cn("lift group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card hover:border-primary/50", className)}>
        <div className="relative aspect-[4/3] overflow-hidden bg-surface">
          <img src={item.image} alt={item.imageAlt} loading="lazy" width={720} height={540} className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]" />
          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            {item.tag && <span className="rounded-full bg-background/85 px-2.5 py-1 font-display text-[0.7rem] font-bold uppercase tracking-[0.14em] text-primary-soft backdrop-blur">{item.tag}</span>}
            {item.veg ? <span className="inline-flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 text-xs font-semibold text-success backdrop-blur"><Leaf aria-hidden="true" className="h-3 w-3" />Veg</span> : <span className="inline-flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 text-xs font-semibold text-destructive backdrop-blur"><Drumstick aria-hidden="true" className="h-3 w-3" />Non-Veg</span>}
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3"><Heading className="text-xl leading-tight">{item.name}</Heading><p className="shrink-0 font-display text-xl font-bold text-accent">{formatINR(item.price)}</p></div>
          <p className="mt-2 flex-1 text-muted-foreground">{item.description}</p>
          {item.allergens && item.allergens.length > 0 ? (
            <p className="mt-3 text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">Contains:</span> {item.allergens.join(" · ")}
            </p>
          ) : (
            <p className="mt-3 text-xs text-muted-foreground">No allergen tag is assigned from the ingredients explicitly listed in this prototype description.</p>
          )}
          <div className="mt-5 flex items-center justify-between gap-3">
            {customizable ? (
              <div className="flex w-full items-center gap-2">
                <Button variant="line" size="lg" className="flex-1" onClick={() => setCustomOpen(true)}><Settings2 aria-hidden="true" />{qty > 0 ? "Customize another" : "Customize & add"}</Button>
                {qty > 0 && <Button variant="quiet" size="sm" onClick={() => setOpen(true)}>{qty} in order</Button>}
              </div>
            ) : qty > 0 ? (
              <><QtyStepper qty={qty} onChange={(q) => setQty(item.id, q)} itemName={item.name} /><Button variant="quiet" size="sm" onClick={() => setOpen(true)}>View order</Button></>
            ) : (
              <Button variant="line" size="lg" className="w-full" onClick={() => { add(item.id); toast.success(`${item.name} added`, { action: { label: "View order", onClick: () => setOpen(true) } }); }} aria-label={`Add ${item.name} to order, ${formatINR(item.price)}`}><Plus aria-hidden="true" />Add</Button>
            )}
          </div>
        </div>
      </article>

      <Dialog open={customOpen} onOpenChange={setCustomOpen}>
        <DialogContent className="border-border bg-background sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl uppercase">Customize {item.name}</DialogTitle>
            <DialogDescription>{item.id === "squad-pizza-box" ? "Choose the two pizzas included in your Squad Pizza Box." : "Choose the two drinks included in your Duo Snack Pack."}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            {item.id === "squad-pizza-box" ? <>
              <Choice label="Pizza 1" value={pizza1} onChange={setPizza1} options={pizzas} />
              <Choice label="Pizza 2" value={pizza2} onChange={setPizza2} options={pizzas} />
              <p className="rounded-lg border border-border bg-card p-3 text-sm text-muted-foreground">Also includes Peri-Peri Wings + 4× Electric Lemonade.</p>
            </> : <>
              <Choice label="Drink 1" value={drink1} onChange={setDrink1} options={drinks} />
              <Choice label="Drink 2" value={drink2} onChange={setDrink2} options={drinks} />
              <p className="rounded-lg border border-border bg-card p-3 text-sm text-muted-foreground">Also includes GG Loaded Fries + Loaded Nachos.</p>
            </>}
          </div>
          <DialogFooter><Button variant="buff" size="lg" className="w-full" onClick={addCustomized}>Add customized combo · {formatINR(item.price)}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function Choice({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: MenuItem[] }) {
  return <label className="block"><span className="mb-2 block font-display text-sm font-bold uppercase tracking-wide">{label}</span><select value={value} onChange={(e) => onChange(e.target.value)} className="h-12 w-full rounded-md border border-border bg-card px-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{options.map((option) => <option key={option.id} value={option.id}>{option.name}</option>)}</select></label>;
}
