import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  image: string;
  imageAlt: string;
  children?: ReactNode;
  className?: string;
}

/** Inner-page hero: photo + scrim + huge type. */
export function PageHero({ eyebrow, title, lead, image, imageAlt, children, className }: PageHeroProps) {
  return (
    <section
      className={cn("relative isolate flex min-h-[78svh] items-end overflow-hidden pb-16 pt-36 sm:pb-20", className)}
    >
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-side-scrim" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-hero-scrim" />
      <div className="container-buff">
        <p className="eyebrow animate-rise-in">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl animate-rise-in text-5xl [animation-delay:120ms] sm:text-7xl lg:text-8xl">
          {title}
        </h1>
        {lead && (
          <p className="mt-6 max-w-xl animate-rise-in text-lg text-muted-foreground [animation-delay:240ms] sm:text-xl">
            {lead}
          </p>
        )}
        {children && <div className="mt-8 animate-rise-in [animation-delay:320ms]">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  className,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl">{title}</h2>
      {lead && <p className="mt-5 text-lg text-muted-foreground">{lead}</p>}
    </div>
  );
}
