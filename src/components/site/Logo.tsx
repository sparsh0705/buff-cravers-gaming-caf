import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Buff Cravers — home"
      className={cn("group inline-flex flex-col leading-none select-none", className)}
    >
      <span className="relative font-display text-[1.65rem] font-extrabold tracking-[0.02em] text-foreground">
        BUFF
        <span
          aria-hidden="true"
          className="absolute -right-2.5 top-1 h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150"
        />
      </span>
      <span className="mt-0.5 flex items-center gap-1.5 font-display text-[0.6rem] font-semibold tracking-[0.42em] text-muted-foreground">
        <span aria-hidden="true" className="h-px w-3 bg-gradient-buff" />
        CRAVERS
      </span>
    </Link>
  );
}
