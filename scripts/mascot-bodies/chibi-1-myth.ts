/**
 * KINGBOT: the "Chibi" pack: twelve original mythical creatures on rounded-square heads, big eyes, tiny horns and wings.
 * All original designs. Same kit and rules as heroes.ts (240-unit square, bottom layer first, "body" = the bot's colour).
 * Loaded by `node --experimental-strip-types`, so only erasable type syntax.
 */

import { box, circle, ellipse, grow, intersect, mirror, polygon, polyStroke, smooth, stroke, subtract, union } from "./draw.ts"
import { type Def } from "./carved.ts"

const OUTLINE = "#2a1d1a"
const CREAM = "#fff7ec"
const GOLD = "#f2c94c"
const BONE = "#f1e6c8"
const BLUSH = "#ff6f8f66"
const SHADE = "#00000030"
const SHINE = "#ffffff66"
const WHITE = "#ffffff"

const sticker = (face: ReturnType<typeof circle>): Def["parts"] => [[grow(face, 13), CREAM], [grow(face, 7), OUTLINE]]
/** The chibi head: a fat rounded square, wider than tall. */
const head = (top = 56, bottom = 208) => box(30, top, 210, bottom, 56)
/** Cheeks, a little shine on the forehead and a soft shade at the chin: the same finishing every creature gets. */
const finish = (cy = 168, top = 56, bottom = 208): Def["parts"] => [
  [intersect(head(top, bottom), box(0, bottom - 22, 240, 240)), SHADE],
  [mirror(ellipse(66, cy, 14, 9)), BLUSH],
  [mirror(polyStroke([[56, top + 26, 4], [74, top + 14, 3]])), SHINE],
]
const eyes = (cy = 140, dx = 34, extra: Partial<Def["eyes"]> = {}): Def["eyes"] => ({ cx: 120, cy, dx, w: 26, h: 34, round: 38, ink: OUTLINE, mouth: true, ...extra })
const D = (id: string, name: string, face: Def["face"], e: Def["eyes"], parts: Def["parts"]): Def => ({ id, name, paint: "bot", bone: null, face, eyes: e, parts })

// Dragon
const dragonHorns = mirror(stroke([76, 70], [66, 44], [52, 30], [46, 14], 10, 3))
const dragonFins = mirror(polygon([[30, 120], [6, 100], [12, 146], [6, 168], [32, 164]]))
const dragonSil = smooth(5, head(), dragonHorns, dragonFins)
const dragon = D("dragonet", "Dragon", dragonSil, eyes(140, 36, { mouth: false }), [
  ...sticker(dragonSil), [dragonHorns, BONE], [dragonFins, GOLD], [head(), "body"],
  [polygon([[104, 58], [120, 28], [136, 58]]), GOLD], ...finish(),
  [ellipse(120, 176, 34, 22), "#ffffff30"], [mirror(ellipse(110, 172, 3.5, 2.5)), OUTLINE],
  [mirror(polyStroke([[112, 192, 2.5], [120, 198, 2.5], [128, 192, 2.5]])), OUTLINE],
])

// Unicorn
const uniHorn = polygon([[108, 70], [120, 6], [132, 70]])
const uniEars = mirror(polygon([[52, 70], [40, 30], [82, 58]]))
const uniMane = mirror(smooth(8, ellipse(34, 130, 22, 56), ellipse(36, 176, 18, 30)))
const uniSil = smooth(5, head(), uniEars, uniMane, grow(uniHorn, 2))
const unicorn = D("unicorny", "Unicorn", uniSil, eyes(144, 34), [
  ...sticker(uniSil), [uniMane, "#ff8fd0"], [uniEars, "body"], [mirror(polygon([[56, 62], [50, 44], [70, 58]])), "#ffd2e8"],
  [head(), "body"], [grow(uniHorn, 2), OUTLINE], [uniHorn, GOLD],
  [polyStroke([[112, 56, 1.5], [128, 40, 1.5]]), "#ffffff99"], [polyStroke([[114, 34, 1.5], [124, 20, 1.5]]), "#ffffff99"],
  [smooth(6, ellipse(86, 70, 30, 14), ellipse(122, 76, 30, 12)), "#ff8fd0"], ...finish(172),
])

// Phoenix
const phFlame = union(polygon([[96, 62], [120, 6], [144, 62]]), polygon([[70, 66], [74, 22], [106, 60]]), polygon([[134, 60], [166, 22], [170, 66]]))
const phWings = mirror(smooth(6, polygon([[34, 120], [4, 88], [8, 132], [2, 176], [38, 178]])))
const phSil = smooth(5, head(), grow(phFlame, 2), phWings)
const phoenix = D("phoenix", "Phoenix", phSil, eyes(142, 34, { mouth: false }), [
  ...sticker(phSil), [phWings, "#ff8a3d"], [phFlame, "#ff5a36"],
  [polygon([[106, 60], [120, 24], [134, 60]]), "#ffd23d"], [head(), "body"], ...finish(),
  [polygon([[106, 170], [134, 170], [120, 190]]), "#ffb830"], [polyStroke([[106, 170, 1.5], [134, 170, 1.5]]), "#c8741f"],
])

// Griffin
const grEars = mirror(polygon([[48, 70], [34, 22], [86, 56]]))
const grWings = mirror(smooth(6, polygon([[30, 110], [2, 80], [4, 118], [2, 160], [34, 160]])))
const grSil = smooth(5, head(), grEars, grWings)
const griffin = D("griffin", "Griffin", grSil, eyes(138, 36, { mouth: false }), [
  ...sticker(grSil), [grWings, "#f4efe6"], [grEars, GOLD], [head(), "body"],
  [smooth(8, ellipse(120, 76, 70, 22)), "#f4efe6"], [mirror(polyStroke([[62, 70, 3], [82, 92, 3]])), "#d8d0c0"],
  ...finish(166), [polygon([[96, 160], [144, 160], [120, 206]]), GOLD], [polyStroke([[100, 170, 2], [140, 170, 2]]), "#c8901f"],
])

// Kraken
const krArms = mirror(union(polyStroke([[56, 188, 12], [38, 220, 9], [60, 234, 6]]), polyStroke([[92, 196, 12], [88, 228, 9], [108, 236, 6]])))
const krSil = smooth(8, head(40, 190), krArms)
const kraken = D("krakenling", "Kraken", krSil, eyes(122, 36, { mouth: false }), [
  ...sticker(krSil), [krArms, "body"], [krArms, "#00000026"], [head(40, 190), "body"], ...finish(152, 40, 190),
  [mirror(circle(76, 70, 7)), "#ffffff4d"], [mirror(circle(60, 96, 4)), "#ffffff4d"],
  [mirror(polyStroke([[112, 160, 2.5], [120, 168, 2.5], [128, 160, 2.5]])), OUTLINE],
])

// Yeti
const yFur = smooth(10, head(46, 210), mirror(polygon([[36, 70], [18, 94], [38, 106]])), polygon([[70, 52], [92, 30], [118, 50], [146, 30], [170, 52]]))
const yFace = ellipse(120, 150, 62, 50)
const yeti = D("yetiling", "Yeti", yFur, eyes(142, 30), [
  ...sticker(yFur), [yFur, "#eaf6ff"], [intersect(yFur, box(0, 186, 240, 240)), "#9fc4de40"],
  [yFace, "body"], [mirror(ellipse(62, 160, 13, 8)), BLUSH],
  [mirror(polyStroke([[44, 100, 3], [54, 114, 3]])), "#9fc4de"], [polygon([[112, 88], [120, 100], [128, 88]]), "#9fc4de"],
  [circle(120, 174, 5), "#2a1d1a22"],
])

// Kitsune (fox spirit)
const kitEars = mirror(polygon([[44, 78], [34, 14], [96, 56]]))
const kitTails = mirror(smooth(10, ellipse(20, 150, 20, 46)))
const kitSil = smooth(5, head(), kitEars, kitTails)
const kitsune = D("kitsune", "Kitsune", kitSil, eyes(144, 34), [
  ...sticker(kitSil), [kitTails, "#fff7ec"], [kitEars, "body"], [mirror(polygon([[52, 66], [46, 36], [78, 58]])), "#2a1d1a99"],
  [head(), "body"], [intersect(head(), union(ellipse(120, 196, 64, 30), mirror(ellipse(46, 156, 24, 22)))), "#fff7ec"],
  [mirror(polyStroke([[60, 120, 2.5], [72, 130, 2.5]])), "#e0483c"], [circle(120, 72, 7), "#e0483c"], ...finish(168),
  [ellipse(120, 160, 5, 3.5), OUTLINE],
])

// Cyclops
const cyHead = head(50, 208)
const cyHorns = mirror(polygon([[74, 62], [58, 20], [96, 54]]))
const cySil = smooth(5, cyHead, cyHorns)
const cyclops = D("cyclops", "Cyclops", cySil, { cx: 120, cy: 138, dx: 0, w: 52, h: 52, round: 58, ink: OUTLINE, mouth: true }, [
  ...sticker(cySil), [cyHorns, BONE], [cyHead, "body"], ...finish(172, 50, 208),
  [mirror(polyStroke([[64, 92, 4], [100, 100, 4]])), "#00000040"], [mirror(polygon([[74, 186], [82, 206], [92, 186]])), WHITE],
])

// Gargoyle
const gaWings = mirror(smooth(4, polygon([[34, 100], [2, 70], [4, 112], [2, 150], [34, 150]])))
const gaHorns = mirror(stroke([78, 66], [60, 50], [56, 24], [42, 10], 9, 3))
const gaSil = smooth(5, head(), gaWings, gaHorns)
const gargoyle = D("gargoyle", "Gargoyle", gaSil, eyes(142, 34, { ink: "#ffe08a", mouth: false }), [
  ...sticker(gaSil), [gaWings, "#4a4f5c"], [gaHorns, "#4a4f5c"], [head(), "body"], [head(), "#00000022"],
  ...finish(),
  [mirror(polyStroke([[50, 100, 5], [84, 118, 5]])), "#2b2f3a"],
  [mirror(polygon([[96, 184], [104, 200], [112, 184]])), WHITE], [polyStroke([[96, 184, 2.5], [144, 184, 2.5]]), OUTLINE],
  [polyStroke([[64, 190, 2], [78, 200, 1.5]]), "#00000055"],
])

// Treant (tree spirit)
const trLeaves = smooth(10, circle(76, 64, 30), circle(120, 48, 34), circle(164, 64, 30), circle(40, 84, 20), circle(200, 84, 20))
const trHead = head(66, 214)
const trSil = smooth(5, trHead, trLeaves)
const treant = D("treant", "Treant", trSil, eyes(150, 34, { ink: "#2b3a14" }), [
  ...sticker(trSil), [trLeaves, "#4aa24a"], [union(circle(100, 38, 12), circle(150, 70, 10), circle(60, 78, 9)), "#6cc460"],
  [trHead, "body"], [trHead, "#8a5a2e"], ...finish(176, 66, 214),
  [union(polyStroke([[60, 120, 2.5], [76, 124, 2.5], [86, 140, 2]]), polyStroke([[176, 190, 2.5], [160, 198, 2.5]])), "#5a3a1c"],
  [circle(176, 120, 11), "#d6455d"], [circle(176, 120, 5), "#8a1f30"], [ellipse(120, 192, 7, 4), "#5a3a1c"],
])

// Minotaur
const miHorns = mirror(stroke([62, 80], [32, 76], [16, 52], [18, 28], 12, 4))
const miEars = mirror(ellipse(28, 112, 20, 11))
const miSil = smooth(5, head(), miHorns, miEars)
const minotaur = D("minotaur", "Minotaur", miSil, eyes(138, 34, { mouth: false }), [
  ...sticker(miSil), [miHorns, BONE], [miEars, "body"], [head(), "body"], ...finish(),
  [ellipse(120, 182, 46, 28), "#00000030"], [mirror(circle(104, 182, 5)), OUTLINE],
  [circle(120, 206, 9), GOLD], [polyStroke([[112, 192, 2], [120, 196, 2], [128, 192, 2]]), OUTLINE],
  [smooth(6, ellipse(120, 64, 40, 14)), "#00000024"],
])

// Sprite (tiny fairy)
const spWings = mirror(union(smooth(6, ellipse(28, 70, 26, 44)), smooth(6, ellipse(36, 140, 18, 26))))
const spLeaf = polygon([[100, 66], [120, 14], [140, 66]])
const spSil = smooth(5, head(), spWings, grow(spLeaf, 2))
const sprite = D("sprite", "Sprite", spSil, eyes(146, 34, { mouth: true }), [
  ...sticker(spSil), [spWings, "#bfeaff"], [mirror(polyStroke([[26, 54, 2], [30, 90, 2]])), "#ffffffaa"],
  [head(), "body"], [grow(spLeaf, 2), OUTLINE], [spLeaf, "#4ec06a"], [polyStroke([[120, 28, 1.5], [120, 62, 1.5]]), "#2f8a4a"],
  ...finish(170), [mirror(star(52, 120, 8, 3.5)), "#fff6b0"], [star(196, 96, 6, 2.5), "#fff6b0"],
])
function star(cx: number, cy: number, o: number, i: number) {
  return polygon(Array.from({ length: 10 }, (_, k) => {
    const r = k % 2 === 0 ? o : i, a = (-90 + k * 36) * Math.PI / 180
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as [number, number]
  }))
}

export const CHIBI: Def[] = [dragon, unicorn, phoenix, griffin, kraken, yeti, kitsune, cyclops, gargoyle, treant, minotaur, sprite]
