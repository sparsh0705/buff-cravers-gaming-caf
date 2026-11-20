import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Coffee, Gamepad2, MapPin, Send, Swords, Trophy, TrendingUp, Users, UtensilsCrossed } from "lucide-react";

import consoleZone from "@/assets/console-zone.jpg";
import heroArena from "@/assets/hero-arena.jpg";
import friesImg from "@/assets/food-loaded-fries.jpg";
import pcArena from "@/assets/pc-arena.jpg";
import stationOrder from "@/assets/station-order.jpg";
import tournamentStage from "@/assets/tournament-stage.jpg";
import { MenuCard } from "@/components/cart/MenuCard";
import { CountUp } from "@/components/site/CountUp";
import { SectionHeading } from "@/components/site/PageHero";
import { PrototypeBadge, PrototypeNote } from "@/components/site/PrototypeNote";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { FEATURED_IDS, MENU_ITEMS } from "@/lib/menu-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Buff Cravers — Gaming Café | Crave. Play. Get Buffed." },
      {
        name: "description",
        content:
          "High-end PCs, console lounges, loaded food delivered to your station and weekly tournaments. Buff Cravers is a gaming café built for players.",
      },
      { property: "og:title", content: "Buff Cravers — Crave. Play. Get Buffed." },
      {
        property: "og:description",
        content: "Fuel your game. Feed your cravings. Book a station, order to your seat, and climb the lobby.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const STATS = [
  { value: 24, suffix: "", label: "High-end PCs" },
  { value: 240, suffix: "Hz", label: "Displays" },
  { value: 6, suffix: "", label: "Console stations" },
  { value: 1, suffix: "Gbps", label: "Gaming network" },
];

const BUFFS = [
  {
    kicker: "Performance buff",
    title: "PC Arena",
    copy: "Competitive rigs, 240Hz screens and a wired network built for ranked grinds.",
    cta: "Explore PCs",
    image: pcArena,
    alt: "Gaming PC station with RGB keyboard, headset and 240Hz monitor",
    link: { to: "/gaming", hash: "pc-arena" } as const,
    Icon: Swords,
  },
  {
    kicker: "Squad buff",
    title: "Console Zone",
    copy: "Big screens, comfy sofas and local multiplayer made for playing with friends.",
    cta: "Explore consoles",
    image: consoleZone,
    alt: "Friends on a sofa playing console games on a large wall-mounted screen",
    link: { to: "/gaming", hash: "console-zone" } as const,
    Icon: Gamepad2,
  },
  {
    kicker: "Hunger buff",
    title: "Cravers Menu",
    copy: "Burgers, pizza, loaded sides, shakes and coffee — built to fuel long sessions.",
    cta: "View menu",
    image: friesImg,
    alt: "Loaded fries with cheese sauce and jalapeños",
    link: { to: "/menu" } as const,
    Icon: UtensilsCrossed,
  },
];

const FLOW = [
  { step: "Select station", detail: "Enter your desk number, like PC-07." },
  { step: "Select food", detail: "Pick from the full Cravers menu." },
  { step: "Send order", detail: "One tap. No queue, no pause." },
  { step: "Keep gaming", detail: "We bring the buff to your seat." },
];

const COMMUNITY = [
  { Icon: Trophy, title: "Compete", copy: "Weekly tournaments with real brackets and prize pools.", to: "/tournaments" as const },
  { Icon: Users, title: "Squad up", copy: "Multiplayer gaming on PCs or side by side on the sofa.", to: "/gaming" as const },
  { Icon: Coffee, title: "Chill", copy: "Food, drinks and casual games between classes.", to: "/menu" as const },
  { Icon: TrendingUp, title: "Climb", copy: "Every win counts on the community leaderboard.", to: "/tournaments" as const, hash: "leaderboard" },
];

function HomePage() {
  const featured = FEATURED_IDS.map((id) => MENU_ITEMS.find((i) => i.id === id)).filter(
    (i): i is (typeof MENU_ITEMS)[number] => Boolean(i),
  );

  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-svh items-center overflow-hidden pb-24 pt-32">
        <img
          src={heroArena}
          alt="Rows of RGB-lit gaming PCs inside the Buff Cravers arena at night"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-side-scrim" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-hero-scrim" />

        <div className="container-buff">
          <p className="eyebrow animate-rise-in">Gaming café · Food · Tournaments</p>
          <h1 className="mt-5 text-[3.6rem] leading-[0.9] sm:text-8xl lg:text-[9.5rem]">
            <span className="block animate-rise-in [animation-delay:100ms]">Crave. Play.</span>
            <span className="block animate-rise-in text-gradient-buff [animation-delay:380ms]">Get buffed.</span>
          </h1>
          <p className="mt-8 max-w-xl animate-rise-in font-display text-xl font-semibold uppercase tracking-wide text-foreground [animation-delay:600ms] sm:text-2xl">
            Fuel your game. Feed your cravings.
          </p>
          <p className="mt-3 max-w-xl animate-rise-in text-lg text-muted-foreground [animation-delay:680ms]">
            Buff Cravers brings high-performance gaming, loaded food and a community built for players under one
            roof — and we'll bring your order straight to your station.
          </p>
          <div className="mt-10 flex animate-rise-in flex-col gap-3 [animation-delay:760ms] sm:flex-row">
            <Button asChild variant="buff" size="xl">
              <Link to="/book">
                Book a station <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="line" size="xl">
              <Link to="/menu">Explore menu</Link>
            </Button>
          </div>
          <a
            href="#arena"
            className="mt-12 inline-flex items-center gap-2 whitespace-nowrap rounded-md py-2 font-display text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground sm:absolute sm:bottom-8 sm:left-1/2 sm:mt-0 sm:-translate-x-1/2 sm:px-3"
          >
            <ArrowDown aria-hidden="true" className="h-4 w-4 motion-safe:animate-bounce" />
            Enter the arena
          </a>
        </div>


      </section>

      {/* ARENA STATS */}
      <section id="arena" aria-labelledby="arena-heading" className="scroll-mt-20 border-y border-border bg-surface">
        <h2 id="arena-heading" className="sr-only">
          Arena at a glance
        </h2>
        <ul className="container-buff grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <li
              key={s.label}
              className="border-border px-2 py-10 text-center sm:py-14 [&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0"
            >
              <Reveal delay={i * 80}>
                <p className="font-display text-5xl font-extrabold tracking-tight sm:text-7xl">
                  <span className="sr-only">
                    {s.value}
                    {s.suffix} {s.label}
                  </span>
                  <CountUp value={s.value} />
                  <span aria-hidden="true" className="text-gradient-buff">
                    {s.suffix}
                  </span>
                </p>
                <p aria-hidden="true" className="mt-2 font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {s.label}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* PICK YOUR BUFF */}
      <section className="py-24 sm:py-32" aria-labelledby="buff-heading">
        <div className="container-buff">
          <Reveal>
            <p className="eyebrow">Three ways to level up</p>
            <h2 id="buff-heading" className="mt-3 text-5xl sm:text-7xl">
              Pick your buff.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {BUFFS.map((b, i) => (
              <Reveal key={b.title} delay={i * 100}>
                <Link
                  {...b.link}
                  className="lift group relative flex h-[30rem] flex-col justify-end overflow-hidden rounded-2xl border border-border bg-card p-7 hover:border-primary/60 hover:shadow-glow-purple"
                >
                  <img
                    src={b.image}
                    alt={b.alt}
                    loading="lazy"
                    className="absolute inset-0 -z-0 h-full w-full object-cover opacity-70 transition-[opacity,transform] duration-500 group-hover:opacity-90 motion-safe:group-hover:scale-[1.04]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-hero-scrim" />
                  <div className="relative">
                    <b.Icon aria-hidden="true" className="h-7 w-7 text-accent" />
                    <p className="mt-4 eyebrow">{b.kicker}</p>
                    <h3 className="mt-2 text-4xl">{b.title}</h3>
                    <p className="mt-3 text-muted-foreground">{b.copy}</p>
                    <span className="mt-6 inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.14em] text-foreground">
                      {b.cta}
                      <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATION ORDERING */}
      <section className="relative overflow-hidden border-y border-border bg-surface bg-arena-grid py-24 sm:py-32" aria-labelledby="station-heading">
        <div className="container-buff grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-2xl border border-border shadow-card">
              <img
                src={stationOrder}
                alt="A burger and loaded fries on a tray beside a gamer's RGB keyboard mid-match"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover lg:aspect-[5/5]"
              />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 flex items-center gap-3 rounded-xl border-buff px-5 py-4 shadow-card sm:left-auto sm:right-6 sm:w-72">
              <MapPin aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
              <p className="text-sm">
                <span className="block font-display font-bold uppercase tracking-wide">Delivering to PC-07</span>
                <span className="text-muted-foreground">Boss Burger · GG Loaded Fries</span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="eyebrow">Signature feature · Station ordering</p>
            <h2 id="station-heading" className="mt-3 text-4xl sm:text-6xl">
              Don't leave the match.
              <span className="block text-gradient-buff">We'll bring the buff.</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Order food and drinks from your seat and keep your hands on the keys. Our crew brings it straight to your
              station — no pausing, no AFK, no losing your spot in the queue.
            </p>
            <ol className="mt-10 grid gap-3 sm:grid-cols-2">
              {FLOW.map((f, i) => (
                <li key={f.step} className="flex gap-4 rounded-xl border border-border bg-card p-4">
                  <span className="font-display text-2xl font-extrabold text-primary-soft" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span>
                    <span className="block font-display font-bold uppercase tracking-wide">{f.step}</span>
                    <span className="block text-sm text-muted-foreground">{f.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Button asChild variant="buff" size="xl" className="mt-10">
              <Link to="/menu" search={{ deliver: "station" }}>
                <Send aria-hidden="true" /> Order to my station
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* FEATURED TOURNAMENT */}
      <section className="relative isolate overflow-hidden py-24 sm:py-32" aria-labelledby="event-heading">
        <img
          src={tournamentStage}
          alt=""
          loading="lazy"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-overlay" />
        <div className="container-buff">
          <Reveal className="mx-auto max-w-4xl rounded-3xl border-buff p-8 text-center shadow-card sm:p-14">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.24em] text-accent">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent motion-safe:animate-pulse" />
                Next event
              </span>
              <PrototypeBadge label="Demo event" />
            </div>
            <h2 id="event-heading" className="mt-6 text-5xl sm:text-7xl">
              <span className="block text-2xl text-muted-foreground sm:text-3xl">Buff Cravers</span>
              Valorant Night
            </h2>
            <p className="mt-6 font-display text-lg font-semibold uppercase tracking-[0.18em] sm:text-xl">
              5v5 <span aria-hidden="true">•</span> Saturday <span aria-hidden="true">•</span> 7:00 PM
            </p>
            <p className="mt-6 font-display text-5xl font-extrabold text-gradient-buff sm:text-6xl">₹5,000</p>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground">Prize pool</p>
            <Button asChild variant="buff" size="xl" className="mt-10">
              <Link to="/tournaments" hash="register">
                Register your squad <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* FEATURED FOOD */}
      <section className="border-t border-border bg-surface py-24 sm:py-32" aria-labelledby="food-heading">
        <div className="container-buff">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <p className="eyebrow">From the Cravers kitchen</p>
              <h2 id="food-heading" className="mt-3 text-4xl sm:text-6xl">
                Game fuel
                <span className="block">hits different.</span>
              </h2>
            </Reveal>
            <Button asChild variant="quiet" size="lg" className="self-start md:self-auto">
              <Link to="/menu">
                Unlock full menu <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((item, i) => (
              <Reveal key={item.id} delay={i * 80} className="h-full">
                <MenuCard item={item} className="h-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="py-24 sm:py-32" aria-labelledby="lobby-heading">
        <div className="container-buff">
          <Reveal>
            <SectionHeading
              eyebrow="The community"
              title={
                <span id="lobby-heading">
                  This isn't a café.
                  <span className="block text-gradient-buff">It's your lobby.</span>
                </span>
              }
              lead="Show up solo, leave with a squad. Buff Cravers is where rivalries start, friendships level up, and Saturday nights get loud."
            />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMMUNITY.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 80}>
                <Link
                  to={c.to}
                  {...(c.hash ? { hash: c.hash } : {})}
                  className="lift group flex h-full flex-col rounded-2xl border border-border bg-card p-7 hover:border-accent/60 hover:shadow-glow-blue"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-buff-soft">
                    <c.Icon aria-hidden="true" className="h-6 w-6 text-accent" />
                  </span>
                  <h3 className="mt-6 text-3xl">{c.title}</h3>
                  <p className="mt-2 flex-1 text-muted-foreground">{c.copy}</p>
                  <ArrowRight aria-hidden="true" className="mt-6 h-5 w-5 text-muted-foreground transition-[transform,color] group-hover:translate-x-1 group-hover:text-foreground" />
                </Link>
              </Reveal>
            ))}
          </ul>
          <PrototypeNote className="mt-8">
            Buff Cravers is a concept. Tournament results and leaderboard names shown on this site are demo data, not real
            customers.
          </PrototypeNote>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden border-t border-border bg-surface bg-arena-grid py-28 sm:py-36" aria-labelledby="final-heading">
        <div aria-hidden="true" className="absolute left-1/2 top-1/2 -z-0 h-96 w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-buff-soft blur-3xl" />
        <Reveal className="container-buff relative text-center">
          <h2 id="final-heading" className="text-5xl sm:text-7xl lg:text-8xl">
            Your next session
            <span className="block text-gradient-buff">starts here.</span>
          </h2>
          <p className="mt-6 font-display text-xl font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Come hungry. Leave buffed.
          </p>
          <Button asChild variant="buff" size="xl" className="mt-10">
            <Link to="/book">
              Book your station <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </Reveal>
      </section>
    </>
  );
}
