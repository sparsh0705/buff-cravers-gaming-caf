import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

import heroArena from "@/assets/hero-arena.jpg";
import { TextAreaField, TextField, focusFirstError } from "@/components/site/FormField";
import { PageHero } from "@/components/site/PageHero";
import { PrototypeBadge, PrototypeNote } from "@/components/site/PrototypeNote";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { contactSchema, fieldErrors } from "@/lib/validation";

interface ContactSearch {
  subject?: string;
}

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): ContactSearch =>
    typeof search["subject"] === "string" ? { subject: search["subject"].slice(0, 120) } : {},
  head: () => ({
    meta: [
      { title: "Contact — Need a Buff? Hit Us Up | Buff Cravers" },
      {
        name: "description",
        content: "Questions about bookings, squad sessions, tournaments or the menu? Send Buff Cravers a message.",
      },
      { property: "og:title", content: "Need a buff? Hit us up — Buff Cravers" },
      { property: "og:description", content: "Location, hours and a direct line to the Buff Cravers crew." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const INFO = [
  { Icon: MapPin, title: "Location", lines: ["Level 2, Respawn Arcade", "100 Feet Road, Indiranagar", "Bengaluru 560038"] },
  { Icon: Phone, title: "Phone", lines: ["+91 00000 00000"] },
  { Icon: Mail, title: "Email", lines: ["hello@buffcravers.example"] },
  { Icon: Clock, title: "Opening hours", lines: ["Open daily", "10:00 AM – 12:00 AM"] },
];

function ContactPage() {
  const { subject } = Route.useSearch();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sentTo, setSentTo] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = contactSchema.safeParse({
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      subject: String(fd.get("subject") ?? "") || undefined,
      message: String(fd.get("message") ?? ""),
    });
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      focusFirstError(formRef.current, errs);
      return;
    }
    setErrors({});
    setSentTo(parsed.data.name);
    window.setTimeout(() => successRef.current?.focus(), 50);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Need a buff?
            <span className="block text-gradient-buff">Hit us up.</span>
          </>
        }
        lead="Bookings, squad sessions, tournament questions or menu requests — the crew replies fast."
        image={heroArena}
        imageAlt="The Buff Cravers gaming arena"
        className="min-h-[64svh]"
      />

      <section className="py-20 sm:py-28">
        <div className="container-buff grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-3xl sm:text-4xl">Find the lobby</h2>
              <PrototypeBadge label="Fictional details" />
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {INFO.map(({ Icon, title, lines }, i) => (
                <Reveal as="li" key={title} delay={i * 60}>
                  <div className="flex gap-4 rounded-xl border border-border bg-card p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-buff-soft">
                      <Icon aria-hidden="true" className="h-5 w-5 text-accent" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold uppercase tracking-wide">{title}</h3>
                      {lines.map((l) => (
                        <p key={l} className="text-muted-foreground">{l}</p>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
            <PrototypeNote className="mt-6">
              Buff Cravers is a concept brand. The address, phone number and email above are placeholders and do not
              belong to a real business.
            </PrototypeNote>
          </div>

          <div>
            <h2 className="text-3xl sm:text-4xl">Send a message</h2>
            {sentTo ? (
              <div ref={successRef} tabIndex={-1} role="status" className="mt-8 rounded-2xl border border-success/50 bg-card p-8 outline-none">
                <CheckCircle2 aria-hidden="true" className="h-10 w-10 text-success" />
                <h3 className="mt-4 text-3xl">Message received, {sentTo}.</h3>
                <p className="mt-3 text-muted-foreground">
                  Thanks for reaching out. In the live version, the crew would reply within a day.
                </p>
                <PrototypeNote className="mt-5">Prototype form — your message wasn't sent anywhere.</PrototypeNote>
                <Button variant="line" size="lg" className="mt-6" onClick={() => setSentTo(null)}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-8 grid gap-5 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2 sm:p-8">
                <p className="text-sm text-muted-foreground sm:col-span-2">
                  Fields marked <span className="text-primary-soft">*</span> are required.
                </p>
                <TextField id="name" label="Name" required autoComplete="name" error={errors["name"]} />
                <TextField id="email" label="Email" type="email" required autoComplete="email" error={errors["email"]} />
                <TextField id="subject" label="Subject" defaultValue={subject ?? ""} error={errors["subject"]} shellClassName="sm:col-span-2" />
                <div className="sm:col-span-2">
                  <TextAreaField id="message" label="Message" required rows={6} error={errors["message"]} />
                </div>
                <Button type="submit" variant="buff" size="xl" className="sm:col-span-2">
                  Send message
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
