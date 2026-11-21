import { Link } from "@tanstack/react-router";
import { CheckCircle2, MapPin, ShoppingBag, Store, Trash2, X } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

import { FieldShell, TextAreaField, TextField, fieldInputClass, focusFirstError } from "@/components/site/FormField";
import { PrototypeNote } from "@/components/site/PrototypeNote";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { generateRef } from "@/lib/booking";
import { MENU_ITEMS, formatINR } from "@/lib/menu-data";
import { cn } from "@/lib/utils";
import { fieldErrors, normalizeStation, orderSchema, type OrderMethod } from "@/lib/validation";

import { useCart } from "./cart-context";
import { QtyStepper } from "./QtyStepper";

function selectionLabel(id?: string) {
  return id ? MENU_ITEMS.find((item) => item.id === id)?.name ?? id : "";
}

interface Confirmation {
  ref: string;
  method: OrderMethod;
  station: string;
  total: number;
  itemCount: number;
  name: string;
  gamingVoucher?: string;
  customizations: string[];
}

export function CartSheet() {
  const cart = useCart();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const parsed = orderSchema.safeParse({
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      method: cart.method,
      station: cart.method === "station" ? cart.station : undefined,
      notes: String(data.get("notes") ?? "") || undefined,
    });
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      focusFirstError(formRef.current, errs);
      return;
    }
    setErrors({});
    const includesRespawnCombo = cart.lines.some((line) => line.id === "respawn-combo" && line.qty > 0);
    setConfirmation({
      ref: generateRef("BO"),
      method: parsed.data.method,
      station: parsed.data.station ? normalizeStation(parsed.data.station) : "",
      total: cart.subtotal,
      itemCount: cart.count,
      name: parsed.data.name,
      gamingVoucher: includesRespawnCombo ? generateRef("GAME") : undefined,
      customizations: cart.lines.flatMap((line) => {
        if (!line.selections) return [];
        const item = MENU_ITEMS.find((i) => i.id === line.id);
        if (!item) return [];
        const choices = item.id === "squad-pizza-box"
          ? `Pizzas: ${selectionLabel(line.selections.pizza1)} + ${selectionLabel(line.selections.pizza2)}`
          : `Drinks: ${selectionLabel(line.selections.drink1)} + ${selectionLabel(line.selections.drink2)}`;
        return [`${item.name}${line.qty > 1 ? ` ×${line.qty}` : ""} — ${choices}`];
      }),
    });
    cart.clear();
  };

  const onOpenChange = (open: boolean) => {
    cart.setOpen(open);
    if (!open && confirmation) setConfirmation(null);
  };

  return (
    <Sheet open={cart.open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 border-l border-border bg-background p-0 sm:max-w-lg [&>button.absolute]:hidden"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <SheetTitle className="font-display text-2xl font-bold uppercase">Your order</SheetTitle>
            <SheetDescription className="text-sm text-muted-foreground">
              {confirmation ? "Order sent" : cart.count > 0 ? `${cart.count} item${cart.count === 1 ? "" : "s"}` : "Nothing here yet"}
            </SheetDescription>
          </div>
          <SheetClose
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border hover:bg-card"
            aria-label="Close order"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </SheetClose>
        </div>

        {confirmation ? (
          <div className="flex flex-1 flex-col overflow-y-auto px-5 py-8" role="status" aria-live="polite">
            <CheckCircle2 aria-hidden="true" className="h-12 w-12 text-success" />
            <p className="mt-5 eyebrow">Order {confirmation.ref}</p>
            <h2 className="mt-2 text-4xl">Buff incoming.</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              {confirmation.method === "station"
                ? `Thanks, ${confirmation.name}. We'll bring ${confirmation.itemCount} item${confirmation.itemCount === 1 ? "" : "s"} straight to station ${confirmation.station}. Keep gaming.`
                : `Thanks, ${confirmation.name}. We'll call your name at the counter when your ${confirmation.itemCount} item${confirmation.itemCount === 1 ? " is" : "s are"} ready.`}
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-border bg-card p-4">
                <dt className="text-sm text-muted-foreground">Method</dt>
                <dd className="mt-1 font-display font-bold uppercase">
                  {confirmation.method === "station" ? `Station ${confirmation.station}` : "Counter pick-up"}
                </dd>
              </div>
              <div className="rounded-lg border border-border bg-card p-4">
                <dt className="text-sm text-muted-foreground">Total</dt>
                <dd className="mt-1 font-display font-bold">{formatINR(confirmation.total)}</dd>
              </div>
            </dl>
            {confirmation.customizations.length > 0 && (
              <section className="mt-6 rounded-xl border border-border bg-card p-5" aria-labelledby="combo-choices-title">
                <h3 id="combo-choices-title" className="font-display text-lg font-bold uppercase">Your combo choices</h3>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {confirmation.customizations.map((choice) => <li key={choice}>{choice}</li>)}
                </ul>
              </section>
            )}
            {confirmation.gamingVoucher && (
              <section className="mt-6 rounded-xl border border-primary/60 bg-card p-5 shadow-glow-purple" aria-labelledby="gaming-voucher-title">
                <p className="eyebrow">Gaming buff unlocked</p>
                <h3 id="gaming-voucher-title" className="mt-2 font-display text-2xl font-bold uppercase">
                  1-hour gaming voucher
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Your Respawn Combo includes one 1-hour PC or console session. Use this prototype voucher at booking or at the counter.
                </p>
                <dl className="mt-4 rounded-lg border border-border bg-surface p-4">
                  <dt className="text-sm text-muted-foreground">Voucher code</dt>
                  <dd className="mt-1 font-display text-xl font-bold uppercase tracking-wider">{confirmation.gamingVoucher}</dd>
                </dl>
                <SheetClose asChild>
                  <Button asChild variant="buff" size="lg" className="mt-4 w-full">
                    <Link to="/book" search={{ duration: 1, voucher: confirmation.gamingVoucher }}>Book my included session</Link>
                  </Button>
                </SheetClose>
              </section>
            )}
            <PrototypeNote className="mt-6">
              This is a prototype order. Nothing was charged and no real kitchen received it. Gaming vouchers are simulated and have no cash value.
            </PrototypeNote>
            <div className="mt-auto pt-8">
              <Button variant="line" size="lg" className="w-full" onClick={() => onOpenChange(false)}>
                Back to the site
              </Button>
            </div>
          </div>
        ) : cart.lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag aria-hidden="true" className="h-12 w-12 text-muted-foreground" />
            <h2 className="mt-5 text-3xl">Running on empty.</h2>
            <p className="mt-3 max-w-xs text-muted-foreground">
              Add burgers, fries, shakes or coffee and we'll have them ready at the counter or at your station.
            </p>
            <SheetClose asChild>
              <Button asChild variant="buff" size="lg" className="mt-6">
                <Link to="/menu">Browse the menu</Link>
              </Button>
            </SheetClose>
          </div>
        ) : (
          <form ref={formRef} noValidate onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 space-y-8 overflow-y-auto px-5 py-6">
              <ul className="space-y-4" aria-label="Items in your order">
                {cart.lines.map((line) => {
                  const item = MENU_ITEMS.find((i) => i.id === line.id);
                  if (!item) return null;
                  return (
                    <li key={line.lineId ?? line.id} className="flex gap-4 rounded-lg border border-border bg-card p-3">
                      <img src={item.image} alt="" className="h-20 w-20 shrink-0 rounded-md object-cover" />
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-display font-bold uppercase leading-tight">{item.name}</p>
                            {line.selections && (
                              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                {item.id === "squad-pizza-box"
                                  ? `Pizzas: ${selectionLabel(line.selections.pizza1)} + ${selectionLabel(line.selections.pizza2)}`
                                  : `Drinks: ${selectionLabel(line.selections.drink1)} + ${selectionLabel(line.selections.drink2)}`}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => cart.remove(line.lineId ?? item.id)}
                            className="-mr-1 -mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-surface hover:text-destructive"
                            aria-label={`Remove ${item.name} from order`}
                          >
                            <Trash2 aria-hidden="true" className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                          <QtyStepper qty={line.qty} onChange={(q) => cart.setQty(line.lineId ?? item.id, q)} itemName={item.name} />
                          <p className="font-display font-bold tabular-nums">{formatINR(item.price * line.qty)}</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <fieldset>
                <legend className="font-display text-lg font-bold uppercase">How do you want it?</legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {(
                    [
                      { id: "counter", label: "Pick up at counter", Icon: Store, sub: "We'll call your name" },
                      { id: "station", label: "Bring to my station", Icon: MapPin, sub: "Don't leave the match" },
                    ] as const
                  ).map(({ id, label, Icon, sub }) => {
                    const selected = cart.method === id;
                    return (
                      <label
                        key={id}
                        className={cn(
                          "relative flex cursor-pointer items-start gap-3 rounded-lg border bg-card p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                          selected ? "border-primary shadow-glow-purple" : "border-border hover:border-border-strong",
                        )}
                      >
                        <input
                          type="radio"
                          name="method"
                          value={id}
                          checked={selected}
                          onChange={() => cart.setMethod(id)}
                          className="sr-only"
                        />
                        <Icon aria-hidden="true" className={cn("mt-0.5 h-5 w-5", selected ? "text-primary-soft" : "text-muted-foreground")} />
                        <span>
                          <span className="block font-display text-sm font-bold uppercase tracking-wide">{label}</span>
                          <span className="block text-sm text-muted-foreground">{sub}</span>
                        </span>
                        {selected && (
                          <CheckCircle2 aria-hidden="true" className="absolute right-3 top-3 h-4 w-4 text-primary-soft" />
                        )}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {cart.method === "station" && (
                <FieldShell
                  id="station"
                  label="Station number"
                  required
                  error={errors["station"]}
                  hint="Printed on your desk, e.g. PC-07 or CON-02"
                >
                  <input
                    id="station"
                    name="station"
                    value={cart.station}
                    onChange={(e) => cart.setStation(e.target.value.toUpperCase())}
                    placeholder="PC-07"
                    autoComplete="off"
                    aria-required="true"
                    aria-invalid={errors["station"] ? true : undefined}
                    aria-describedby={errors["station"] ? "station-error" : "station-hint"}
                    className={cn(fieldInputClass, "font-display uppercase tracking-wider")}
                  />
                </FieldShell>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <TextField id="name" label="Name" required autoComplete="name" error={errors["name"]} />
                <TextField id="phone" label="Phone" type="tel" required autoComplete="tel" inputMode="tel" error={errors["phone"]} />
              </div>
              <TextAreaField id="notes" label="Kitchen notes" placeholder="Extra spicy, no onions…" rows={3} error={errors["notes"]} className="min-h-20" />
            </div>

            <div className="border-t border-border bg-surface px-5 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-display text-2xl font-bold tabular-nums">{formatINR(cart.subtotal)}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">Prototype checkout — pay at the counter, no card needed.</p>
              <Button type="submit" variant="buff" size="xl" className="mt-4 w-full">
                Send my buff
              </Button>
            </div>
          </form>
        )}
      </SheetContent>
    </Sheet>
  );
}
