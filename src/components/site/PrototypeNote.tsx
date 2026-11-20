import { FlaskConical } from "lucide-react";

import { cn } from "@/lib/utils";

/** Marks demo content so it is never mistaken for verified real-world data. */
export function PrototypeBadge({ label = "Prototype", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface/80 px-2.5 py-1 font-display text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground",
        className,
      )}
    >
      <FlaskConical aria-hidden="true" className="h-3 w-3" />
      {label}
    </span>
  );
}

export function PrototypeNote({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-start gap-2 text-sm text-muted-foreground", className)}>
      <FlaskConical aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary-soft" />
      <span>{children}</span>
    </p>
  );
}
