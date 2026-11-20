import { z } from "zod";

/** 24 PCs (PC-01…PC-24) and 6 console stations (CON-01…CON-06). */
export const PC_STATIONS = 24;
export const CONSOLE_STATIONS = 6;

export function normalizeStation(raw: string): string {
  const cleaned = raw.trim().toUpperCase().replace(/\s+/g, "");
  const match = /^(PC|CON)-?(\d{1,2})$/.exec(cleaned);
  if (!match) return cleaned;
  return `${match[1]}-${match[2]!.padStart(2, "0")}`;
}

export function isValidStation(raw: string): boolean {
  const s = normalizeStation(raw);
  const match = /^(PC|CON)-(\d{2})$/.exec(s);
  if (!match) return false;
  const n = Number(match[2]);
  const max = match[1] === "PC" ? PC_STATIONS : CONSOLE_STATIONS;
  return n >= 1 && n <= max;
}

const phone = z
  .string()
  .trim()
  .min(1, "Phone number is required")
  .refine((v) => /^\+?\d{10,13}$/.test(v.replace(/[\s-]/g, "")), {
    message: "Enter a valid phone number (10 digits, optional +91)",
  });

const email = z
  .string()
  .trim()
  .min(1, "Email is required")
  .max(255, "Email is too long")
  .email("Enter a valid email address");

const name = z
  .string()
  .trim()
  .min(2, "Name is required")
  .max(80, "Name must be under 80 characters");

export const ORDER_METHODS = ["counter", "station"] as const;
export type OrderMethod = (typeof ORDER_METHODS)[number];

export const orderSchema = z
  .object({
    name,
    phone,
    method: z.enum(ORDER_METHODS),
    station: z.string().trim().max(10).optional(),
    notes: z.string().trim().max(300, "Keep notes under 300 characters").optional(),
  })
  .superRefine((data, ctx) => {
    if (data.method !== "station") return;
    if (!data.station) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["station"],
        message: "Station number is required for station delivery",
      });
    } else if (!isValidStation(data.station)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["station"],
        message: "Use a station like PC-07 (PC-01 to PC-24) or CON-02 (CON-01 to CON-06)",
      });
    }
  });

export const bookingDetailsSchema = z.object({ name, email, phone });

export const GAMES = ["Valorant", "CS2", "Tekken", "FC"] as const;
export type Game = (typeof GAMES)[number];

/** Roster rules per game: team games allow up to 2 subs. */
export const ROSTER_RULES: Record<Game, { min: number; max: number; format: string }> = {
  Valorant: { min: 5, max: 7, format: "5v5 · 5 players + up to 2 subs" },
  CS2: { min: 5, max: 7, format: "5v5 · 5 players + up to 2 subs" },
  Tekken: { min: 1, max: 1, format: "1v1 · solo entry" },
  FC: { min: 1, max: 2, format: "1v1 or 2v2 co-op" },
};

export const tournamentSchema = z
  .object({
    teamName: z.string().trim().min(2, "Team name is required").max(40, "Keep it under 40 characters"),
    captain: name,
    email,
    phone,
    game: z.enum(GAMES, { errorMap: () => ({ message: "Choose a game" }) }),
    players: z.coerce
      .number({ invalid_type_error: "Enter the number of players" })
      .int("Whole numbers only"),
  })
  .superRefine((data, ctx) => {
    const rule = ROSTER_RULES[data.game];
    if (data.players < rule.min || data.players > rule.max) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["players"],
        message:
          rule.min === rule.max
            ? `${data.game} entries are ${rule.min} player`
            : `${data.game} needs ${rule.min}–${rule.max} players`,
      });
    }
  });

export const contactSchema = z.object({
  name,
  email,
  subject: z.string().trim().max(120, "Subject must be under 120 characters").optional(),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters")
    .max(1000, "Message must be under 1000 characters"),
});

/** Turns a zod error into { field: firstMessage }. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
