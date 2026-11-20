import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";

import { useCart } from "@/components/cart/cart-context";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import { Logo } from "./Logo";

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/gaming", label: "Gaming" },
  { to: "/menu", label: "Menu" },
  { to: "/tournaments", label: "Tournaments" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

function CartButton({ className }: { className?: string }) {
  const { count, setOpen } = useCart();
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className={cn(
        "relative inline-flex h-11 w-11 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:border-border-strong hover:bg-card",
        className,
      )}
      aria-label={count > 0 ? `Open your order, ${count} item${count === 1 ? "" : "s"}` : "Open your order"}
    >
      <ShoppingBag aria-hidden="true" className="h-5 w-5" />
      {count > 0 && (
        <span
          aria-hidden="true"
          className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 font-display text-[0.7rem] font-bold text-accent-foreground"
        >
          {count}
        </span>
      )}
    </button>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav aria-label="Main" className="container-buff flex h-18 items-center justify-between gap-4 py-3">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                activeOptions={{ exact: link.to === "/" }}
                className="relative rounded-md px-3 py-2 font-display text-sm font-semibold uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground"
                activeProps={{ "aria-current": "page" }}
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-gradient-buff transition-transform duration-300",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </>
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <CartButton />
          <Button asChild variant="buff" size="lg" className="h-11 px-4 sm:px-6">
            <Link to="/book">
              Book<span className="hidden sm:inline">&nbsp;now</span>
            </Link>
          </Button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border text-foreground hover:bg-card lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen(true)}
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </nav>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          id="mobile-nav"
          side="right"
          className="flex w-full flex-col border-l border-border bg-background p-0 sm:max-w-md [&>button.absolute]:hidden"
        >
          <div className="flex h-18 items-center justify-between border-b border-border px-5 py-3">
            <Logo onClick={() => setMobileOpen(false)} />
            <SheetClose
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border hover:bg-card"
              aria-label="Close menu"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </SheetClose>
          </div>
          <SheetTitle className="sr-only">Site navigation</SheetTitle>
          <SheetDescription className="sr-only">Pages of the Buff Cravers website</SheetDescription>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link, i) => (
                <li key={link.to} className="border-b border-border">
                  <Link
                    to={link.to}
                    activeOptions={{ exact: link.to === "/" }}
                    activeProps={{ "aria-current": "page" }}
                    className="flex items-center justify-between py-4 font-display text-3xl font-bold uppercase text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground"
                  >
                    {link.label}
                    <span aria-hidden="true" className="font-display text-sm text-muted-foreground">
                      0{i + 1}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="border-t border-border p-5">
            <Button asChild variant="buff" size="xl" className="w-full">
              <Link to="/book">Book now</Link>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
