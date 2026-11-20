import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, CheckCircle2, Clock, Trophy, Users } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

import tournamentStage from "@/assets/tournament-stage.jpg";
import { FieldShell, TextField, fieldInputClass, focusFirstError } from "@/components/site/FormField";
import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { PrototypeBadge, PrototypeNote } from "@/components/site/PrototypeNote";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { generateRef } from "@/lib/booking";
import { cn } from "@/lib/utils";
import { GAMES, ROSTER_RULES, fieldErrors, tournamentSchema, type Game } from "@/lib/validation";

export const Route = createFileRoute("/tournaments")({
  head: () => ({
    meta: [
      { title: "Tournaments — Valorant, CS2, Tekken & FC | Buff Cravers" },
      {
        name: "description",
        content:
          "Prove you're buffed. Weekly Buff Cravers tournaments: Valorant Night 5v5 with a ₹5,000 prize pool, CS2, Tekken and FC events. Register your squad.",
      },
      { property: "og:title", content: "Prove you're buffed — Buff Cravers tournaments" },
      { property: "og:description", content: "Valorant Night 5v5 · Saturday 7 PM · ₹5,000 prize pool. Register your squad." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TournamentsPage,
});

const EVENTS: { game: Game; title: string; format: string; when: string; prize: string; slots: string }[] = [
  { game: "Valorant", title: "Valorant Night", format: "5v5", when: "Saturday · 7:00 PM", prize: "₹5,000", slots: "16 teams" },
  { game: "CS2", title: "CS2 Clutch Cup", format: "5v5", when: "Friday · 8:00 PM", prize: "₹4,000", slots: "8 teams" },
  { game: "Tekken", title: "Tekken Throwdown", format: "1v1", when: "Sunday · 5:00 PM", prize: "₹2,500", slots: "32 players" },
  { game: "FC", title: "FC Weekend League", format: "1v1 / 2v2", when: "Wednesday · 7:00 PM", prize: "₹2,000", slots: "24 entries" },
];

const LEADERBOARD = [
  { rank: "01", name: "Shadow", wins: 37 },
  { rank: "02", name: "Reaper", wins: 31 },
  { rank: "03", name: "Vortex", wins: 28 },
  { rank: "04", name: "Nova", wins: 24 },
  { rank: "05", name: "Ace", wins: 21 },
];

interface Registration {
  ref: string;
  teamName: string;
  game: Game;
  players: number;
  email: string;
}

function TournamentsPage() {
  const [game, setGame] = useState<Game | "">("Valorant");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<Registration | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const chooseEvent = (g: Game) => {
    setGame(g);
    setDone(null);
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => document.getElementById("teamName")?.focus({ preventScroll: true }), 400);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = tournamentSchema.safeParse({
      teamName: String(fd.get("teamName") ?? ""),
      captain: String(fd.get("captain") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      game: game || undefined,
      players: String(fd.get("players") ?? "") === "" ? undefined : fd.get("players"),
    });
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      focusFirstError(formRef.current, errs);
      return;
    }
    setErrors({});
    setDone({
      ref: generateRef("TR"),
      teamName: parsed.data.teamName,
      game: parsed.data.game,
      players: parsed.data.players,
      email: parsed.data.email,
    });
    window.setTimeout(() => successRef.current?.focus(), 50);
  };

  const rule = game ? ROSTER_RULES[game] : null;

  return (
    <>
      <PageHero
        eyebrow="Buff Cravers tournaments"
        title={
          <>
            Prove
            <span className="block text-gradient-buff">you're buffed.</span>
          </>
        }
        lead="Weekly brackets, real prize pools and a crowd that actually cheers. Bring your squad or enter solo."
        image={tournamentStage}
        imageAlt="Five players at gaming PCs on a tournament stage under purple and blue lights"
      >
        <Button asChild variant="buff" size="xl">
          <Link to="/tournaments" hash="register">
            Register squad <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </PageHero>

      {/* FEATURED */}
      <section className="py-20 sm:py-28" aria-labelledby="featured-heading">
        <div className="container-buff">
          <Reveal className="grid overflow-hidden rounded-3xl border-buff shadow-card lg:grid-cols-[1.2fr_1fr]">
            <div className="p-8 sm:p-12">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.24em] text-accent">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent motion-safe:animate-pulse" />
                  Featured event
                </span>
                <PrototypeBadge label="Demo event" />
              </div>
              <h2 id="featured-heading" className="mt-5 text-5xl sm:text-7xl">Valorant Night</h2>
              <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { Icon: Users, k: "Format", v: "5v5" },
                  { Icon: CalendarDays, k: "Day", v: "Saturday" },
                  { Icon: Clock, k: "Start", v: "7 PM" },
                  { Icon: Trophy, k: "Prize pool", v: "₹5,000" },
                ].map(({ Icon, k, v }) => (
                  <div key={k} className="rounded-xl border border-border bg-surface p-4">
                    <dt className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Icon aria-hidden="true" className="h-4 w-4" /> {k}
                    </dt>
                    <dd className="mt-1 font-display text-xl font-bold uppercase">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-muted-foreground">
                Single-elimination, best-of-one until the semis, best-of-three final on the big screen. Check-in opens at
                6:15 PM. Food deals for registered players all night.
              </p>
              <Button variant="buff" size="xl" className="mt-8" onClick={() => chooseEvent("Valorant")}>
                Register squad <ArrowRight aria-hidden="true" />
              </Button>
            </div>
            <img src={tournamentStage} alt="" loading="lazy" className="hidden h-full w-full object-cover lg:block" />
          </Reveal>
        </div>
      </section>

      {/* UPCOMING */}
      <section className="border-y border-border bg-surface py-20 sm:py-28" aria-labelledby="upcoming-heading">
        <div className="container-buff">
          <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading eyebrow="On the schedule" title={<span id="upcoming-heading">Upcoming events.</span>} />
            <PrototypeBadge label="Prototype schedule" />
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EVENTS.map((ev, i) => (
              <Reveal as="li" key={ev.title} delay={i * 80}>
                <article className="lift flex h-full flex-col rounded-2xl border border-border bg-card p-6 hover:border-primary/50">
                  <p className="eyebrow">{ev.game}</p>
                  <h3 className="mt-2 text-2xl">{ev.title}</h3>
                  <dl className="mt-5 flex-1 space-y-2 text-muted-foreground">
                    <div className="flex justify-between gap-2"><dt>Format</dt><dd className="font-semibold text-foreground">{ev.format}</dd></div>
                    <div className="flex justify-between gap-2"><dt>When</dt><dd className="text-right font-semibold text-foreground">{ev.when}</dd></div>
                    <div className="flex justify-between gap-2"><dt>Slots</dt><dd className="font-semibold text-foreground">{ev.slots}</dd></div>
                    <div className="flex justify-between gap-2"><dt>Prize pool</dt><dd className="font-display text-lg font-bold text-accent">{ev.prize}</dd></div>
                  </dl>
                  <Button variant="line" size="lg" className="mt-6 w-full" onClick={() => chooseEvent(ev.game)} aria-label={`Register for ${ev.title}`}>
                    Register
                  </Button>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* REGISTER + LEADERBOARD */}
      <section className="py-20 sm:py-28">
        <div className="container-buff grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div id="register" className="scroll-mt-24" aria-labelledby="register-heading">
            <SectionHeading eyebrow="Registration" title={<span id="register-heading">Lock in your squad.</span>} />
            {done ? (
              <div
                ref={successRef}
                tabIndex={-1}
                role="status"
                className="mt-8 rounded-2xl border border-success/50 bg-card p-8 outline-none"
              >
                <CheckCircle2 aria-hidden="true" className="h-10 w-10 text-success" />
                <p className="mt-4 eyebrow">Entry {done.ref}</p>
                <h3 className="mt-2 text-3xl">{done.teamName} is in.</h3>
                <p className="mt-3 text-muted-foreground">
                  {done.players} player{done.players === 1 ? "" : "s"} registered for {done.game}. In a live version, a
                  confirmation would go to {done.email}.
                </p>
                <PrototypeNote className="mt-5">Prototype registration — no data was sent or stored.</PrototypeNote>
                <Button variant="line" size="lg" className="mt-6" onClick={() => setDone(null)}>
                  Register another team
                </Button>
              </div>
            ) : (
              <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-8 grid gap-5 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2 sm:p-8">
                <p className="text-sm text-muted-foreground sm:col-span-2">
                  Fields marked <span className="text-primary-soft">*</span> are required.
                </p>
                <TextField id="teamName" label="Team name" required autoComplete="organization" error={errors["teamName"]} shellClassName="sm:col-span-2" />
                <TextField id="captain" label="Captain name" required autoComplete="name" error={errors["captain"]} />
                <TextField id="email" label="Email" type="email" required autoComplete="email" error={errors["email"]} />
                <TextField id="phone" label="Phone" type="tel" required autoComplete="tel" inputMode="tel" error={errors["phone"]} />
                <FieldShell id="game" label="Game" required error={errors["game"]}>
                  <select
                    id="game"
                    name="game"
                    value={game}
                    onChange={(e) => setGame(e.target.value as Game | "")}
                    aria-required="true"
                    aria-invalid={errors["game"] ? true : undefined}
                    aria-describedby={errors["game"] ? "game-error" : undefined}
                    className={cn(fieldInputClass, "appearance-none")}
                  >
                    <option value="">Choose a game</option>
                    {GAMES.map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </FieldShell>
                <TextField
                  id="players"
                  label="Number of players"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={7}
                  required
                  error={errors["players"]}
                  {...(rule ? { hint: rule.format } : {})}
                  shellClassName="sm:col-span-2"
                />
                <Button type="submit" variant="buff" size="xl" className="sm:col-span-2">
                  Register squad
                </Button>
              </form>
            )}
          </div>

          <div id="leaderboard" className="scroll-mt-24" aria-labelledby="leaderboard-heading">
            <div className="flex items-end justify-between gap-3">
              <SectionHeading eyebrow="Season 01" title={<span id="leaderboard-heading">Leaderboard.</span>} />
              <PrototypeBadge label="Demo data" />
            </div>
            <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card">
              <table className="w-full text-left">
                <caption className="sr-only">Demo leaderboard: top five players by tournament wins. Prototype data, not real players.</caption>
                <thead className="border-b border-border bg-surface">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-display text-sm uppercase tracking-[0.16em] text-muted-foreground">Rank</th>
                    <th scope="col" className="px-5 py-3 font-display text-sm uppercase tracking-[0.16em] text-muted-foreground">Player</th>
                    <th scope="col" className="px-5 py-3 text-right font-display text-sm uppercase tracking-[0.16em] text-muted-foreground">Wins</th>
                  </tr>
                </thead>
                <tbody>
                  {LEADERBOARD.map((row, i) => (
                    <tr key={row.name} className={cn("border-b border-border last:border-0", i === 0 && "bg-gradient-buff-soft")}>
                      <td className={cn("px-5 py-4 font-display text-2xl font-extrabold", i === 0 ? "text-accent" : "text-muted-foreground")}>
                        {row.rank}
                      </td>
                      <th scope="row" className="px-5 py-4 font-display text-xl font-bold uppercase tracking-wide">
                        {row.name}
                        {i === 0 && <span className="ml-2 align-middle text-xs font-semibold tracking-[0.14em] text-accent">Top seed</span>}
                      </th>
                      <td className="px-5 py-4 text-right font-display text-xl font-bold tabular-nums">{row.wins}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <PrototypeNote className="mt-4">Names and win counts are demo data for this prototype — not real players.</PrototypeNote>
          </div>
        </div>
      </section>
    </>
  );
}
