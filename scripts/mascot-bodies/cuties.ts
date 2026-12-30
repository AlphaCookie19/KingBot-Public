/**
 * PEAK FORK: the "Cuties" pack, sticker-style heads for KingBot. Drawn with the same distance-field kit as the festival
 * packs (draw.ts), so the generator turns each into flat layers with a blinking, glancing face.
 *
 * Every drawing lives in a 240-unit square centred on x = 120. Draw order is bottom first.
 * "body" is the bot's own colour; any hex is a fixed colour; 8-digit hex adds transparency (stripes, blush).
 *
 * Loaded by `node --experimental-strip-types`, so only erasable type syntax.
 */

import { circle, ellipse, grow, intersect, mirror, polygon, polyStroke, smooth, stroke, union } from "./draw.ts"
import { type Def } from "./carved.ts"

/** The sticker outline and the cat's own nose and mouth. A warm near-black reads softer than pure black. */
const OUTLINE = "#2a1d1a"
const CREAM = "#fff7ec"
const PINK = "#f3a1ae"
const BLUSH = "#ff7f9a59"
const STRIPE = "#2a140a3d"

// ── Cat ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
// A round, slightly wide head with two soft-tipped ears, a cream muzzle, three forehead stripes, pink inner ears, blush,
// a little pink nose, a "w" mouth and whiskers.

const catEar = grow(polygon([[44, 118], [58, 40], [106, 84]]), 6)
const catHead = smooth(10, ellipse(120, 140, 90, 74), mirror(catEar))
const catInnerEar = mirror(grow(polygon([[62, 98], [68, 58], [92, 82]]), 3))
const catMuzzle = smooth(8, mirror(ellipse(100, 172, 30, 23)), ellipse(120, 186, 24, 18))
const catStripes = union(
  polyStroke([[120, 72, 5], [120, 96, 4]]),
  mirror(polyStroke([[100, 76, 4.5], [104, 96, 3.5]])),
  mirror(polyStroke([[42, 148, 4.5], [60, 150, 3.5]])),
  mirror(polyStroke([[44, 164, 4], [60, 164, 3]])),
)
const catBlush = mirror(ellipse(70, 166, 13, 8))
const catNose = grow(polygon([[111, 158], [129, 158], [120, 168]]), 3)
const catMouth = union(
  stroke([120, 168], [120, 176], [112, 182], [104, 176], 2.6),
  stroke([120, 168], [120, 176], [128, 182], [136, 176], 2.6),
)
const catWhiskers = mirror(union(
  polyStroke([[56, 170, 1.9], [12, 162, 1.4]]),
  polyStroke([[58, 180, 1.9], [14, 186, 1.4]]),
))

// ── Peak ────────────────────────────────────────────────────────────────────────────────────────────────────────────
// Two mountain peaks, made chunky and soft, with snow caps.

const peakBody = grow(polygon([[22, 204], [80, 78], [114, 116], [160, 34], [218, 204]]), 10)
const peakSnow = intersect(peakBody, union(
  grow(polygon([[160, 34], [188, 96], [172, 88], [160, 102], [147, 88], [131, 96]]), 5),
  grow(polygon([[80, 78], [98, 112], [88, 106], [80, 116], [71, 106], [62, 112]]), 4),
))
const peakBlush = union(ellipse(96, 172, 11, 7), ellipse(164, 172, 11, 7))

// ── Heart ───────────────────────────────────────────────────────────────────────────────────────────────────────────

const heartBody = smooth(14, circle(86, 106, 52), circle(154, 106, 52), grow(polygon([[46, 128], [194, 128], [120, 208]]), 8))
const heartShine = union(ellipse(76, 84, 15, 9), circle(102, 74, 5))
const heartBlush = mirror(ellipse(78, 150, 12, 7))

// ── Guitar pick ─────────────────────────────────────────────────────────────────────────────────────────────────────
// For the rock and music crowd: a pick with a little lightning bolt.

const pickBody = smooth(18, ellipse(120, 104, 94, 78), grow(polygon([[50, 136], [190, 136], [120, 214]]), 12))
const pickBolt = polygon([[178, 28], [162, 60], [175, 60], [166, 88], [198, 52], [183, 52], [194, 28]])
const pickBlush = mirror(ellipse(78, 150, 12, 7))

export const CUTIES: Def[] = [
  {
    id: "kitten", name: "Kitten", paint: "bot", bone: null, face: catHead,
    eyes: { cx: 120, cy: 138, dx: 35, w: 22, h: 29, round: 32, ink: OUTLINE, mouth: false },
    parts: [
      [grow(catHead, 13), CREAM], // the sticker edge: makes it pop on KingBot's dark background
      [grow(catHead, 7), OUTLINE],
      [catHead, "body"],
      [catInnerEar, PINK],
      [catStripes, STRIPE],
      [catMuzzle, CREAM],
      [catBlush, BLUSH],
      [catWhiskers, OUTLINE],
      [catNose, PINK],
      [catMouth, OUTLINE],
    ],
  },
  {
    id: "peakling", name: "Peak", paint: "bot", bone: null, face: peakBody,
    eyes: { cx: 130, cy: 150, dx: 28, w: 20, h: 27, round: 30, ink: OUTLINE, mouthY: 178 },
    parts: [
      [grow(peakBody, 13), CREAM],
      [grow(peakBody, 7), OUTLINE],
      [peakBody, "body"],
      [peakSnow, CREAM],
      [peakBlush, BLUSH],
    ],
  },
  {
    id: "heartie", name: "Heart", paint: "bot", bone: null, face: heartBody,
    eyes: { cx: 120, cy: 128, dx: 32, w: 21, h: 28, round: 32, ink: OUTLINE },
    parts: [
      [grow(heartBody, 13), CREAM],
      [grow(heartBody, 7), OUTLINE],
      [heartBody, "body"],
      [heartShine, "#ffffffa6"],
      [heartBlush, BLUSH],
    ],
  },
  {
    id: "rocker", name: "Rocker", paint: "bot", bone: null, face: pickBody,
    eyes: { cx: 116, cy: 132, dx: 30, w: 21, h: 28, round: 32, ink: OUTLINE },
    parts: [
      [grow(pickBody, 13), CREAM],
      [grow(pickBody, 7), OUTLINE],
      [pickBody, "body"],
      [grow(pickBolt, 6), OUTLINE],
      [grow(pickBolt, 1.5), "#ffd34d"],
      [pickBlush, BLUSH],
    ],
  },
]

