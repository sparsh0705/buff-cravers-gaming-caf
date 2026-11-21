import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, MapPin, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

import comboImg from "@/assets/food-boss-burger.jpg";
import { MenuCard } from "@/components/cart/MenuCard";
import { useCart } from "@/components/cart/cart-context";
import { PageHero } from "@/components/site/PageHero";
import { PrototypeNote } from "@/components/site/PrototypeNote";
import { Button } from "@/components/ui/button";
import { MENU_FILTERS, filterMenu, formatINR, type MenuFilter } from "@/lib/menu-data";
import { cn } from "@/lib/utils";
import { isValidStation, normalizeStation } from "@/lib/validation";

interface MenuSearch {
  deliver?: "station";
  station?: string;
}

export const Route = createFileRoute("/menu")({
  validateSearch: (search: Record<string, unknown>): MenuSearch => {
    const out: MenuSearch = {};
    if (search["deliver"] === "station") out.deliver = "station";
    if (typeof search["station"] === "string" && isValidStation(search["station"])) {
      out.station = normalizeStation(search["station"]);
    }
    return out;
  },
  head: () => ({
    meta: [
      { title: "Menu — Burgers, Pizza, Shakes & Coffee | Buff Cravers" },
      {
        name: "description",
        content:
          "The Cravers menu: The Boss Burger, GG Loaded Fries, Mana Shake, stone-baked pizza, coffee and combos. Order to the counter or straight to your gaming station.",
      },
      { property: "og:title", content: "Fuel your next win — the Buff Cravers menu" },
      { property: "og:description", content: "Burgers, pizza, loaded sides, shakes and coffee delivered to your station." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const search = Route.useSearch();
  const cart = useCart();
  const [filter, setFilter] = useState<MenuFilter>("all");
  const [diet, setDiet] = useState<"all" | "veg" | "nonveg">("all");
  const categoryItems = filterMenu(filter);
  const items = categoryItems.filter((item) => diet === "all" || (diet === "veg" ? item.veg : !item.veg));
  const { setMethod, setStation } = cart;

  useEffect(() => {
    if (search.deliver === "station" || search.station) setMethod("station");
    if (search.station) setStation(search.station);
  }, [search.deliver, search.station, setMethod, setStation]);

  const stationMode = cart.method === "station";

  return (
    <>
      <PageHero
        eyebrow="The Cravers menu"
        title={
          <>
            Fuel your
            <span className="block text-gradient-buff">next win.</span>
          </>
        }
        lead="Smash burgers, stone-baked pizza, loaded sides, shakes and proper coffee — made to order and brought to your seat."
        image={comboImg}
        imageAlt="The Boss Burger: double patty with melted cheddar and caramelised onions"
        className="min-h-[64svh]"
      />

      {stationMode && (
        <div className="border-y border-accent/40 bg-surface">
          <div className="container-buff flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between" role="status">
            <p className="flex items-center gap-2">
              <MapPin aria-hidden="true" className="h-5 w-5 text-accent" />
              <span>
                <span className="font-display font-bold uppercase tracking-wide">Station delivery on.</span>{" "}
                <span className="text-muted-foreground">
                  {isValidStation(cart.station) ? `We'll bring your order to ${normalizeStation(cart.station)}.` : "Add items, then enter your station number at checkout."}
                </span>
              </span>
            </p>
            <Button variant="quiet" size="sm" onClick={() => cart.setMethod("counter")}>
              Switch to counter pick-up
            </Button>
          </div>
        </div>
      )}

      <section className="py-16 sm:py-20" aria-labelledby="menu-heading">
        <div className="container-buff">
          <h2 id="menu-heading" className="sr-only">
            Menu items
          </h2>
          <div className="sticky top-18 z-20 -mx-5 border-b border-border bg-background/90 px-5 py-4 backdrop-blur-xl sm:mx-0 sm:rounded-xl sm:border sm:px-4">
            <div role="group" aria-label="Filter menu by category" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
              {MENU_FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(f.id)}
                    className={cn(
                      "h-11 shrink-0 rounded-full border px-5 font-display text-sm font-bold uppercase tracking-[0.12em] transition-colors",
                      active
                        ? "border-transparent bg-gradient-buff text-primary-foreground"
                        : "border-border-strong text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                    )}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 flex items-center gap-2 border-t border-border pt-3" role="group" aria-label="Filter menu by dietary type">
              <span className="mr-1 shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Diet</span>
              {([
                { id: "all", label: "All" },
                { id: "veg", label: "Veg" },
                { id: "nonveg", label: "Non-Veg" },
              ] as const).map((option) => {
                const active = diet === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDiet(option.id)}
                    className={cn(
                      "h-10 shrink-0 rounded-full border px-4 font-display text-xs font-bold uppercase tracking-[0.12em] transition-colors",
                      active
                        ? "border-transparent bg-foreground text-background"
                        : "border-border-strong text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
            Showing {items.length} item{items.length === 1 ? "" : "s"}
            {filter !== "all" ? ` in ${MENU_FILTERS.find((f) => f.id === filter)?.label}` : ""}{diet !== "all" ? ` · ${diet === "veg" ? "Veg" : "Non-Veg"}` : ""}
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-border bg-card p-5" role="note" aria-label="Prototype allergen notice">
            <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-foreground">Allergen notice</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Allergen tags are prototype guidance based only on ingredients explicitly named on this menu; they are not a complete allergen declaration. Sauces, recipes, substitutions and preparation areas may involve additional allergens or cross-contact. If you have an allergy, confirm the full ingredients and preparation method with staff before ordering.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
            <PrototypeNote>Prototype menu and pricing. Prices in INR, inclusive of taxes for this concept.</PrototypeNote>
            <Button asChild variant="line" size="lg">
              <Link to="/book">
                Pair it with a session <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Floating order bar */}
      {cart.count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/90 p-3 backdrop-blur-xl sm:bottom-6 sm:left-auto sm:right-6 sm:rounded-xl sm:border">
          <Button variant="buff" size="xl" className="w-full justify-between gap-6 sm:w-auto" onClick={() => cart.setOpen(true)}>
            <span className="inline-flex items-center gap-2">
              <ShoppingBag aria-hidden="true" />
              View order · {cart.count}
            </span>
            <span className="tabular-nums">{formatINR(cart.subtotal)}</span>
          </Button>
        </div>
      )}
    </>
  );
}
