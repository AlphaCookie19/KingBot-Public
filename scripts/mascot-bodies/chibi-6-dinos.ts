/** KINGBOT preview: Group G, "Dinos": twelve original chibi dinosaurs. */
import { box, circle, ellipse, grow, intersect, mirror, polygon, polyStroke, smooth, stroke, subtract, union } from "./draw.ts"
import { type Def } from "./carved.ts"
const OUTLINE = "#2a1d1a", CREAM = "#fff7ec", GOLD = "#f2c94c", BONE = "#f1e6c8", BLUSH = "#ff6f8f66", SHADE = "#00000030", SHINE = "#ffffff66", WHITE = "#ffffff"
const sticker = (f: ReturnType<typeof circle>): Def["parts"] => [[grow(f, 13), CREAM], [grow(f, 7), OUTLINE]]
const head = (t = 56, b = 208) => box(30, t, 210, b, 58)
const finish = (cy = 168, t = 56, b = 208): Def["parts"] => [
  [intersect(head(t, b), box(0, b - 22, 240, 240)), SHADE], [mirror(ellipse(64, cy, 14, 9)), BLUSH], [mirror(polyStroke([[56, t + 26, 4], [74, t + 14, 3]])), SHINE]]
const eyes = (cy = 140, dx = 34, x: Partial<Def["eyes"]> = {}): Def["eyes"] => ({ cx: 120, cy, dx, w: 26, h: 34, round: 38, ink: OUTLINE, mouth: true, ...x })
const D = (id: string, name: string, face: Def["face"], e: Def["eyes"], parts: Def["parts"]): Def => ({ id, name, paint: "bot", bone: null, face, eyes: e, parts })
const nostrils = [mirror(ellipse(108, 176, 3.5, 2.5)), OUTLINE] as [ReturnType<typeof mirror>, string]

// T-Rex: wide snout, tiny teeth, brow ridge
const trSnout = ellipse(120, 180, 64, 34), trSil = smooth(5, head(46, 200), trSnout)
const trex = D("rexy", "T-Rex", trSil, eyes(122, 36, { mouth: false }), [...sticker(trSil), [head(46, 200), "body"], [trSnout, "body"], [trSnout, "#ffffff2a"], ...finish(158, 46, 200), nostrils,
  [polyStroke([[82, 196, 2.5], [158, 196, 2.5]]), OUTLINE], [union(mirror(polygon([[90, 196], [96, 208], [102, 196]])), mirror(polygon([[110, 196], [116, 206], [122, 196]]))), WHITE], [mirror(polyStroke([[56, 96, 4], [92, 104, 4]])), "#00000050"]])
// Triceratops: frill + three horns
const tcFrill = ellipse(120, 92, 112, 70), tcHorns = union(mirror(polygon([[66, 96], [48, 40], [88, 84]])), polygon([[112, 160], [128, 160], [120, 124]]))
const tcSil = smooth(5, head(70, 214), tcFrill, tcHorns)
const trike = D("trikey", "Triceratops", tcSil, eyes(150, 34, { mouth: true }), [...sticker(tcSil), [tcFrill, "#f08a5d"], [union(circle(46, 70, 7), circle(72, 44, 7), circle(120, 30, 7), circle(168, 44, 7), circle(194, 70, 7)), GOLD], [head(70, 214), "body"],
  [mirror(polygon([[66, 96], [48, 40], [88, 84]])), BONE], [ellipse(120, 188, 38, 18), "#ffffff30"], ...finish(178, 70, 214), [polygon([[112, 160], [128, 160], [120, 124]]), BONE]])
// Stegosaurus: back plates along the top
const stPlates = union(polygon([[50, 62], [66, 14], [92, 54]]), polygon([[90, 52], [112, 4], [138, 50]]), polygon([[136, 54], [160, 14], [180, 62]]))
const stSil = smooth(4, head(), grow(stPlates, 2))
const stego = D("stegy", "Stegosaurus", stSil, eyes(146, 34), [...sticker(stSil), [stPlates, "#ffb347"], [polyStroke([[78, 52, 2], [66, 26, 2]]), "#ffffff70"], [head(), "body"], [ellipse(120, 192, 56, 20), "#ffffff30"], ...finish(176), [ellipse(120, 170, 5, 3), OUTLINE]])
// Brachio: long neck stub with leafy snack
const brNeck = box(86, 0, 154, 110, 28), brSil = smooth(8, head(96, 214), brNeck)
const brachio = D("longneck", "Longneck", brSil, eyes(156, 34, { w: 24, h: 32 }), [...sticker(brSil), [brNeck, "body"], [brNeck, "#ffffff22"], [mirror(polyStroke([[96, 20, 2], [96, 86, 2]])), "#00000020"], [head(96, 214), "body"], [union(circle(120, 10, 12), circle(100, 24, 9), circle(140, 24, 9)), "#4ec06a"],
  ...finish(184, 96, 214), [circle(120, 40, 3), "#00000040"], [union(circle(106, 60, 3), circle(134, 70, 3)), "#00000030"], [ellipse(120, 186, 4, 3), OUTLINE]])
// Raptor: feather crest, narrow brow, fierce
const rpCrest = union(polygon([[70, 70], [78, 14], [104, 58]]), polygon([[100, 60], [120, 2], [140, 60]]), polygon([[136, 58], [162, 14], [170, 70]]))
const rpSil = smooth(4, head(), grow(rpCrest, 2))
const raptor = D("raptory", "Raptor", rpSil, eyes(140, 34, { ink: "#ffe66a", mouth: false, w: 22, h: 30 }), [...sticker(rpSil), [rpCrest, "#d6455d"], [head(), "body"], [intersect(head(), box(0, 0, 240, 88)), "#00000030"], [mirror(polyStroke([[50, 108, 5], [92, 126, 5]])), "#2a1d1a"],
  ...finish(), [mirror(polygon([[92, 188], [98, 204], [106, 190]])), WHITE], [polyStroke([[92, 188, 2.5], [120, 194, 2.5], [148, 188, 2.5]]), OUTLINE], nostrils])
// Ankylosaurus: armour studs and a club tail peeking out
const anSpikes = union(circle(56, 66, 14), circle(92, 52, 14), circle(148, 52, 14), circle(184, 66, 14))
const anSil = smooth(5, head(), grow(anSpikes, 2), circle(222, 190, 20))
const anky = D("ankyloy", "Ankylo", anSil, eyes(146, 34), [...sticker(anSil), [circle(222, 190, 20), "#8a6a4a"], [head(), "body"], [intersect(head(), box(0, 0, 240, 100)), "#00000028"], [anSpikes, "#e6d3a8"], [anSpikes, "#00000020"],
  [union(circle(70, 110, 6), circle(170, 110, 6), circle(120, 96, 6)), "#00000030"], ...finish(176), [ellipse(120, 174, 5, 3), OUTLINE]])
// Pterodactyl: crest + beak + wing flaps
const ptCrest = polygon([[120, 56], [92, 6], [150, 50]]), ptWings = mirror(smooth(4, polygon([[34, 100], [0, 70], [2, 120], [-2, 164], [34, 150]])))
const ptSil = smooth(5, head(), ptCrest, ptWings)
const ptero = D("pterry", "Pterodactyl", ptSil, eyes(138, 34, { mouth: false }), [...sticker(ptSil), [ptWings, "#8f6ad0"], [ptCrest, "#ff8a5d"], [head(), "body"], ...finish(), [polygon([[84, 164], [156, 164], [120, 226]]), "#ffd23d"], [polyStroke([[92, 176, 2], [148, 176, 2]]), "#c8901f"]])
// Spinosaurus: tall sail on top and a long snout
const spSail = polygon([[36, 80], [66, 12], [96, 46], [126, 4], [156, 46], [186, 12], [204, 80]]), spSnout = ellipse(120, 186, 52, 26)
const spSil2 = smooth(5, head(64, 206), grow(spSail, 2), spSnout)
const spino = D("spiny", "Spinosaurus", spSil2, eyes(144, 34, { mouth: false }), [...sticker(spSil2), [spSail, "#46a8d8"], [union(polyStroke([[66, 22, 2], [78, 74, 2]]), polyStroke([[126, 14, 2], [120, 70, 2]]), polyStroke([[186, 22, 2], [174, 74, 2]])), "#2c6f94"],
  [head(64, 206), "body"], [spSnout, "body"], [spSnout, "#ffffff2a"], ...finish(176, 64, 206), nostrils, [polyStroke([[84, 196, 2], [156, 196, 2]]), OUTLINE]])
// Parasaur: tube crest sweeping back
const pcCrest = stroke([120, 58], [130, 20], [168, 4], [214, 22], 18, 10)
const pcSil = smooth(5, head(), pcCrest)
const para = D("parasaur", "Parasaur", pcSil, eyes(144, 34), [...sticker(pcSil), [pcCrest, "#f0a040"], [polyStroke([[130, 24, 2], [176, 10, 2]]), "#ffffff70"], [head(), "body"], [ellipse(120, 188, 44, 18), "#ffffff30"], ...finish(176), nostrils])
// Hatchling: wearing half an eggshell
const hhShell = intersect(box(24, 0, 216, 100), ellipse(120, 100, 98, 56)), hhZig = polyStroke([[30, 96, 3], [56, 80, 3], [80, 98, 3], [104, 80, 3], [128, 98, 3], [152, 80, 3], [176, 98, 3], [210, 82, 3]])
const hhSil = smooth(4, head(70, 212), hhShell)
const hatch = D("hatchling", "Hatchling", hhSil, eyes(152, 34, { w: 28, h: 36 }), [...sticker(hhSil), [head(70, 212), "body"], [hhShell, "#fff4dc"], [hhZig, "#e9d9b6"], [union(circle(90, 50, 6), circle(150, 40, 5), circle(180, 62, 4)), "#c9a36a"], ...finish(180, 70, 212), [ellipse(120, 176, 5, 3), OUTLINE]])
// Fossil: skull with a bone-colour face and ribs
const fsSil = head()
const fossil = D("fossil", "Fossil", fsSil, eyes(140, 34, { mouth: false }), [...sticker(fsSil), [head(), "#e9dcc0"], [intersect(head(), ellipse(120, 140, 86, 70)), "body"], [intersect(head(), ellipse(120, 140, 86, 70)), "#00000020"],
  [union(polyStroke([[44, 188, 3], [196, 188, 3]]), polyStroke([[56, 200, 3], [184, 200, 3]])), "#c9b68a"], [union(mirror(polyStroke([[50, 80, 3], [70, 90, 3]])), circle(120, 82, 6)), "#c9b68a"], ...finish(176), [ellipse(120, 172, 5, 3), OUTLINE]])
// Amber dino: sleeping in a block of amber with a tiny bug
const amSil = box(26, 40, 214, 212, 50)
const amber = D("amber", "Amber", amSil, eyes(138, 34, { w: 24, h: 8, mouth: true }), [...sticker(amSil), [amSil, "#f2a93b"], [amSil, "#ffe08a55"], [ellipse(120, 138, 70, 54), "body"], [ellipse(120, 138, 70, 54), "#00000018"], [mirror(polyStroke([[44, 66, 4], [64, 56, 3]])), SHINE],
  [union(circle(190, 70, 8), circle(176, 60, 4)), "#8a5a2e"], [mirror(ellipse(76, 160, 11, 7)), BLUSH], [union(polyStroke([[60, 196, 2], [76, 192, 2]]), polyStroke([[168, 190, 2], [184, 196, 2]])), "#ffffff80"], [polyStroke([[100, 192, 2.5], [120, 198, 2.5], [140, 192, 2.5]]), OUTLINE]])

export const CHIBI: Def[] = [trex, trike, stego, brachio, raptor, anky, ptero, spino, para, hatch, fossil, amber]
