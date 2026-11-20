import { Link } from "@tanstack/react-router";

import { Logo } from "./Logo";
import { NAV_LINKS } from "./Navbar";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-buff opacity-60" />
      <div className="container-buff grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-6 font-display text-xl font-bold uppercase tracking-wide">
            Crave. Play. <span className="text-gradient-buff">Get buffed.</span>
          </p>
          <p className="mt-3 max-w-xs text-muted-foreground">
            Satisfy your cravings with the gaming buff you want.
          </p>
        </div>

        <div>
          <h2 className="eyebrow text-[0.75rem]">Explore</h2>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-muted-foreground transition-colors hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow text-[0.75rem]">Quick actions</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link to="/book" className="text-muted-foreground hover:text-foreground">
                Book a station
              </Link>
            </li>
            <li>
              <Link to="/menu" search={{ deliver: "station" }} className="text-muted-foreground hover:text-foreground">
                Order to my station
              </Link>
            </li>
            <li>
              <Link to="/tournaments" hash="register" className="text-muted-foreground hover:text-foreground">
                Register a squad
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-muted-foreground hover:text-foreground">
                Get in touch
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="eyebrow text-[0.75rem]">Hours</h2>
          <p className="mt-4 text-muted-foreground">
            Open daily
            <br />
            <span className="text-foreground">10:00 AM – 12:00 AM</span>
          </p>
          <p className="mt-3 text-sm text-muted-foreground">Prototype hours for this concept.</p>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-buff flex flex-col gap-2 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Buff Cravers. A fictional gaming café concept.</p>
          <p>Events, prices, rankings and contact details on this site are prototype content.</p>
        </div>
      </div>
    </footer>
  );
}
