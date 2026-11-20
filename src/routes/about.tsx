import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Gamepad2, HeartHandshake, Trophy, UtensilsCrossed } from "lucide-react";

import aboutSquad from "@/assets/about-squad.jpg";
import consoleZone from "@/assets/console-zone.jpg";
import stationOrder from "@/assets/station-order.jpg";
import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Built by Gamers, Fuelled by Cravings | Buff Cravers" },
      {
        name: "description",
        content:
          "Gaming at home is fun. Gaming with your squad hits different. The story, mission and beliefs behind the Buff Cravers gaming café concept.",
      },
      { property: "og:title", content: "Built by gamers. Fuelled by cravings." },
      { property: "og:description", content: "Why Buff Cravers exists: a space where gaming, food, competition and community live together." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const PILLARS = [
  { Icon: Gamepad2, title: "Play", copy: "Hardware that respects your aim, and a seat for every skill level." },
  { Icon: UtensilsCrossed, title: "Eat", copy: "Real food, cooked fresh, brought to your station mid-match." },
  { Icon: Trophy, title: "Compete", copy: "Weekly brackets that feel like a big night out, not a sign-up sheet." },
  { Icon: HeartHandshake, title: "Connect", copy: "A lobby where strangers become duo partners and rivals become friends." },
];

const BELIEFS = [
  { n: "01", title: "Gaming is better together.", copy: "The best moments happen when someone next to you yells at the same clutch." },
  { n: "02", title: "Good sessions need good fuel.", copy: "No sad vending-machine snacks. Smash burgers, proper coffee, cold shakes." },
  { n: "03", title: "Competition should be fun.", copy: "Play to win, respect the lobby, shake hands after the final round." },
  { n: "04", title: "Everyone deserves a place in the lobby.", copy: "Ranked grinder or first-time player — you belong here." },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Buff Cravers"
        title={
          <>
            Built by gamers.
            <span className="block text-gradient-buff">Fuelled by cravings.</span>
          </>
        }
        image={aboutSquad}
        imageAlt="A group of young friends laughing while gaming together with food and drinks on the table"
      />

      {/* STORY */}
      <section className="py-24 sm:py-32" aria-labelledby="story-heading">
        <div className="container-buff grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2 id="story-heading" className="mt-3 text-4xl sm:text-6xl">
              Gaming at home is fun.
              <span className="block text-gradient-buff">Gaming with your squad hits different.</span>
            </h2>
          </Reveal>
          <Reveal delay={100} className="space-y-5 text-lg text-muted-foreground">
            <p>
              We grew up on LAN parties in cramped bedrooms — tangled cables, borrowed monitors, someone always running
              out for snacks right before the final round. Those nights were chaos, and they were the best.
            </p>
            <p>
              Somewhere along the way, gaming went solo. Headsets on, doors shut, friends reduced to voices. We wanted
              the room back. The trash talk you can actually hear. The high-fives after a clutch.
            </p>
            <p className="text-foreground">
              Buff Cravers was created as a space where gaming, food, competition and community exist together — with
              hardware that does your skill justice and food that's worth pausing for (even though you won't have to).
            </p>
          </Reveal>
        </div>
      </section>

      {/* IMAGE BAND */}
      <div className="container-buff grid gap-5 sm:grid-cols-2">
        <Reveal>
          <img src={stationOrder} alt="Burger and loaded fries served at a gaming desk" loading="lazy" className="aspect-[4/3] w-full rounded-2xl border border-border object-cover" />
        </Reveal>
        <Reveal delay={100}>
          <img src={consoleZone} alt="Friends playing in the console lounge on a big screen" loading="lazy" className="aspect-[4/3] w-full rounded-2xl border border-border object-cover" />
        </Reveal>
      </div>

      {/* MISSION */}
      <section className="py-24 sm:py-32" aria-labelledby="mission-heading">
        <div className="container-buff">
          <Reveal>
            <SectionHeading
              eyebrow="Our mission"
              title={<span id="mission-heading">An accessible space to</span>}
              lead="Create an accessible gaming space where anyone — students, squads, first-timers and esports regulars — can do four things really well."
            />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 80}>
                <div className="lift h-full rounded-2xl border border-border bg-card p-7 hover:border-primary/50">
                  <p.Icon aria-hidden="true" className="h-7 w-7 text-accent" />
                  <h3 className="mt-6 text-4xl">{p.title}</h3>
                  <p className="mt-3 text-muted-foreground">{p.copy}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* BELIEFS */}
      <section className="border-y border-border bg-surface bg-arena-grid py-24 sm:py-32" aria-labelledby="believe-heading">
        <div className="container-buff">
          <Reveal>
            <SectionHeading eyebrow="What we believe" title={<span id="believe-heading">House rules.</span>} />
          </Reveal>
          <ol className="mt-12 divide-y divide-border border-y border-border">
            {BELIEFS.map((b, i) => (
              <Reveal as="li" key={b.n} delay={i * 60} className="grid gap-3 py-8 md:grid-cols-[6rem_1fr_1fr] md:items-baseline md:gap-8">
                <span aria-hidden="true" className="font-display text-3xl font-extrabold text-primary-soft">{b.n}</span>
                <h3 className="text-3xl sm:text-4xl">{b.title}</h3>
                <p className="text-lg text-muted-foreground">{b.copy}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24 text-center sm:py-32" aria-labelledby="about-cta">
        <Reveal className="container-buff">
          <h2 id="about-cta" className="text-5xl sm:text-7xl">
            Pull up a <span className="text-gradient-buff">chair.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-lg text-muted-foreground">The lobby's open. Bring your squad — or come find one.</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild variant="buff" size="xl">
              <Link to="/book">Book a station <ArrowRight aria-hidden="true" /></Link>
            </Button>
            <Button asChild variant="line" size="xl">
              <Link to="/tournaments">See tournaments</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
