/** KINGBOT preview: Group F, "Anime Style": original anime-style archetypes and Japanese folklore creatures. No existing characters. */
import { box, circle, ellipse, grow, intersect, mirror, polygon, polyStroke, smooth, stroke, union } from "./draw.ts"
import { type Def } from "./carved.ts"
const OUTLINE = "#2a1d1a", CREAM = "#fff7ec", GOLD = "#f2c94c", BLUSH = "#ff6f8f66", SHADE = "#00000030", SHINE = "#ffffff66", WHITE = "#ffffff"
const sticker = (f: ReturnType<typeof circle>): Def["parts"] => [[grow(f, 13), CREAM], [grow(f, 7), OUTLINE]]
const head = (t = 56, b = 208) => box(30, t, 210, b, 58)
const finish = (cy = 168, t = 56, b = 208): Def["parts"] => [
  [intersect(head(t, b), box(0, b - 22, 240, 240)), SHADE], [mirror(ellipse(64, cy, 14, 9)), BLUSH], [mirror(polyStroke([[56, t + 26, 4], [74, t + 14, 3]])), SHINE]]
const eyes = (cy = 140, dx = 34, x: Partial<Def["eyes"]> = {}): Def["eyes"] => ({ cx: 120, cy, dx, w: 28, h: 38, round: 42, ink: OUTLINE, mouth: true, ...x })
const D = (id: string, name: string, face: Def["face"], e: Def["eyes"], parts: Def["parts"]): Def => ({ id, name, paint: "bot", bone: null, face, eyes: e, parts })
function star(cx: number, cy: number, o: number, i: number) {
  return polygon(Array.from({ length: 10 }, (_, k) => { const r = k % 2 === 0 ? o : i, a = (-90 + k * 36) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as [number, number] }))
}
const spikes = (c: string, hairCol = c) => hairCol

// Spiky hero: big blue spikes, plain headband
const shSp = union(polygon([[34, 90], [8, 56], [62, 62]]), polygon([[58, 66], [50, 10], [100, 52]]), polygon([[96, 54], [120, 0], [146, 54]]), polygon([[140, 52], [190, 10], [182, 66]]), polygon([[178, 62], [232, 56], [206, 90]]))
const shSil = smooth(3, head(), shSp)
const shonen = D("spikehero", "Spike Hero", shSil, eyes(146, 34, { mouth: true }), [...sticker(shSil), [shSp, "#2f6fe0"], [head(), "body"], [intersect(head(), box(0, 0, 240, 92)), "#2f6fe0"], [polyStroke([[34, 98, 6], [206, 98, 6]]), "#ffffff"], [polyStroke([[34, 98, 2], [206, 98, 2]]), "#d6455d"], ...finish(174)])
// Magical girl: twin tails + star clips
const mgTails = mirror(smooth(10, ellipse(18, 140, 20, 64), ellipse(22, 200, 14, 28)))
const mgSil = smooth(4, head(), mgTails)
const magical = D("starcaster", "Starcaster", mgSil, eyes(146, 34, { w: 30, h: 40 }), [...sticker(mgSil), [mgTails, "#ff8fd0"], [head(), "body"], [smooth(8, ellipse(76, 72, 36, 22), ellipse(124, 66, 40, 20), ellipse(168, 72, 34, 22)), "#ff8fd0"],
  [mirror(star(48, 84, 14, 6)), GOLD], [circle(120, 60, 7), "#ffd2e8"], ...finish(174), [mirror(polyStroke([[18, 104, 3], [18, 170, 3]])), "#ffffff60"]])
// Samurai: topknot + kabuto-style helm band (generic)
const smKnot = circle(120, 20, 16), smHelm = intersect(head(), box(0, 0, 240, 96))
const smSil = smooth(5, head(), smKnot, polyStroke([[120, 56, 8], [120, 30, 8]]))
const samurai = D("ronin", "Ronin", smSil, eyes(144, 34, { mouth: false, w: 22, h: 28 }), [...sticker(smSil), [smKnot, "#2a1d1a"], [polyStroke([[120, 56, 8], [120, 30, 8]]), "#2a1d1a"], [head(), "body"], [smHelm, "#2a1d1a"], [polyStroke([[40, 96, 4], [200, 96, 4]]), "#d6455d"],
  [mirror(polyStroke([[56, 120, 3.5], [92, 128, 3.5]])), OUTLINE], [polyStroke([[100, 190, 2.5], [140, 190, 2.5]]), OUTLINE], ...finish(176), [circle(120, 20, 5), GOLD]])
// Mecha pilot: round helmet with visor and antenna
const mpSil = smooth(5, head(40, 212), polyStroke([[190, 60, 4], [208, 24, 4]]), circle(208, 20, 9))
const mecha = D("pilot", "Pilot", mpSil, eyes(140, 34, { ink: "#bfeaff", mouth: false, w: 24, h: 30 }), [...sticker(mpSil), [polyStroke([[190, 60, 4], [208, 24, 4]]), "#6f7c8b"], [circle(208, 20, 9), "#ff5a5a"], [head(40, 212), "body"], [intersect(head(40, 212), box(0, 0, 240, 84)), "#ffffff40"],
  [box(44, 100, 196, 176, 34), "#171c28"], [polygon([[100, 46], [140, 46], [120, 76]]), "#d6455d"], [intersect(head(40, 212), box(0, 190, 240, 240)), SHADE], [mirror(box(30, 124, 44, 156, 4)), "#6f7c8b"]])
// Schoolkid: neat bob + ahoge
const skBob = smooth(10, intersect(head(), box(0, 0, 240, 120)), mirror(ellipse(36, 126, 18, 40)))
const skSil = smooth(4, head(), skBob, polyStroke([[120, 58, 4], [112, 26, 3], [134, 12, 2]]))
const school = D("schoolkid", "Schoolkid", skSil, eyes(148, 34), [...sticker(skSil), [skBob, "#3a2a22"], [polyStroke([[120, 58, 4], [112, 26, 3], [134, 12, 2]]), "#3a2a22"], [head(), "body"], [smooth(8, ellipse(76, 84, 34, 24), ellipse(124, 76, 40, 20), ellipse(168, 84, 34, 24)), "#3a2a22"],
  ...finish(176), [polygon([[100, 200], [140, 200], [120, 226]]), "#d6455d"]])
// Idol: twin buns + headset mic
const idBuns = mirror(circle(56, 52, 26))
const idSil = smooth(4, head(), idBuns)
const idol = D("idol", "Idol", idSil, eyes(146, 34, { w: 30, h: 40 }), [...sticker(idSil), [idBuns, "#b06cff"], [mirror(circle(56, 52, 9)), "#ffd2e8"], [head(), "body"], [smooth(8, ellipse(76, 78, 34, 22), ellipse(124, 72, 40, 18), ellipse(168, 78, 34, 22)), "#b06cff"],
  ...finish(174), [polyStroke([[212, 130, 4], [208, 176, 4], [170, 192, 4]]), "#2a1d1a"], [circle(166, 192, 8), "#ffd23d"], [mirror(star(56, 120, 6, 2.5)), WHITE]])
// Oni: friendly horned demon (folklore)
const onHorns = mirror(polygon([[78, 66], [66, 10], [104, 58]])), onFangs = mirror(polygon([[96, 190], [104, 210], [112, 190]]))
const onSil = smooth(4, head(), onHorns)
const oni = D("oni", "Oni", onSil, eyes(138, 34, { mouth: false }), [...sticker(onSil), [onHorns, "#ffe66a"], [head(), "body"], [intersect(head(), box(0, 0, 240, 90)), "#2a1d1a"], [union(circle(90, 74, 8), circle(120, 70, 8), circle(150, 74, 8)), "#2a1d1a"],
  ...finish(), [polyStroke([[88, 188, 3], [120, 196, 3], [152, 188, 3]]), OUTLINE], [onFangs, WHITE], [mirror(polyStroke([[56, 112, 3.5], [86, 118, 3.5]])), "#00000066"]])
// Tanuki: raccoon-dog with leaf on head
const tnEars = mirror(circle(54, 70, 20)), tnLeaf = polygon([[100, 58], [120, 14], [140, 58]])
const tnSil = smooth(5, head(), tnEars, grow(tnLeaf, 2))
const tanuki = D("tanuki", "Tanuki", tnSil, eyes(144, 34), [...sticker(tnSil), [tnEars, "body"], [mirror(circle(54, 70, 10)), "#2a1d1a"], [head(), "body"], [mirror(smooth(10, ellipse(70, 146, 40, 32))), "#3a2a22"], [ellipse(120, 186, 46, 24), "#ffffff50"],
  [grow(tnLeaf, 2), OUTLINE], [tnLeaf, "#4ec06a"], [polyStroke([[120, 24, 1.5], [120, 56, 1.5]]), "#2f8a4a"], ...finish(174), [ellipse(120, 172, 7, 5), OUTLINE]])
// Lucky cat (maneki-neko-style, traditional folk figure): raised paw, coin collar
const lcEars = mirror(polygon([[52, 72], [44, 24], [92, 58]])), lcPaw = ellipse(222, 120, 18, 30)
const lcSil = smooth(5, head(), lcEars, lcPaw)
const lucky = D("luckycat", "Lucky Cat", lcSil, eyes(142, 34, { mouth: false }), [...sticker(lcSil), [lcEars, "body"], [mirror(polygon([[58, 66], [52, 40], [80, 58]])), "#ff9aa8"], [lcPaw, "body"], [mirror(ellipse(222, 120, 18, 30)), "#00000010"], [head(), "body"],
  [ellipse(120, 190, 60, 20), "#ffffff40"], ...finish(172), [polyStroke([[104, 168, 2.5], [120, 176, 2.5], [136, 168, 2.5]]), OUTLINE], [polygon([[112, 158], [128, 158], [120, 166]]), "#ff9aa8"],
  [circle(120, 216, 12), GOLD], [circle(120, 216, 4), "#c8901f"], [mirror(polyStroke([[40, 164, 2], [16, 158, 2]])), WHITE]])
// Kappa: river spirit with a water dish
const kpDish = ellipse(120, 62, 40, 14), kpBeak = ellipse(120, 182, 34, 16)
const kpSil = smooth(5, head(), kpDish, mirror(ellipse(30, 112, 12, 16)))
const kappa = D("kappa", "Kappa", kpSil, eyes(144, 34, { mouth: false }), [...sticker(kpSil), [head(), "body"], [intersect(head(), box(0, 0, 240, 96)), "#2a1d1a"], [kpDish, "#bfeaff"], [ellipse(120, 62, 28, 7), "#6fc8ff"], ...finish(176),
  [kpBeak, "#ffd23d"], [polyStroke([[94, 182, 2], [146, 182, 2]]), "#c8901f"], [mirror(ellipse(110, 180, 3, 2)), "#c8901f"], [mirror(polyStroke([[40, 130, 2], [58, 140, 2]])), "#00000050"]])
// Tengu: red-faced mountain spirit with a round nose and tokin cap
const tgNose = circle(120, 176, 20), tgCap = polygon([[86, 70], [154, 70], [138, 30], [102, 30]])
const tgSil = smooth(5, head(), tgNose, tgCap, mirror(polygon([[30, 100], [6, 60], [38, 80]])))
const tengu = D("tengu", "Tengu", tgSil, eyes(138, 34, { mouth: false }), [...sticker(tgSil), [mirror(polygon([[30, 100], [6, 60], [38, 80]])), WHITE], [head(), "body"], [intersect(head(), box(0, 0, 240, 90)), "#f4f1ea"], [tgCap, "#2a1d1a"], [tgCap, "#ffffff10"],
  ...finish(164), [tgNose, "body"], [circle(120, 176, 20), "#ffffff28"], [mirror(polyStroke([[58, 110, 5], [90, 124, 5]])), WHITE], [mirror(circle(113, 180, 3)), OUTLINE]])
// Fox miko: shrine fox with white paper charm
const fxEars = mirror(polygon([[44, 78], [34, 14], [96, 56]]))
const fxSil = smooth(5, head(), fxEars)
const miko = D("shrinefox", "Shrine Fox", fxSil, eyes(144, 34), [...sticker(fxSil), [fxEars, "body"], [mirror(polygon([[52, 66], [46, 36], [78, 58]])), CREAM], [head(), "body"], [intersect(head(), union(ellipse(120, 196, 66, 30), mirror(ellipse(46, 160, 24, 22)))), CREAM],
  [mirror(polyStroke([[60, 124, 2.5], [74, 132, 2.5]])), "#d6455d"], [polygon([[100, 60], [140, 60], [140, 98], [120, 88], [100, 98]]), WHITE], [union(polyStroke([[110, 66, 1.5], [110, 86, 1.5]]), polyStroke([[130, 66, 1.5], [130, 86, 1.5]])), "#d6455d"],
  ...finish(172), [ellipse(120, 164, 5, 3.5), OUTLINE]])

export const CHIBI: Def[] = [shonen, magical, samurai, mecha, school, idol, oni, tanuki, lucky, kappa, tengu, miko]
