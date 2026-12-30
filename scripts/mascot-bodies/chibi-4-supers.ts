/** KINGBOT preview: Group E, "Supers": original superhero archetypes. No emblem, mask or costume from any existing hero. */
import { box, circle, ellipse, grow, intersect, mirror, polygon, polyStroke, smooth, stroke, subtract, union } from "./draw.ts"
import { type Def } from "./carved.ts"
const OUTLINE = "#2a1d1a", CREAM = "#fff7ec", GOLD = "#f2c94c", BLUSH = "#ff6f8f66", SHADE = "#00000030", SHINE = "#ffffff66", WHITE = "#ffffff"
const sticker = (f: ReturnType<typeof circle>): Def["parts"] => [[grow(f, 13), CREAM], [grow(f, 7), OUTLINE]]
const head = (t = 56, b = 208) => box(30, t, 210, b, 58)
const finish = (cy = 168, t = 56, b = 208): Def["parts"] => [
  [intersect(head(t, b), box(0, b - 22, 240, 240)), SHADE], [mirror(ellipse(64, cy, 14, 9)), BLUSH], [mirror(polyStroke([[56, t + 26, 4], [74, t + 14, 3]])), SHINE]]
const eyes = (cy = 140, dx = 34, x: Partial<Def["eyes"]> = {}): Def["eyes"] => ({ cx: 120, cy, dx, w: 26, h: 34, round: 38, ink: OUTLINE, mouth: true, ...x })
const D = (id: string, name: string, face: Def["face"], e: Def["eyes"], parts: Def["parts"]): Def => ({ id, name, paint: "bot", bone: null, face, eyes: e, parts })
function star(cx: number, cy: number, o: number, i: number) {
  return polygon(Array.from({ length: 10 }, (_, k) => { const r = k % 2 === 0 ? o : i, a = (-90 + k * 36) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as [number, number] }))
}
const cape = (c = "#d6455d") => [polygon([[6, 120], [20, 232], [220, 232], [234, 120], [210, 150], [30, 150]]), c] as [ReturnType<typeof polygon>, string]

// Captain Sun: winged helmet + sunburst emblem, red cape
const csHelm = intersect(head(), box(0, 0, 240, 104)), csWings = mirror(polygon([[34, 84], [0, 50], [4, 96], [32, 110]]))
const csSil = smooth(4, head(), cape()[0], csWings)
const captain = D("captain", "Captain", csSil, eyes(144, 32, { mouth: true }), [...sticker(csSil), cape(), [csWings, WHITE], [head(), "body"], [csHelm, "#2f5fc8"], [mirror(polyStroke([[40, 100, 3], [200, 100, 3]])), "#1c3a8a"],
  [circle(120, 70, 17), GOLD], [union(polyStroke([[120, 44, 2.5], [120, 96, 2.5]]), polyStroke([[94, 70, 2.5], [146, 70, 2.5]])), GOLD], [circle(120, 70, 9), "#d6455d"], ...finish(172)])
// Domino: masked vigilante (plain domino mask, no ears)
const dmCape = cape("#3a2e5c"), dmSil = smooth(4, head(), dmCape[0])
const domino = D("vigilante", "Vigilante", dmSil, eyes(138, 34, { ink: WHITE, mouth: false, w: 22, h: 24 }), [...sticker(dmSil), dmCape, [head(), "body"], [intersect(head(), box(0, 0, 240, 84)), "#1f1b2e"],
  [smooth(10, box(36, 108, 204, 168, 28)), "#1f1b2e"], [polygon([[36, 120], [14, 106], [36, 140]]), "#1f1b2e"], [polygon([[204, 120], [226, 106], [204, 140]]), "#1f1b2e"], ...finish(184), [polyStroke([[104, 186, 2.5], [120, 192, 2.5], [136, 186, 2.5]]), OUTLINE]])
// Speedster: goggles + wind streaks
const spGog = mirror(union(circle(86, 136, 28))), spStreaks = union(polyStroke([[0, 90, 4], [30, 90, 4]]), polyStroke([[-6, 130, 4], [24, 130, 4]]), polyStroke([[0, 170, 4], [30, 170, 4]]))
const spSil = smooth(4, head(), grow(spStreaks, 2))
const speedster = D("speedster", "Speedster", spSil, eyes(138, 34, { mouth: true, ink: "#0b2a44", w: 20, h: 26 }), [...sticker(spSil), [spStreaks, WHITE], [head(), "body"], [intersect(head(), box(0, 0, 240, 92)), "#ffd23d"], [polyStroke([[40, 92, 3], [200, 92, 3]]), "#c8901f"],
  [polygon([[104, 60], [120, 16], [136, 60]]), "#ffd23d"], [grow(spGog, 6), "#2a1d1a"], [spGog, "#8fe0ff"], [polyStroke([[70, 136, 6], [170, 136, 6]]), "#2a1d1a"], [mirror(polyStroke([[70, 124, 3], [82, 118, 3]])), WHITE], ...finish(176)])
// Titan: huge jaw, headband
const tiSil = smooth(6, box(26, 52, 214, 212, 44), mirror(circle(28, 130, 14)))
const titan = D("titan", "Titan", tiSil, eyes(132, 36, { mouth: false, w: 22, h: 26 }), [...sticker(tiSil), [box(26, 52, 214, 212, 44), "body"], [mirror(circle(28, 130, 14)), "body"], ...finish(168),
  [polyStroke([[30, 90, 7], [210, 90, 7]]), "#d6455d"], [polygon([[196, 90], [232, 70], [226, 108]]), "#d6455d"], [mirror(polyStroke([[56, 110, 4], [94, 118, 4]])), "#00000066"], [intersect(box(26, 52, 214, 212, 44), box(70, 176, 170, 204, 12)), "#00000030"], [polyStroke([[96, 188, 3], [144, 188, 3]]), OUTLINE]])
// Cyborg: half metal face, red optic
const cyHead = head(), cyMetal = intersect(cyHead, box(120, 0, 240, 240))
const cyborg = D("cyborg", "Cyborg", cyHead, eyes(140, 34, { mouth: false }), [...sticker(cyHead), [cyHead, "body"], [cyMetal, "#9aa6b4"], [intersect(cyMetal, box(0, 186, 240, 240)), SHADE], [polyStroke([[120, 56, 2], [120, 208, 2]]), "#2a1d1a66"],
  [polyStroke([[150, 74, 2], [196, 74, 2]]), "#ffffff66"], [polyStroke([[154, 186, 2], [196, 186, 2]]), "#00000055"], [union(circle(188, 104, 4), circle(186, 170, 4)), "#5a6672"], [ellipse(154, 140, 18, 20), "#1c1626"], [ellipse(154, 140, 8, 8), "#ff3b4f"],
  ...finish(172)])
// Sidekick: little cape, domino, cowlick
const sdCape = cape("#4aa0e8"), sdSil = smooth(4, head(), sdCape[0], polyStroke([[120, 62, 6], [132, 30, 5], [152, 22, 3]]))
const sidekick = D("sidekick", "Sidekick", sdSil, eyes(142, 34, { w: 28, h: 36 }), [...sticker(sdSil), sdCape, [head(), "body"], [polyStroke([[120, 62, 6], [132, 30, 5], [152, 22, 3]]), "#8a5a2e"], [smooth(8, ellipse(80, 78, 32, 18), ellipse(130, 74, 38, 16)), "#8a5a2e"],
  [smooth(10, box(38, 112, 202, 160, 24)), "#ffd23d"], ...finish(174), [polygon([[110, 88], [130, 88], [120, 100]]), "#ffd23d"]])
// Mystic: hood + third-eye gem + floating orbs
const myHood = smooth(12, head(44, 212), polygon([[80, 70], [120, 14], [160, 70]])), myOrbs = union(circle(20, 70, 9), circle(220, 70, 9), circle(10, 130, 6), circle(230, 130, 6))
const mySil = smooth(4, myHood, grow(myOrbs, 2))
const mystic = D("mystic", "Mystic", mySil, eyes(148, 30, { mouth: false }), [...sticker(mySil), [myOrbs, "#8ff1ff"], [myHood, "#5a2d9c"], [grow(ellipse(120, 150, 56, 52), 6), GOLD], [ellipse(120, 150, 56, 52), "body"],
  [polygon([[120, 78], [130, 94], [120, 108], [110, 94]]), "#8ff1ff"], [polyStroke([[56, 70, 3], [80, 50, 3]]), SHINE], [mirror(ellipse(80, 174, 11, 7)), BLUSH]])
// Pyro: flame hair, ember cheeks
const pyFlame = union(polygon([[62, 80], [70, 24], [100, 66]]), polygon([[96, 68], [120, 4], [144, 68]]), polygon([[140, 66], [170, 24], [178, 80]]))
const pySil = smooth(4, head(), grow(pyFlame, 2))
const pyro = D("pyro", "Pyro", pySil, eyes(142, 34, { ink: "#ffe66a" }), [...sticker(pySil), [pyFlame, "#ff5a36"], [polygon([[104, 66], [120, 30], [136, 66]]), "#ffd23d"], [head(), "body"], [intersect(head(), box(0, 0, 240, 96)), "#3a1c14"],
  [polyStroke([[40, 96, 3], [200, 96, 3]]), "#ff5a36"], ...finish(), [mirror(star(64, 170, 7, 3)), "#ffd23d"]])
// Nova: cosmic helmet with a star field and a ring
const nvHelm = intersect(head(), box(0, 0, 240, 240)), nvRing = subtract(ellipse(120, 132, 108, 22), ellipse(120, 132, 92, 12))
const nvSil = smooth(4, head(), grow(nvRing, 2))
const nova = D("nova", "Nova", nvSil, eyes(136, 34, { ink: "#ffffff", w: 22, h: 30 }), [...sticker(nvSil), [head(), "#2a1d5c"], [intersect(head(), union(circle(60, 90, 3), circle(100, 70, 2), circle(160, 80, 3), circle(190, 100, 2), circle(80, 180, 2), circle(170, 184, 3), circle(130, 190, 2))), WHITE],
  [intersect(head(), box(60, 80, 180, 196, 40)), "body"], [intersect(head(), box(60, 80, 180, 196, 40)), "#00000030"], [star(120, 66, 12, 5), GOLD], [nvRing, "#ff8fd0"], ...finish(176)])
// Ninja: wrap-around mask, tied band tails
const njTails = polyStroke([[200, 92, 6], [226, 84, 5], [238, 104, 4]]), njTails2 = polyStroke([[200, 100, 6], [228, 118, 5], [236, 140, 4]])
const njSil = smooth(4, head(), njTails, njTails2)
const ninja = D("shadeblade", "Shadeblade", njSil, eyes(134, 34, { mouth: false, w: 22, h: 24 }), [...sticker(njSil), [njTails, "#d6455d"], [njTails2, "#d6455d"], [head(), "#2c2a3a"], [intersect(head(), box(0, 104, 240, 160)), "body"],
  [polyStroke([[30, 94, 8], [210, 94, 8]]), "#d6455d"], [polygon([[40, 160], [200, 160], [186, 208], [54, 208]]), "#1c1a28"], [mirror(polyStroke([[70, 112, 3], [94, 120, 3]])), "#00000060"], ...finish(176)])
// Scientist: wild hair, goggles on forehead (villain-ish)
const scHair = smooth(14, circle(60, 64, 30), circle(100, 44, 32), circle(144, 40, 34), circle(184, 62, 30), circle(34, 98, 20), circle(206, 98, 20))
const scSil = smooth(5, head(), scHair)
const scientist = D("madsci", "Mad Scientist", scSil, eyes(150, 34, { mouth: true }), [...sticker(scSil), [scHair, "#f4f1ea"], [head(), "body"], [smooth(10, circle(80, 80, 28), circle(124, 66, 32), circle(168, 78, 28)), "#f4f1ea"],
  [mirror(union(circle(80, 100, 17))), "#2a1d1a"], [mirror(circle(80, 100, 11)), "#8fe0ff"], [polyStroke([[100, 100, 4], [140, 100, 4]]), "#2a1d1a"], ...finish(176), [ellipse(120, 188, 14, 7), "#7a2c3a"]])
// Guardbot: robot guardian with antenna, visor
const gbSil = smooth(5, box(32, 54, 208, 208, 36), circle(120, 22, 11), polyStroke([[120, 56, 4], [120, 24, 4]]), mirror(box(18, 100, 36, 150, 6)))
const guard = D("guardbot", "Guardbot", gbSil, eyes(136, 34, { ink: "#bfeaff", mouth: false, w: 24, h: 24 }), [...sticker(gbSil), [mirror(box(18, 100, 36, 150, 6)), "#6f7c8b"], [polyStroke([[120, 56, 4], [120, 24, 4]]), "#6f7c8b"], [circle(120, 22, 11), "#ff5a5a"], [box(32, 54, 208, 208, 36), "body"],
  [box(48, 108, 192, 164, 22), "#171c28"], [intersect(box(32, 54, 208, 208, 36), box(0, 176, 240, 240)), SHADE], [polyStroke([[84, 190, 3], [156, 190, 3]]), "#00000055"], [union(polyStroke([[96, 186, 1.5], [96, 198, 1.5]]), polyStroke([[120, 186, 1.5], [120, 198, 1.5]]), polyStroke([[144, 186, 1.5], [144, 198, 1.5]])), "#00000055"],
  [union(circle(52, 74, 4), circle(188, 74, 4)), "#ffffff80"], [polygon([[104, 66], [136, 66], [120, 94]]), GOLD]])

export const CHIBI: Def[] = [captain, domino, speedster, titan, cyborg, sidekick, mystic, pyro, nova, ninja, scientist, guard]
