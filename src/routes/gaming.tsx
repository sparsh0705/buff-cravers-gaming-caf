import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Armchair, Cable, Check, Cpu, Gamepad2, Headphones, Keyboard, Monitor, MonitorPlay, Mouse, Tv, Users, Wifi } from "lucide-react";

import consoleZone from "@/assets/console-zone.jpg";
import pcArena from "@/assets/pc-arena.jpg";
import heroArena from "@/assets/hero-arena.jpg";
import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { PrototypeBadge, PrototypeNote } from "@/components/site/PrototypeNote";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/gaming")({
  head: () => ({
    meta: [
      { title: "Gaming — PC Arena & Console Zone | Buff Cravers" },
      {
        name: "description",
        content:
          "Choose your battle station: 24 high-performance gaming PCs with 240Hz displays, or a console lounge built for squads. See packages from ₹99/hour.",
      },
      { property: "og:title", content: "Choose your battle station — Buff Cravers" },
      { property: "og:description", content: "From ranked grinds to couch rivalries. PC Arena, Console Zone and gaming packages." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GamingPage,
});

const PC_SPECS = [
  { Icon: Cpu, label: "High-performance gaming processors" },
  { Icon: MonitorPlay, label: "RTX-class graphics" },
  { Icon: Monitor, label: "240Hz esports displays" },
  { Icon: Keyboard, label: "Mechanical gaming keyboard" },
  { Icon: Mouse, label: "Lightweight gaming mouse" },
  { Icon: Headphones, label: "Surround-sound headset" },
  { Icon: Cable, label: "High-speed wired network" },
];

const PC_GAMES = ["Valorant", "CS2", "Fortnite", "Minecraft", "Rocket League", "Apex Legends", "League of Legends"];

const CONSOLE_FEATURES = [
  { Icon: Gamepad2, label: "Current-generation console stations" },
  { Icon: Tv, label: "Large 4K displays" },
  { Icon: Gamepad2, label: "Up to four controllers per station" },
  { Icon: Armchair, label: "Comfortable lounge seating" },
  { Icon: Users, label: "Local multiplayer & party games" },
  { Icon: Wifi, label: "Squad-friendly, chill environment" },
];

const CONSOLE_GAMES = ["FC", "Tekken", "Mortal Kombat", "Mario Kart", "Rocket League", "It Takes Two"];

const PACKAGES = [
  { name: "Quick Buff", time: "1 hour", price: "₹99", note: "per player", perks: ["Any PC or console", "Perfect between classes"], duration: 1 as const },
  { name: "Power Buff", time: "3 hours", price: "₹249", note: "per player", perks: ["Save ₹48 vs hourly", "Free soft drink"], duration: 3 as const, featured: true },
  { name: "Full Send", time: "5 hours", price: "₹399", note: "per player", perks: ["Save ₹96 vs hourly", "10% off food"], duration: 5 as const },
];

function FeatureList({ items }: { items: { Icon: typeof Cpu; label: string }[] }) {
  return (
    <ul className="mt-8 grid gap-3 sm:grid-cols-2">
      {items.map(({ Icon, label }) => (
        <li key={label} className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
          <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}

function GameChips({ games, label }: { games: string[]; label: string }) {
  return (
    <div className="mt-8">
      <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">{label}</h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {games.map((g) => (
          <li key={g} className="rounded-full border border-border-strong px-3.5 py-1.5 text-sm font-medium">
            {g}
          </li>
        ))}
      </ul>
    </div>
  );
}

function GamingPage() {
  return (
    <>
      <PageHero
        eyebrow="Gaming at Buff Cravers"
        title={
          <>
            Choose your
            <span className="block text-gradient-buff">battle station.</span>
          </>
        }
        lead="From ranked grinds to couch rivalries."
        image={heroArena}
        imageAlt="The Buff Cravers PC arena lit in purple and blue"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="buff" size="xl">
            <Link to="/gaming" hash="pc-arena">PC Arena</Link>
          </Button>
          <Button asChild variant="line" size="xl">
            <Link to="/gaming" hash="console-zone">Console Zone</Link>
          </Button>
        </div>
      </PageHero>

      {/* PC ARENA */}
      <section id="pc-arena" className="scroll-mt-20 py-24 sm:py-32" aria-labelledby="pc-heading">
        <div className="container-buff grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal>
            <img
              src={pcArena}
              alt="Buff Cravers PC station: 240Hz monitor, RGB mechanical keyboard, mouse and headset"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-2xl border border-border object-cover shadow-card sm:aspect-[4/3] lg:aspect-[4/5]"
            />
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">Performance buff · 24 stations</p>
            <h2 id="pc-heading" className="mt-3 text-5xl sm:text-7xl">PC Arena</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Tournament-ready rigs tuned for high frame rates and low latency. Every station is wiped down, updated and
              logged in to your launcher of choice before you sit down.
            </p>
            <FeatureList items={PC_SPECS} />
            <GameChips games={PC_GAMES} label="Popular in the arena" />
            <PrototypeNote className="mt-6">Hardware is described by class, not model — prototype specifications.</PrototypeNote>
            <Button asChild variant="buff" size="xl" className="mt-8">
              <Link to="/book" search={{ type: "pc" }}>
                Book a PC <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* CONSOLE ZONE */}
      <section id="console-zone" className="scroll-mt-20 border-y border-border bg-surface py-24 sm:py-32" aria-labelledby="console-heading">
        <div className="container-buff grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Reveal className="lg:order-2">
            <img
              src={consoleZone}
              alt="Friends on a sofa in the Console Zone facing a large screen, controllers on the table"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-2xl border border-border object-cover shadow-card sm:aspect-[4/3] lg:aspect-[4/5]"
            />
          </Reveal>
          <Reveal delay={100} className="lg:order-1">
            <p className="eyebrow">Squad buff · 6 lounges</p>
            <h2 id="console-heading" className="mt-3 text-5xl sm:text-7xl">Console Zone</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Private lounge bays with big screens, sofas and room for four. Settle the FC rivalry, run Tekken
              first-to-five, or just play party games with snacks in reach.
            </p>
            <FeatureList items={CONSOLE_FEATURES} />
            <GameChips games={CONSOLE_GAMES} label="Squad favourites" />
            <Button asChild variant="buff" size="xl" className="mt-10">
              <Link to="/book" search={{ type: "console" }}>
                Book a console <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="py-24 sm:py-32" aria-labelledby="packages-heading">
        <div className="container-buff">
          <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Gaming packages"
              title={<span id="packages-heading">Stack your buff.</span>}
              lead="Same price for PC or console. Longer sessions, bigger savings."
            />
            <PrototypeBadge label="Prototype pricing" />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PACKAGES.map((p, i) => (
              <Reveal as="li" key={p.name} delay={i * 80}>
                <article
                  className={cn(
                    "lift relative flex h-full flex-col rounded-2xl p-7",
                    p.featured ? "border-buff shadow-glow-purple" : "border border-border bg-card hover:border-border-strong",
                  )}
                >
                  {p.featured && (
                    <span className="absolute -top-3 left-7 rounded-full bg-gradient-buff px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground">
                      Most picked
                    </span>
                  )}
                  <h3 className="text-2xl">{p.name}</h3>
                  <p className="mt-1 font-display font-semibold uppercase tracking-[0.18em] text-muted-foreground">{p.time}</p>
                  <p className="mt-6 font-display text-5xl font-extrabold">{p.price}</p>
                  <p className="text-sm text-muted-foreground">{p.note}</p>
                  <ul className="mt-6 flex-1 space-y-2">
                    {p.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2">
                        <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-success" />
                        {perk}
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant={p.featured ? "buff" : "line"} size="lg" className="mt-8 w-full">
                    <Link to="/book" search={{ duration: p.duration }} aria-label={`Book ${p.name}, ${p.time}`}>
                      Book {p.time}
                    </Link>
                  </Button>
                </article>
              </Reveal>
            ))}
            <Reveal as="li" delay={240}>
              <article className="lift flex h-full flex-col rounded-2xl border border-dashed border-border-strong bg-surface p-7">
                <h3 className="text-2xl">Squad Session</h3>
                <p className="mt-1 font-display font-semibold uppercase tracking-[0.18em] text-muted-foreground">Custom group</p>
                <p className="mt-6 font-display text-4xl font-extrabold">Let's talk</p>
                <p className="text-sm text-muted-foreground">for 6+ players</p>
                <ul className="mt-6 flex-1 space-y-2">
                  {["Reserved block of stations", "Food platters on request", "Birthdays, clubs & scrims"].map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-success" />
                      {perk}
                    </li>
                  ))}
                </ul>
                <Button asChild variant="line" size="lg" className="mt-8 w-full">
                  <Link to="/contact" search={{ subject: "Squad session enquiry" }}>Plan a squad session</Link>
                </Button>
              </article>
            </Reveal>
          </ul>
        </div>
      </section>

      {/* READY UP */}
      <section className="border-t border-border bg-surface bg-arena-grid py-24 text-center sm:py-32" aria-labelledby="ready-heading">
        <Reveal className="container-buff">
          <h2 id="ready-heading" className="text-6xl sm:text-8xl">
            Ready <span className="text-gradient-buff">up.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-lg text-muted-foreground">Pick a station, lock your time, and we'll have it warm when you arrive.</p>
          <Button asChild variant="buff" size="xl" className="mt-10">
            <Link to="/book">
              Book a station <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </Reveal>
      </section>
    </>
  );
}
