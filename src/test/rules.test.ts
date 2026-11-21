import { describe, expect, it } from "vitest";

import { endsBeforeClose, estimateTotal, generateRef, isSlotInFuture } from "@/lib/booking";
import { addLine, cartCount, cartSubtotal, setLineQty } from "@/lib/cart";
import { MENU_ITEMS, filterMenu } from "@/lib/menu-data";
import { isValidStation, orderSchema, tournamentSchema } from "@/lib/validation";

describe("station ordering", () => {
  it("requires a station number when 'Bring to my station' is chosen", () => {
    const r = orderSchema.safeParse({ name: "Arjun", phone: "9876543210", method: "station" });
    expect(r.success).toBe(false);
  });

  it("does not require a station for counter pick-up", () => {
    const r = orderSchema.safeParse({ name: "Arjun", phone: "9876543210", method: "counter" });
    expect(r.success).toBe(true);
  });

  it("accepts PC-01 to PC-24 and CON-01 to CON-06 only", () => {
    expect(isValidStation("PC-07")).toBe(true);
    expect(isValidStation("pc7")).toBe(true);
    expect(isValidStation("PC-24")).toBe(true);
    expect(isValidStation("PC-25")).toBe(false);
    expect(isValidStation("CON-06")).toBe(true);
    expect(isValidStation("CON-07")).toBe(false);
  });
});

describe("cart", () => {
  it("adds up the subtotal from menu prices", () => {
    let lines = addLine([], "boss-burger"); // 249
    lines = addLine(lines, "boss-burger"); // 498
    lines = addLine(lines, "mana-shake"); // +179
    expect(cartCount(lines)).toBe(3);
    expect(cartSubtotal(lines, MENU_ITEMS)).toBe(677);
  });

  it("removes an item when its quantity drops to zero", () => {
    const lines = setLineQty(addLine([], "gg-loaded-fries"), "gg-loaded-fries", 0);
    expect(lines).toHaveLength(0);
  });

  it("keeps the featured prices from the brief", () => {
    const price = (id: string) => MENU_ITEMS.find((i) => i.id === id)?.price;
    expect(price("boss-burger")).toBe(249);
    expect(price("gg-loaded-fries")).toBe(169);
    expect(price("mana-shake")).toBe(179);
    expect(price("respawn-combo")).toBe(399);
  });

  it("filters the menu by category", () => {
    expect(filterMenu("coffee").every((i) => i.category === "coffee")).toBe(true);
    expect(filterMenu("all")).toHaveLength(MENU_ITEMS.length);
  });
});

describe("booking", () => {
  it("sessions must end by midnight", () => {
    expect(endsBeforeClose("19:00", 5)).toBe(true);
    expect(endsBeforeClose("20:00", 5)).toBe(false);
    expect(endsBeforeClose("23:00", 1)).toBe(true);
  });

  it("rejects slots in the past", () => {
    const now = new Date(2026, 10, 20, 15, 30);
    expect(isSlotInFuture("2026-11-20", "15:00", now)).toBe(false);
    expect(isSlotInFuture("2026-11-20", "16:00", now)).toBe(true);
    expect(isSlotInFuture("2026-11-19", "20:00", now)).toBe(false);
  });

  it("generates references like BC-XXXX", () => {
    expect(generateRef("BC")).toMatch(/^BC-[A-Z0-9]{4}$/);
  });

  it("prices packages per player: 1h ₹99, 3h ₹249, 5h ₹399", () => {
    expect(estimateTotal(1, "1")).toBe(99);
    expect(estimateTotal(3, "2")).toBe(498);
    expect(estimateTotal(5, "1")).toBe(399);
    expect(estimateTotal(3, "5+", 8)).toBe(1992);
  });
});

describe("tournament registration", () => {
  const base = { teamName: "Night Owls", captain: "Riya Sen", email: "riya@example.com", phone: "9876543210" };

  it("Valorant squads need 5 to 7 players", () => {
    expect(tournamentSchema.safeParse({ ...base, game: "Valorant", players: 4 }).success).toBe(false);
    expect(tournamentSchema.safeParse({ ...base, game: "Valorant", players: 5 }).success).toBe(true);
    expect(tournamentSchema.safeParse({ ...base, game: "Valorant", players: 8 }).success).toBe(false);
  });

  it("Tekken entries are solo", () => {
    expect(tournamentSchema.safeParse({ ...base, game: "Tekken", players: 1 }).success).toBe(true);
    expect(tournamentSchema.safeParse({ ...base, game: "Tekken", players: 2 }).success).toBe(false);
  });

  it("rejects an invalid email", () => {
    expect(tournamentSchema.safeParse({ ...base, email: "nope", game: "FC", players: 1 }).success).toBe(false);
  });
});
