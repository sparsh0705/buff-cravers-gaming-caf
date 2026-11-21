import { CONSOLE_STATIONS, PC_STATIONS } from "./validation";

export type GamingType = "pc" | "console";

/** Prototype opening hours: daily 10:00 to 24:00 (midnight). */
export const OPEN_HOUR = 10;
export const CLOSE_HOUR = 24;

export const DURATIONS = [1, 2, 3, 5] as const;
export type Duration = (typeof DURATIONS)[number];

/** Prototype per-player pricing, matching the Gaming page packages. */
export const DURATION_PRICE: Record<Duration, number> = { 1: 99, 2: 179, 3: 249, 5: 399 };

export const SQUAD_SIZES = ["1", "2", "3", "4", "5+"] as const;
export type SquadSize = (typeof SQUAD_SIZES)[number];

export function startTimes(): string[] {
  const out: string[] = [];
  for (let h = OPEN_HOUR; h < CLOSE_HOUR; h++) out.push(`${String(h).padStart(2, "0")}:00`);
  return out;
}

export function formatHour(time: string): string {
  const h = Number(time.slice(0, 2));
  const suffix = h >= 12 && h < 24 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:00 ${suffix}`;
}

/** A session must end by closing time. */
export function endsBeforeClose(startTime: string, duration: number): boolean {
  const h = Number(startTime.slice(0, 2));
  return h >= OPEN_HOUR && h + duration <= CLOSE_HOUR;
}

/** Local YYYY-MM-DD for today. */
export function todayISO(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isSlotInFuture(date: string, startTime: string, now: Date = new Date()): boolean {
  const today = todayISO(now);
  if (date < today) return false;
  if (date > today) return true;
  return Number(startTime.slice(0, 2)) > now.getHours();
}

export function generateRef(prefix: "BC" | "BO" | "TR", rand: () => number = Math.random): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 4; i++) code += alphabet[Math.floor(rand() * alphabet.length)] ?? "X";
  return `${prefix}-${code}`;
}

export function assignStation(type: GamingType, rand: () => number = Math.random): string {
  const max = type === "pc" ? PC_STATIONS : CONSOLE_STATIONS;
  const n = Math.floor(rand() * max) + 1;
  return `${type === "pc" ? "PC" : "CON"}-${String(n).padStart(2, "0")}`;
}

export function estimateTotal(duration: Duration, squad: SquadSize, exactPlayers?: number): number {
  const players = squad === "5+" ? (exactPlayers ?? 5) : Number(squad);
  return DURATION_PRICE[duration] * players;
}

export interface PrototypeReservation {
  ref: string;
  type: GamingType;
  date: string;
  time: string;
  duration: Duration;
  stations: string[];
}

export const PROTOTYPE_BOOKINGS_KEY = "buff-cravers-prototype-bookings-v2";

export function stationsNeeded(type: GamingType, players: number): number {
  return type === "pc" ? players : Math.ceil(players / 4);
}

function hourOf(time: string): number {
  return Number(time.slice(0, 2));
}

export function sessionsOverlap(startA: string, durationA: number, startB: string, durationB: number): boolean {
  const a0 = hourOf(startA);
  const a1 = a0 + durationA;
  const b0 = hourOf(startB);
  const b1 = b0 + durationB;
  return a0 < b1 && b0 < a1;
}

export function stationIds(type: GamingType): string[] {
  const max = type === "pc" ? PC_STATIONS : CONSOLE_STATIONS;
  const prefix = type === "pc" ? "PC" : "CON";
  return Array.from({ length: max }, (_, i) => `${prefix}-${String(i + 1).padStart(2, "0")}`);
}

export function availableStations(
  type: GamingType,
  date: string,
  time: string,
  duration: Duration,
  reservations: PrototypeReservation[],
): string[] {
  const occupied = new Set(
    reservations
      .filter((r) => r.type === type && r.date === date && sessionsOverlap(time, duration, r.time, r.duration))
      .flatMap((r) => r.stations),
  );
  return stationIds(type).filter((station) => !occupied.has(station));
}

export function allocateStations(
  type: GamingType,
  players: number,
  date: string,
  time: string,
  duration: Duration,
  reservations: PrototypeReservation[],
): string[] | null {
  const needed = stationsNeeded(type, players);
  const available = availableStations(type, date, time, duration, reservations);
  return available.length >= needed ? available.slice(0, needed) : null;
}
