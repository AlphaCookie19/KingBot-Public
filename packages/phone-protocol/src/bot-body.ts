/** Every body a bot can wear: the gradient catalog, the festival bodies and the object avatars. */

import { z } from "zod";

import { DEFAULT_MASCOT_BODY, MASCOT_BODY_IDS } from "./mascot-bodies.ts";
import { CARVED_BODY_IDS, CUTIES_BODY_IDS, DIWALI_BODY_IDS, HALLOWEEN_BODY_IDS, HEROES_BODY_IDS, MYTH_BODY_IDS, NIGHT_BODY_IDS, LEGENDS_BODY_IDS, CRITTERS_BODY_IDS, SUPERS_BODY_IDS, ANIME_BODY_IDS, DINOS_BODY_IDS, type CarvedBodyId } from "./carved-bodies.ts";
import { OBJECT_BODY_IDS, type ObjectBodyId } from "./object-bodies.ts";
import type { MausColor } from "./wire.ts";

export const BOT_BODY_IDS = [...MASCOT_BODY_IDS, ...CARVED_BODY_IDS, ...OBJECT_BODY_IDS] as const;

export type BotBodyId = (typeof BOT_BODY_IDS)[number];

/** The bodies a look picker always offers, in its order: the shapes, then the objects. */
// PEAK FORK: the body KingBot's bots wear unless someone picks another: the sticker-style Peak from the Cuties pack
// (scripts/mascot-bodies/cuties.ts). New bots get it (server/bot-look.ts) and a bot with no body shows it (wornBody in
// src/lib/festival-dress.ts). Upstream's DEFAULT_MASCOT_BODY (the cursor) stays the fallback for an unknown id.
export const PEAK_DEFAULT_BODY: CarvedBodyId = "crowny"; // KINGBOT: the crown (was the Peak mountain "peakling")

// PEAK FORK: KingBot's sticker-style Cuties sit with the everyday shapes in the picker.
export const EVERYDAY_BODY_IDS = [...MASCOT_BODY_IDS, ...HEROES_BODY_IDS, ...MYTH_BODY_IDS, ...NIGHT_BODY_IDS, ...LEGENDS_BODY_IDS, ...CRITTERS_BODY_IDS, ...SUPERS_BODY_IDS, ...ANIME_BODY_IDS, ...DINOS_BODY_IDS, ...CUTIES_BODY_IDS, ...OBJECT_BODY_IDS] as const; // KINGBOT: heroes first

export const botBodySchema = z.enum(BOT_BODY_IDS);

/** Runtime-safe read of an untrusted persisted or streamed body id. */
export function botBodyId(value: unknown): BotBodyId {
  return botBodySchema.safeParse(value).data ?? DEFAULT_MASCOT_BODY;
}

export function isCarvedBody(value: unknown): value is CarvedBodyId {
  return (CARVED_BODY_IDS as readonly unknown[]).includes(value);
}

export function isObjectBody(value: unknown): value is ObjectBodyId {
  return (OBJECT_BODY_IDS as readonly unknown[]).includes(value);
}

export type CostumeColor = Exclude<MausColor, "silver" | "chrome">;

/** A festival skin's own bodies, and the costume each bot colour wears while "Dress my bots up" is on with it. */
const festival = <Id extends CarvedBodyId>(bodies: readonly Id[], costumes: Record<CostumeColor, NoInfer<Id>>) => ({ bodies, costumes });

/** Keyed by the skin id that turns each festival on. */
export const FESTIVALS = {
  halloween: festival(HALLOWEEN_BODY_IDS, {
    orange: "pumpkin",
    purple: "ghost",
    teal: "witch",
    red: "bat",
    blue: "cat",
    cyan: "skull",
    green: "monster",
    yellow: "mummy",
    coral: "vampire",
    pink: "spider",
  }),
  diwali: festival(DIWALI_BODY_IDS, {
    orange: "laddu",
    purple: "chakri",
    teal: "karanji",
    red: "rocket",
    blue: "bomb",
    cyan: "chakli",
    green: "anaar",
    yellow: "katli",
    coral: "jalebi",
    pink: "sparkler",
  }),
};

export type FestivalId = keyof typeof FESTIVALS;

export const FESTIVAL_IDS = Object.keys(FESTIVALS) as FestivalId[];

export function isFestival(value: unknown): value is FestivalId {
  return typeof value === "string" && Object.hasOwn(FESTIVALS, value);
}
