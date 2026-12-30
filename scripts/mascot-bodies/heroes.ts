/**
 * KINGBOT: the "Heroes" pack: a crown and twelve original fantasy characters, sticker-style, for KingBot's bots.
 * All designs are original; none copies a character from any game, film or book. Drawn with the same distance-field kit as
 * the other packs (draw.ts), so the generator turns each into flat layers with a blinking, glancing face.
 *
 * Every drawing lives in a 240-unit square centred on x = 120. Draw order is bottom first.
 * "body" is the bot's own colour; any hex is a fixed colour; 8-digit hex adds transparency (shading, blush).
 * Each hero lists its pieces under a comment, so to change a hero edit only its own section.
 *
 * Loaded by `node --experimental-strip-types`, so only erasable type syntax.
 */

import { box, circle, ellipse, grow, intersect, mirror, polygon, polyStroke, smooth, stroke, subtract, union } from "./draw.ts"
import { type Def } from "./carved.ts"

const OUTLINE = "#2a1d1a" // warm near-black sticker outline and face ink
const CREAM = "#fff7ec" // the sticker edge
const GOLD = "#f2c94c"
const GOLD_DARK = "#c8901f"
const BLUSH = "#ff7f9a59"
const SHADE = "#00000030"
const SHINE = "#ffffff59"
const BONE = "#f1e6c8"

/** A five-pointed star centred on (cx, cy). */
const star = (cx: number, cy: number, outer: number, inner: number) =>
  polygon(Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? outer : inner
    const a = (-90 + i * 36) * Math.PI / 180
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as [number, number]
  }))

/** The sticker edge and outline every head starts with. */
const sticker = (face: ReturnType<typeof circle>): Def["parts"] => [[grow(face, 13), CREAM], [grow(face, 7), OUTLINE]]

// ── Crown (the default head) ───────────────────────────────────────────────────────────────
const crownBody = smooth(10, grow(polygon([[36, 206], [204, 206], [214, 100], [166, 144], [120, 60], [74, 144], [26, 100]]), 6), circle(26, 92, 15), circle(120, 52, 16), circle(214, 92, 15))
const crownBand = intersect(crownBody, box(0, 182, 240, 240))
const crownGems = union(circle(66, 198, 8), circle(174, 198, 8))

// ── King ────────────────────────────────────────────────────────────────────────────────────
const kingFace = ellipse(120, 152, 72, 64)
const kingCrown = grow(polygon([[68, 92], [172, 92], [186, 40], [150, 66], [120, 28], [90, 66], [54, 40]]), 4)
const kingBeard = smooth(12, ellipse(120, 200, 62, 32), mirror(ellipse(72, 178, 18, 28)))
const kingMoustache = mirror(smooth(4, ellipse(104, 176, 24, 10)))
const kingSilhouette = smooth(8, kingFace, kingCrown, kingBeard)

// ── Knight ──────────────────────────────────────────────────────────────────────────────────
const knightHelm = smooth(14, ellipse(120, 120, 76, 72), box(46, 120, 194, 206, 30))
const knightPlume = smooth(8, circle(122, 42, 13), polyStroke([[122, 50, 9], [128, 28, 11], [156, 18, 10], [180, 32, 7]]))
const knightSilhouette = smooth(10, knightHelm, knightPlume)
const knightVisor = box(52, 112, 188, 152, 16)

// ── Archmage ───────────────────────────────────────────────────────────────────────────────
const mageCone = stroke([120, 98], [112, 58], [142, 36], [184, 24], 56, 6)
const mageBrim = ellipse(120, 104, 98, 17)
const mageFace = ellipse(120, 152, 54, 46)
const mageBeard = smooth(10, ellipse(120, 190, 50, 28), polygon([[80, 176], [160, 176], [134, 220], [120, 226], [106, 220]]))
const mageSilhouette = smooth(8, mageCone, mageBrim, mageFace, mageBeard)

// ── Ranger ──────────────────────────────────────────────────────────────────────────────────
const rangerFeather = polyStroke([[164, 50, 5], [194, 26, 7], [218, 12, 3]])
const rangerHood = smooth(16, circle(120, 128, 84), polygon([[62, 72], [150, 12], [178, 80]]))
const rangerSilhouette = smooth(6, rangerHood, rangerFeather)
const rangerOpening = ellipse(120, 148, 52, 58)

// ── Shaman ──────────────────────────────────────────────────────────────────────────────────
const shamanFace = ellipse(120, 150, 66, 64)
const shamanAntlers = mirror(union(
  polyStroke([[92, 100, 7], [72, 68, 5.5], [58, 32, 4]]),
  polyStroke([[72, 68, 5], [44, 60, 3.5]]),
  polyStroke([[62, 46, 4.5], [38, 32, 3]]),
))
const shamanSilhouette = smooth(8, shamanFace, shamanAntlers)

// ── Rogue ───────────────────────────────────────────────────────────────────────────────────
const rogueHood = smooth(14, circle(120, 130, 82), polygon([[76, 76], [120, 22], [166, 76]]))
const rogueOpening = ellipse(120, 146, 50, 50)
const rogueMask = intersect(rogueOpening, box(60, 158, 180, 214))

// ── Cleric ──────────────────────────────────────────────────────────────────────────────────
const clericHood = smooth(14, circle(120, 138, 80), polygon([[74, 88], [120, 44], [166, 88]]))
const clericHalo = subtract(ellipse(120, 28, 50, 13), ellipse(120, 28, 36, 6))
const clericOpening = ellipse(120, 152, 50, 54)
const clericSilhouette = smooth(6, clericHood, clericHalo)

// ── Warlord ─────────────────────────────────────────────────────────────────────────────────
const warlordHorns = mirror(stroke([62, 102], [26, 96], [22, 56], [44, 22], 12, 4))
const warlordHelm = smooth(8, ellipse(120, 100, 74, 56), box(48, 96, 192, 128, 8))
const warlordFace = ellipse(120, 156, 64, 54)
const warlordBeard = smooth(10, ellipse(120, 192, 54, 24), mirror(polyStroke([[96, 196, 9], [94, 210, 8], [100, 218, 6]])))
const warlordSilhouette = smooth(8, warlordFace, warlordHelm, warlordHorns, warlordBeard)

// ── Ice Queen ──────────────────────────────────────────────────────────────────────────────
const queenHair = ellipse(120, 152, 92, 84)
const queenFace = ellipse(120, 152, 56, 60)
const queenBangs = intersect(queenFace, box(60, 80, 180, 122))
const queenShards = union(
  polygon([[76, 98], [88, 42], [102, 90]]),
  polygon([[102, 94], [120, 18], [138, 94]]),
  polygon([[138, 90], [152, 42], [164, 98]]),
)
const queenSilhouette = smooth(4, queenHair, grow(queenShards, 2))

// ── Drake ───────────────────────────────────────────────────────────────────────────────────
const drakeHead = smooth(12, ellipse(120, 142, 80, 66), mirror(polygon([[48, 130], [8, 112], [40, 156]])))
const drakeHorns = mirror(stroke([76, 88], [56, 62], [52, 42], [34, 22], 10, 3))
const drakeCrest = polygon([[106, 82], [120, 38], [134, 82]])
const drakeSnout = ellipse(120, 184, 46, 30)
const drakeSilhouette = smooth(6, drakeHead, drakeHorns, drakeCrest)

// ── Warlock ─────────────────────────────────────────────────────────────────────────────────
const warlockHood = smooth(14, circle(120, 130, 82), polygon([[72, 80], [120, 24], [168, 80]]))
const warlockOpening = ellipse(120, 148, 48, 52)
const warlockHorns = mirror(stroke([78, 70], [62, 52], [62, 32], [48, 14], 8, 2.5))
const warlockSilhouette = smooth(6, warlockHood, warlockHorns)

// ── Golem ───────────────────────────────────────────────────────────────────────────────────
const golemHead = box(34, 46, 206, 206, 36)
const golemMoss = intersect(golemHead, union(circle(52, 66, 26), circle(82, 52, 16), circle(40, 92, 14)))
const golemRune = subtract(circle(120, 84, 15), circle(120, 84, 9))

export const HEROES: Def[] = [
  {
    id: "crowny", name: "Crown", paint: "bot", bone: null, face: crownBody,
    eyes: { cx: 120, cy: 154, dx: 36, w: 21, h: 28, round: 32, ink: OUTLINE, mouthY: 190 },
    parts: [
      ...sticker(crownBody),
      [crownBody, "body"],
      [crownBand, SHADE],
      [mirror(polyStroke([[34, 124, 3], [50, 170, 3]])), SHINE],
      [union(circle(26, 92, 9), circle(120, 52, 10), circle(214, 92, 9)), CREAM],
      [crownGems, "#ff5a7a"],
      [circle(120, 106, 9), "#59c8ff"],
    ],
  },
  {
    id: "monarch", name: "King", paint: "bot", bone: null, face: kingSilhouette,
    eyes: { cx: 120, cy: 146, dx: 28, w: 19, h: 26, round: 30, ink: OUTLINE, mouth: false },
    parts: [
      ...sticker(kingSilhouette),
      [kingFace, "body"],
      [kingBeard, "#f4efe6"],
      [kingMoustache, "#e5dccb"],
      [mirror(ellipse(76, 166, 12, 7)), BLUSH],
      [grow(kingCrown, 2.5), OUTLINE],
      [kingCrown, GOLD],
      [intersect(kingCrown, box(0, 78, 240, 100)), GOLD_DARK],
      [union(circle(120, 84, 6), circle(90, 84, 4.5), circle(150, 84, 4.5)), "#e0483c"],
    ],
  },
  {
    id: "knight", name: "Knight", paint: "bot", bone: null, face: knightSilhouette,
    eyes: { cx: 120, cy: 132, dx: 30, w: 18, h: 18, round: 26, ink: "#bfeaff", mouth: false },
    parts: [
      ...sticker(knightSilhouette),
      [knightPlume, "#d6455d"],
      [knightHelm, "body"],
      [mirror(polyStroke([[84, 164, 2.5], [86, 196, 2.5]])), SHADE],
      [polyStroke([[120, 156, 3], [120, 198, 3]]), SHADE],
      [polyStroke([[70, 90, 3], [104, 62, 3]]), SHINE],
      [knightVisor, "#171c28"],
    ],
  },
  {
    id: "archmage", name: "Archmage", paint: "bot", bone: null, face: mageSilhouette,
    eyes: { cx: 120, cy: 148, dx: 24, w: 16, h: 22, round: 28, ink: OUTLINE, mouth: false },
    parts: [
      ...sticker(mageSilhouette),
      [mageCone, "#4a3a9c"],
      [mageFace, "body"],
      [mageBeard, "#f4f1ea"],
      [mirror(ellipse(102, 172, 22, 9)), "#e9e4d9"],
      [mageBrim, "#3b2f86"],
      [polyStroke([[70, 98, 5], [170, 98, 5]]), GOLD],
      [star(124, 62, 12, 5), GOLD],
      [mirror(polyStroke([[98, 128, 3], [112, 124, 2.5]])), "#f4f1ea"],
    ],
  },
  {
    id: "ranger", name: "Ranger", paint: "bot", bone: null, face: rangerSilhouette,
    eyes: { cx: 120, cy: 144, dx: 26, w: 17, h: 24, round: 29, ink: OUTLINE },
    parts: [
      ...sticker(rangerSilhouette),
      [rangerHood, "#3f7a52"],
      [rangerFeather, CREAM],
      [polyStroke([[200, 22, 4], [218, 12, 2.5]]), "#d6455d"],
      [grow(rangerOpening, 6), SHADE],
      [rangerOpening, "body"],
      [mirror(ellipse(86, 166, 11, 7)), BLUSH],
    ],
  },
  {
    id: "shaman", name: "Shaman", paint: "bot", bone: null, face: shamanSilhouette,
    eyes: { cx: 120, cy: 142, dx: 30, w: 19, h: 26, round: 30, ink: OUTLINE },
    parts: [
      ...sticker(shamanSilhouette),
      [shamanAntlers, "#c99a63"],
      [shamanFace, "body"],
      [mirror(union(polyStroke([[68, 172, 3], [98, 168, 3]]), polyStroke([[70, 184, 3], [96, 182, 3]]))), "#ffffffd9"],
      [circle(120, 98, 8), "#e0483c"],
      [mirror(circle(60, 120, 5)), GOLD],
    ],
  },
  {
    id: "rogue", name: "Rogue", paint: "bot", bone: null, face: rogueHood,
    eyes: { cx: 120, cy: 136, dx: 25, w: 17, h: 22, round: 28, ink: OUTLINE, mouth: false },
    parts: [
      ...sticker(rogueHood),
      [rogueHood, "#35314a"],
      [grow(rogueOpening, 6), SHADE],
      [rogueOpening, "body"],
      [mirror(polyStroke([[96, 118, 3], [114, 124, 2.5]])), OUTLINE],
      [rogueMask, "#1f1b2e"],
      [polyStroke([[70, 160, 2.5], [170, 160, 2.5]]), "#ffffff26"],
    ],
  },
  {
    id: "cleric", name: "Cleric", paint: "bot", bone: null, face: clericSilhouette,
    eyes: { cx: 120, cy: 152, dx: 26, w: 18, h: 25, round: 30, ink: OUTLINE },
    parts: [
      ...sticker(clericSilhouette),
      [clericHood, "#f4efe4"],
      [grow(clericOpening, 6), GOLD],
      [clericOpening, "body"],
      [clericHalo, GOLD],
      [union(box(116, 66, 124, 96, 2), box(106, 74, 134, 82, 2)), GOLD],
      [mirror(ellipse(88, 174, 11, 7)), BLUSH],
    ],
  },
  {
    id: "warlord", name: "Warlord", paint: "bot", bone: null, face: warlordSilhouette,
    eyes: { cx: 120, cy: 146, dx: 28, w: 18, h: 22, round: 28, ink: OUTLINE, mouth: false },
    parts: [
      ...sticker(warlordSilhouette),
      [warlordHorns, BONE],
      [warlordFace, "body"],
      [warlordBeard, "#b5472f"],
      [mirror(ellipse(102, 176, 20, 8)), "#8f3622"],
      [warlordHelm, "#8c99a8"],
      [box(114, 100, 126, 156, 4), "#6f7c8b"],
      [polyStroke([[84, 80, 3], [110, 68, 3]]), SHINE],
    ],
  },
  {
    id: "icequeen", name: "Ice Queen", paint: "bot", bone: null, face: queenSilhouette,
    eyes: { cx: 120, cy: 148, dx: 26, w: 18, h: 24, round: 29, ink: OUTLINE },
    parts: [
      ...sticker(queenSilhouette),
      [queenHair, "#b9e3ff"],
      [queenFace, "body"],
      [queenBangs, "#b9e3ff"],
      [mirror(ellipse(88, 170, 11, 7)), BLUSH],
      [grow(queenShards, 2.5), OUTLINE],
      [queenShards, "#9fdcff"],
      [union(polyStroke([[90, 80, 2], [90, 56, 1.5]]), polyStroke([[120, 76, 2], [120, 40, 1.5]]), polyStroke([[150, 80, 2], [150, 56, 1.5]])), "#ffffffd9"],
    ],
  },
  {
    id: "drake", name: "Drake", paint: "bot", bone: null, face: drakeSilhouette,
    eyes: { cx: 120, cy: 136, dx: 34, w: 19, h: 25, round: 30, ink: OUTLINE, mouth: false },
    parts: [
      ...sticker(drakeSilhouette),
      [drakeHorns, BONE],
      [drakeCrest, GOLD],
      [drakeHead, "body"],
      [drakeSnout, "#ffffff24"],
      [mirror(polyStroke([[96, 202, 2], [100, 212, 2]])), "#ffffff80"],
      [mirror(ellipse(106, 184, 3, 2)), OUTLINE],
      [mirror(ellipse(60, 170, 12, 7)), BLUSH],
    ],
  },
  {
    id: "warlock", name: "Warlock", paint: "bot", bone: null, face: warlockSilhouette,
    eyes: { cx: 120, cy: 144, dx: 24, w: 15, h: 18, round: 24, ink: "#7dffb2", mouth: false },
    parts: [
      ...sticker(warlockSilhouette),
      [warlockHorns, BONE],
      [warlockHood, "#4b2a7a"],
      [grow(warlockOpening, 6), "accent"],
      [warlockOpening, "#120b1e"],
      [subtract(circle(120, 70, 11), circle(120, 70, 6)), GOLD],
    ],
  },
  {
    id: "golem", name: "Golem", paint: "bot", bone: null, face: golemHead,
    eyes: { cx: 120, cy: 142, dx: 36, w: 22, h: 22, round: 28, ink: "#ffe9a0", mouth: false },
    parts: [
      ...sticker(golemHead),
      [golemHead, "body"],
      [intersect(golemHead, box(0, 176, 240, 240)), SHADE],
      [golemMoss, "#5f9b4b"],
      [union(polyStroke([[172, 62, 2], [162, 86, 2], [174, 104, 1.5]]), polyStroke([[56, 170, 2], [70, 186, 1.5]])), "#00000045"],
      [golemRune, "#8ff1ff"],
      [circle(120, 84, 4), "#8ff1ff"],
      [box(88, 178, 152, 186, 3), "#00000059"],
    ],
  },
]
