import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Gamepad2, Monitor, UtensilsCrossed } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

import { FieldShell, TextField, fieldInputClass, focusFirstError } from "@/components/site/FormField";
import { PrototypeNote } from "@/components/site/PrototypeNote";
import { Button } from "@/components/ui/button";
import {
  DURATIONS,
  DURATION_PRICE,
  SQUAD_SIZES,
  PROTOTYPE_BOOKINGS_KEY,
  allocateStations,
  availableStations,
  endsBeforeClose,
  estimateTotal,
  formatHour,
  generateRef,
  isSlotInFuture,
  startTimes,
  todayISO,
  type Duration,
  type GamingType,
  type PrototypeReservation,
  type SquadSize,
} from "@/lib/booking";
import { formatINR } from "@/lib/menu-data";
import { cn } from "@/lib/utils";
import { bookingDetailsSchema, fieldErrors } from "@/lib/validation";

interface BookSearch {
  type?: GamingType;
  duration?: Duration;
  voucher?: string;
}

export const Route = createFileRoute("/book")({
  validateSearch: (search: Record<string, unknown>): BookSearch => {
    const out: BookSearch = {};
    if (search["type"] === "pc" || search["type"] === "console") out.type = search["type"];
    const d = Number(search["duration"]);
    if ((DURATIONS as readonly number[]).includes(d)) out.duration = d as Duration;
    if (typeof search["voucher"] === "string" && /^GAME-[A-Z0-9]{4}$/i.test(search["voucher"])) {
      out.voucher = search["voucher"].toUpperCase();
      out.duration = 1;
    }
    return out;
  },
  head: () => ({
    meta: [
      { title: "Book a Station — PC or Console | Buff Cravers" },
      {
        name: "description",
        content: "Book a Buff Cravers gaming station in under a minute: choose PC or console, pick a time, set your squad size and lock it in.",
      },
      { property: "og:title", content: "Book your station — Buff Cravers" },
      { property: "og:description", content: "Choose your buff, pick a time, bring your squad. You're locked in." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BookPage,
});

const STEPS = ["Choose your buff", "Date & time", "Squad size", "Your details", "Confirmed"] as const;

interface Booking {
  ref: string;
  stations: string[];
  type: GamingType;
  date: string;
  time: string;
  duration: Duration;
  squad: SquadSize;
  players: number;
  name: string;
  voucher?: string;
}

function formatDate(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y ?? 2026, (m ?? 1) - 1, d ?? 1).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function OptionCard({
  name,
  value,
  checked,
  onChange,
  children,
  className,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label
      className={cn(
        "relative flex cursor-pointer rounded-xl border bg-card p-5 transition-[border-color,box-shadow] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
        checked ? "border-primary shadow-glow-purple" : "border-border hover:border-border-strong",
        className,
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      {children}
      {checked && (
        <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-buff">
          <Check aria-hidden="true" className="h-3.5 w-3.5 text-primary-foreground" />
          <span className="sr-only">Selected</span>
        </span>
      )}
    </label>
  );
}

function BookPage() {
  const search = Route.useSearch();
  const includedVoucher = search.voucher;
  const [step, setStep] = useState(search.type ? 1 : 0);
  const [type, setType] = useState<GamingType | null>(search.type ?? null);
  const [date, setDate] = useState("");
  const [minDate, setMinDate] = useState<string | undefined>(undefined);
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState<Duration>(search.duration ?? 1);
  const [squad, setSquad] = useState<SquadSize | null>(null);
  const [exactPlayers, setExactPlayers] = useState(5);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [booking, setBooking] = useState<Booking | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const firstRender = useRef(true);

  useEffect(() => setMinDate(todayISO()), []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const validateStep = (formData?: FormData): Record<string, string> => {
    const e: Record<string, string> = {};
    if (step === 0 && !type) e["type"] = "Choose PC or console gaming";
    if (step === 1) {
      if (!date) e["date"] = "Pick a date";
      if (!time) e["time"] = "Pick a start time";
      if (date && time && !isSlotInFuture(date, time)) e["time"] = "That time has already passed — pick a later slot";
      else if (time && !endsBeforeClose(time, duration))
        e["duration"] = `We close at midnight — a ${duration}-hour session must start by ${formatHour(`${24 - duration}:00`)}`;
    }
    if (step === 2) {
      if (!squad) e["squad"] = "Choose your squad size";
      if (squad === "5+" && (!Number.isInteger(exactPlayers) || exactPlayers < 5 || exactPlayers > 24)) {
        e["exactPlayers"] = "Enter a squad size from 5 to 24 players";
      }
    }
    if (step === 3 && formData) {
      const parsed = bookingDetailsSchema.safeParse({
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        phone: String(formData.get("phone") ?? ""),
      });
      if (!parsed.success) Object.assign(e, fieldErrors(parsed.error));
    }
    return e;
  };

  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const errs = validateStep(fd);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      focusFirstError(formRef.current, errs);
      return;
    }
    if (step === 3 && type && squad) {
      const players = squad === "5+" ? exactPlayers : Number(squad);
      let reservations: PrototypeReservation[] = [];
      try {
        const stored = window.localStorage.getItem(PROTOTYPE_BOOKINGS_KEY);
        if (stored) reservations = JSON.parse(stored) as PrototypeReservation[];
      } catch {
        reservations = [];
      }
      const stations = allocateStations(type, players, date, time, duration, reservations);
      if (!stations) {
        const remaining = availableStations(type, date, time, duration, reservations).length;
        const needed = type === "pc" ? players : Math.ceil(players / 4);
        setErrors({ availability: `Only ${remaining} ${type === "pc" ? "PC" : "console"} station${remaining === 1 ? " is" : "s are"} available for this overlapping time. Your squad needs ${needed}. Pick another time or reduce the squad size.` });
        return;
      }
      const ref = generateRef("BC");
      try {
        window.localStorage.setItem(PROTOTYPE_BOOKINGS_KEY, JSON.stringify([...reservations, { ref, type, date, time, duration, stations }]));
      } catch { /* device-local prototype can still continue */ }
      setBooking({ ref, stations, type, date, time, duration, squad, players, name: String(fd.get("name") ?? "").trim(), voucher: includedVoucher });
    }
    setStep((s) => Math.min(s + 1, 4));
  };

  const reset = () => {
    setBooking(null);
    setType(null);
    setDate("");
    setTime("");
    setDuration(1);
    setSquad(null);
    setExactPlayers(5);
    setErrors({});
    setStep(0);
  };

  const typeLabel = type === "pc" ? "PC gaming" : type === "console" ? "Console gaming" : "—";

  return (
    <section className="relative min-h-svh overflow-hidden bg-arena-grid pb-24 pt-32">
      <div aria-hidden="true" className="absolute -top-40 left-1/2 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-gradient-buff-soft blur-3xl" />
      <div className="container-buff relative">
        <p className="eyebrow">Station booking</p>
        <h1 className="mt-3 text-5xl sm:text-7xl">
          Book your <span className="text-gradient-buff">station.</span>
        </h1>

        {/* Progress */}
        <ol className="mt-10 grid grid-cols-5 gap-2" aria-label="Booking progress">
          {STEPS.map((label, i) => {
            const state = i < step ? "done" : i === step ? "current" : "todo";
            return (
              <li key={label} aria-current={state === "current" ? "step" : undefined}>
                <span
                  className={cn(
                    "block h-1.5 rounded-full",
                    state === "todo" ? "bg-border-strong" : "bg-gradient-buff",
                  )}
                />
                <span
                  className={cn(
                    "mt-2 hidden font-display text-xs font-semibold uppercase tracking-[0.14em] sm:block",
                    state === "current" ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {i + 1}. {label}
                  {state === "done" && <span className="sr-only"> (completed)</span>}
                </span>
              </li>
            );
          })}
        </ol>
        <p className="mt-3 text-sm text-muted-foreground sm:hidden">
          Step {step + 1} of {STEPS.length}: {STEPS[step]}
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          {step < 4 ? (
            <form ref={formRef} noValidate onSubmit={onSubmit} className="rounded-2xl border border-border bg-card/90 p-6 backdrop-blur sm:p-10">
              <p className="eyebrow">Step {step + 1} of 4</p>
              <h2 ref={headingRef} tabIndex={-1} className="mt-2 text-3xl outline-none sm:text-5xl">
                {step === 0 && "Choose your buff"}
                {step === 1 && "Select date & time"}
                {step === 2 && "Squad size"}
                {step === 3 && "Your details"}
              </h2>

              <div className="mt-8">
                {step === 0 && (
                  <fieldset aria-describedby={errors["type"] ? "type-error" : undefined}>
                    <legend className="sr-only">Gaming type</legend>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {(
                        [
                          { id: "pc", label: "PC gaming", sub: "240Hz rigs · competitive & ranked", Icon: Monitor },
                          { id: "console", label: "Console gaming", sub: "Big-screen lounges · up to 4 players", Icon: Gamepad2 },
                        ] as const
                      ).map(({ id, label, sub, Icon }) => (
                        <OptionCard key={id} name="type" value={id} checked={type === id} onChange={() => setType(id)} className="flex-col gap-3 p-6">
                          <Icon aria-hidden="true" className="h-8 w-8 text-accent" />
                          <span className="font-display text-2xl font-bold uppercase">{label}</span>
                          <span className="text-muted-foreground">{sub}</span>
                        </OptionCard>
                      ))}
                    </div>
                    {errors["type"] && <p id="type-error" className="mt-3 text-sm font-medium text-destructive">{errors["type"]}</p>}
                  </fieldset>
                )}

                {step === 1 && (
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FieldShell id="date" label="Date" required error={errors["date"]}>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        value={date}
                        min={minDate}
                        onChange={(e) => setDate(e.target.value)}
                        aria-required="true"
                        aria-invalid={errors["date"] ? true : undefined}
                        aria-describedby={errors["date"] ? "date-error" : undefined}
                        className={cn(fieldInputClass, "[color-scheme:dark]")}
                      />
                    </FieldShell>
                    <FieldShell id="time" label="Start time" required error={errors["time"]} hint="Open daily 10 AM – midnight">
                      <select
                        id="time"
                        name="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        aria-required="true"
                        aria-invalid={errors["time"] ? true : undefined}
                        aria-describedby={errors["time"] ? "time-error" : "time-hint"}
                        className={fieldInputClass}
                      >
                        <option value="">Select a time</option>
                        {startTimes().map((t) => (
                          <option key={t} value={t}>{formatHour(t)}</option>
                        ))}
                      </select>
                    </FieldShell>
                    <fieldset className="sm:col-span-2" aria-describedby={errors["duration"] ? "duration-error" : includedVoucher ? "voucher-duration-hint" : undefined}>
                      <legend className="text-sm font-medium">
                        Duration <span className="text-primary-soft" aria-hidden="true">*</span>
                      </legend>
                      <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {DURATIONS.map((d) => (
                          includedVoucher && d !== 1 ? null : (
                            <OptionCard key={d} name="duration" value={String(d)} checked={duration === d} onChange={() => !includedVoucher && setDuration(d)} className="flex-col p-4">
                              <span className="font-display text-2xl font-bold">{d}h</span>
                              <span className="text-sm text-muted-foreground">
                                {includedVoucher ? "Included with Respawn Combo" : `${formatINR(DURATION_PRICE[d])} / player`}
                              </span>
                            </OptionCard>
                          )
                        ))}
                      </div>
                      {includedVoucher && (
                        <p id="voucher-duration-hint" className="mt-3 text-sm text-primary-soft">
                          Voucher {includedVoucher} covers one 1-hour PC or console session, so the duration is locked to 1 hour.
                        </p>
                      )}
                      {errors["duration"] && <p id="duration-error" className="mt-3 text-sm font-medium text-destructive">{errors["duration"]}</p>}
                    </fieldset>
                  </div>
                )}

                {step === 2 && (
                  <fieldset aria-describedby={errors["squad"] ? "squad-error" : "squad-hint"}>
                    <legend className="sr-only">How many players?</legend>
                    <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                      {SQUAD_SIZES.map((s) => (
                        <OptionCard key={s} name="squad" value={s} checked={squad === s} onChange={() => { setSquad(s); if (s !== "5+") setExactPlayers(5); }} className="flex-col items-center justify-center py-7">
                          <span className="font-display text-4xl font-extrabold">{s}</span>
                          <span className="text-sm text-muted-foreground">{s === "1" ? "Solo" : "players"}</span>
                        </OptionCard>
                      ))}
                    </div>
                    {squad === "5+" && (
                      <div className="mt-5 max-w-xs">
                        <FieldShell id="exactPlayers" label="Exact number of players" required error={errors["exactPlayers"]} hint="Enter 5–24 players so pricing uses your real squad size.">
                          <input
                            id="exactPlayers"
                            name="exactPlayers"
                            type="number"
                            min={5}
                            max={24}
                            step={1}
                            inputMode="numeric"
                            value={exactPlayers}
                            onChange={(e) => setExactPlayers(Number(e.target.value))}
                            aria-required="true"
                            aria-invalid={errors["exactPlayers"] ? true : undefined}
                            aria-describedby={errors["exactPlayers"] ? "exactPlayers-error" : "exactPlayers-hint"}
                            className={fieldInputClass}
                          />
                        </FieldShell>
                      </div>
                    )}
                    <p id="squad-hint" className="mt-4 text-muted-foreground">
                      {type === "console"
                        ? "Console lounges seat up to 4. Squads of 5+ get neighbouring lounges."
                        : "Squads get neighbouring PCs so you can comms without headsets."}
                    </p>
                    {errors["squad"] && <p id="squad-error" className="mt-3 text-sm font-medium text-destructive">{errors["squad"]}</p>}
                  </fieldset>
                )}

                {step === 3 && (
                  <div className="grid gap-5 sm:grid-cols-2">
                    <TextField id="name" label="Name" required autoComplete="name" error={errors["name"]} shellClassName="sm:col-span-2" />
                    <TextField id="email" label="Email" type="email" required autoComplete="email" error={errors["email"]} />
                    <TextField id="phone" label="Phone" type="tel" required autoComplete="tel" inputMode="tel" error={errors["phone"]} />
                  </div>
                )}
              </div>

              {errors["availability"] && (
                <p role="alert" className="mt-6 rounded-xl border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
                  {errors["availability"]}
                </p>
              )}

              <div className="mt-10 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between">
                {step > 0 ? (
                  <Button type="button" variant="line" size="lg" onClick={() => { setErrors({}); setStep((s) => s - 1); }}>
                    <ArrowLeft aria-hidden="true" /> Back
                  </Button>
                ) : (
                  <span />
                )}
                <Button type="submit" variant="buff" size="xl">
                  {step === 3 ? "Lock it in" : "Continue"} <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            </form>
          ) : (
            booking && (
              <div className="rounded-2xl border-buff p-6 shadow-glow-purple sm:p-10" role="status">
                <CheckCircle2 aria-hidden="true" className="h-12 w-12 text-success" />
                <h2 ref={headingRef} tabIndex={-1} className="mt-5 text-5xl outline-none sm:text-7xl">
                  You're <span className="text-gradient-buff">locked in.</span>
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  See you soon, {booking.name.split(" ")[0]}. Show this reference at the counter.
                </p>
                <p className="mt-6 inline-block rounded-lg border border-border-strong bg-surface px-5 py-3 font-display text-3xl font-extrabold tracking-[0.12em]">
                  <span className="sr-only">Booking reference </span>
                  {booking.ref}
                </p>
                <dl className="mt-8 grid gap-3 sm:grid-cols-3">
                  {[
                    ["Gaming type", booking.type === "pc" ? "PC gaming" : "Console gaming"],
                    ["Date", formatDate(booking.date)],
                    ["Time", formatHour(booking.time)],
                    ["Duration", `${booking.duration} hour${booking.duration === 1 ? "" : "s"}`],
                    ["Squad size", booking.players === 1 ? "Solo" : `${booking.players} players`],
                    [booking.stations.length === 1 ? "Your station" : "Your stations", booking.stations.join(", ")],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-xl border border-border bg-surface p-4">
                      <dt className="text-sm text-muted-foreground">{k}</dt>
                      <dd className="mt-1 font-display text-lg font-bold uppercase">{v}</dd>
                    </div>
                  ))}
                </dl>
                {booking.voucher && (
                  <div className="mt-6 rounded-xl border border-primary/60 bg-surface p-4">
                    <p className="eyebrow">Respawn Combo benefit applied</p>
                    <p className="mt-2 font-display text-xl font-bold uppercase">₹99 gaming credit applied</p>
                    <p className="mt-1 text-sm text-muted-foreground">Voucher {booking.voucher} covers one player's 1-hour session. Extra players are charged at the normal ₹99/player prototype rate.</p>
                  </div>
                )}
                <PrototypeNote className="mt-6">
                  Prototype booking — these stations are held only in this browser so overlapping demo bookings on this device cannot reuse them. Nothing was charged; this is not a real multi-user/server reservation.
                </PrototypeNote>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button asChild variant="buff" size="xl">
                    <Link to="/menu" search={{ deliver: "station", station: booking.stations[0] }}>
                      <UtensilsCrossed aria-hidden="true" /> Add food to session
                    </Link>
                  </Button>
                  <Button variant="line" size="xl" onClick={reset}>
                    Book another
                  </Button>
                </div>
              </div>
            )
          )}

          {/* Summary */}
          <aside aria-label="Booking summary" className="h-fit rounded-2xl border border-border bg-surface p-6 lg:sticky lg:top-24">
            <h2 className="font-display text-xl font-bold uppercase">Your session</h2>
            <dl className="mt-5 space-y-3">
              {[
                ["Type", typeLabel],
                ["Date", date ? formatDate(date) : "—"],
                ["Start", time ? formatHour(time) : "—"],
                ["Duration", `${duration} hour${duration === 1 ? "" : "s"}`],
                ["Squad", squad ? (squad === "1" ? "Solo" : squad === "5+" ? `${exactPlayers} players` : `${squad} players`) : "—"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-border pb-3">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-right font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex items-baseline justify-between">
              <span className="text-muted-foreground">Estimate</span>
              <span className="font-display text-3xl font-extrabold">
                {includedVoucher
                  ? formatINR(Math.max(0, estimateTotal(1, squad ?? "1", exactPlayers) - DURATION_PRICE[1]))
                  : formatINR(estimateTotal(duration, squad ?? "1", exactPlayers))}
              </span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {includedVoucher
                ? `Voucher ${includedVoucher} applies a ${formatINR(DURATION_PRICE[1])} credit for one player. Prototype pricing · pay any remaining amount at the counter.`
                : `Prototype pricing · pay at the counter.`}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
