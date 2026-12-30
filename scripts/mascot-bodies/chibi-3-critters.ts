/** KINGBOT preview: Group D, "Critters": original elemental collectible creatures. No characters from any game. */
import { box, circle, ellipse, grow, intersect, mirror, polygon, polyStroke, smooth, stroke, union } from "./draw.ts"
import { type Def } from "./carved.ts"
const OUTLINE = "#2a1d1a", CREAM = "#fff7ec", BLUSH = "#ff6f8f66", SHADE = "#00000030", SHINE = "#ffffff66", WHITE = "#ffffff"
const sticker = (f: ReturnType<typeof circle>): Def["parts"] => [[grow(f, 13), CREAM], [grow(f, 7), OUTLINE]]
const head = (t = 56, b = 208) => box(30, t, 210, b, 62)
const finish = (cy = 168, t = 56, b = 208): Def["parts"] => [
  [intersect(head(t, b), box(0, b - 22, 240, 240)), SHADE], [mirror(ellipse(64, cy, 14, 9)), BLUSH], [mirror(polyStroke([[56, t + 26, 4], [74, t + 14, 3]])), SHINE]]
const eyes = (cy = 140, dx = 34, x: Partial<Def["eyes"]> = {}): Def["eyes"] => ({ cx: 120, cy, dx, w: 28, h: 36, round: 40, ink: OUTLINE, mouth: true, ...x })
const D = (id: string, name: string, face: Def["face"], e: Def["eyes"], parts: Def["parts"]): Def => ({ id, name, paint: "bot", bone: null, face, eyes: e, parts })

// Fire: fox cub with flame ears and a flame tuft
const eEars = mirror(polygon([[52, 78], [34, 14], [94, 58]])), eTuft = polygon([[102, 64], [120, 18], [138, 64]])
const eSil = smooth(5, head(), eEars, grow(eTuft, 2))
const ember = D("emberkit", "Emberkit", eSil, eyes(144), [...sticker(eSil), [eEars, "body"], [mirror(polygon([[58, 68], [46, 34], [80, 58]])), "#ffb830"], [head(), "body"], [eTuft, "#ff6a2a"], [polygon([[110, 64], [120, 38], [130, 64]]), "#ffd23d"],
  [ellipse(120, 186, 50, 24), "#fff1d6"], ...finish(172), [ellipse(120, 168, 6, 4), OUTLINE]])
// Water: axolotl-like with gill frills
const wFrill = mirror(union(stroke([38, 96], [10, 80], [4, 66], 10, 4), stroke([36, 118], [6, 116], [2, 104], 10, 4), stroke([36, 140], [10, 148], [4, 138], 10, 4)))
const wSil = smooth(4, head(), wFrill)
const bubble = D("bubblefin", "Bubblefin", wSil, eyes(140, 36), [...sticker(wSil), [wFrill, "#ff8fb4"], [head(), "body"], [ellipse(120, 192, 60, 22), "#ffffff38"], ...finish(170),
  [union(circle(180, 80, 9), circle(160, 66, 5), circle(196, 104, 4)), "#ffffff70"], [polygon([[102, 56], [120, 28], [138, 56]]), "#ff8fb4"]])
// Grass: bunny with leaf ears
const gEars = mirror(polygon([[78, 66], [44, 40], [60, 4], [100, 56]]))
const gSil = smooth(5, head(70, 212), gEars)
const sprout = D("sproutle", "Sproutle", gSil, eyes(150, 34), [...sticker(gSil), [gEars, "#4ec06a"], [mirror(polyStroke([[82, 58, 2], [62, 22, 1.5]])), "#2f8a4a"], [head(70, 212), "body"],
  [polygon([[108, 76], [120, 48], [132, 76]]), "#4ec06a"], [circle(120, 52, 6), "#ffd23d"], ...finish(178, 70, 212), [ellipse(120, 176, 5, 3.5), OUTLINE]])
// Electric: bat with a bolt tail-tip
const zWings = mirror(smooth(4, polygon([[34, 100], [2, 62], [6, 118], [-2, 150], [34, 148]]))), zEars = mirror(polygon([[58, 72], [48, 14], [96, 58]]))
const zSil = smooth(5, head(), zWings, zEars)
const zap = D("zapbat", "Zapbat", zSil, eyes(142, 34, { ink: "#fff27a", mouth: false }), [...sticker(zSil), [zWings, "#6a4ab8"], [zEars, "body"], [head(), "#3b2f66"], [ellipse(120, 150, 70, 52), "body"], ...finish(),
  [polygon([[112, 70], [132, 70], [122, 92], [136, 92], [108, 128], [116, 100], [104, 100]]), "#ffe04a"], [polyStroke([[104, 184, 2.5], [120, 192, 2.5], [136, 184, 2.5]]), OUTLINE], [mirror(polygon([[108, 188], [114, 202], [120, 190]])), WHITE]])
// Rock: pebble hedgehog
const rSpikes = union(polygon([[44, 90], [70, 36], [96, 72]]), polygon([[88, 66], [120, 16], [152, 66]]), polygon([[144, 72], [170, 36], [196, 90]]))
const rSil = smooth(4, head(60, 210), grow(rSpikes, 2))
const pebble = D("pebblet", "Pebblet", rSil, eyes(150, 34), [...sticker(rSil), [rSpikes, "#8f8a82"], [mirror(polyStroke([[86, 36, 2], [98, 62, 2]])), "#ffffff40"], [head(60, 210), "body"], [intersect(head(60, 210), box(0, 60, 240, 108)), "#00000026"],
  [circle(92, 100, 8), "#ffffff30"], [circle(150, 92, 6), "#ffffff30"], ...finish(176, 60, 210), [ellipse(120, 176, 8, 5), OUTLINE]])
// Ice: round chick with a frost crest and little flippers
const iFl = mirror(smooth(4, ellipse(26, 150, 18, 30))), iCrest = union(polygon([[96, 60], [104, 18], [116, 56]]), polygon([[112, 56], [124, 8], [136, 56]]), polygon([[130, 58], [144, 22], [152, 64]]))
const iSil = smooth(5, head(56, 212), iFl, grow(iCrest, 2))
const frost = D("frostick", "Frostick", iSil, eyes(144, 34, { mouth: false }), [...sticker(iSil), [iFl, "body"], [iCrest, "#bfeaff"], [head(56, 212), "body"], [ellipse(120, 176, 56, 34), "#ffffffcc"],
  ...finish(170, 56, 212), [polygon([[104, 164], [136, 164], [120, 186]]), "#ffb830"], [union(star(60, 100, 7), star(184, 112, 5)), "#ffffffcc"]])
function star(cx: number, cy: number, r: number) { return polygon([[cx, cy - r], [cx + r * 0.3, cy - r * 0.3], [cx + r, cy], [cx + r * 0.3, cy + r * 0.3], [cx, cy + r], [cx - r * 0.3, cy + r * 0.3], [cx - r, cy], [cx - r * 0.3, cy - r * 0.3]]) }
// Sky: cloud lamb
const cFluff = smooth(14, circle(60, 76, 34), circle(104, 52, 36), circle(150, 52, 36), circle(190, 78, 32), circle(34, 130, 24), circle(206, 132, 24))
const cSil = smooth(6, head(), cFluff)
const cloud = D("cloudlet", "Cloudlet", cSil, eyes(146, 32), [...sticker(cSil), [cFluff, "#ffffff"], [intersect(cFluff, box(0, 90, 240, 150)), "#bfd8f0"], [head(), "body"], [smooth(10, circle(70, 80, 26), circle(116, 62, 30), circle(160, 66, 28)), "#ffffffee"],
  [mirror(ellipse(30, 118, 14, 18)), "#4a4f66"], ...finish(172), [ellipse(120, 178, 5, 3), OUTLINE]])
// Dark: moon cat
const dEars = mirror(polygon([[50, 76], [40, 16], [96, 58]])), dMoon = polygon([[120, 44], [100, 70], [120, 62], [140, 70]])
const dSil = smooth(5, head(), dEars)
const shade = D("shadepaw", "Shadepaw", dSil, eyes(142, 34, { ink: "#ffe66a", mouth: false }), [...sticker(dSil), [dEars, "#2b2440"], [head(), "#2b2440"], [ellipse(120, 150, 66, 52), "body"], [head(), "#00000040"],
  [mirror(polygon([[56, 68], [50, 40], [78, 58]])), "#c06cff"], [subtract2(), "#ffe66a"], ...finish(), [mirror(polyStroke([[40, 150, 2], [14, 144, 2]])), "#ffffffaa"], [mirror(polyStroke([[40, 162, 2], [14, 168, 2]])), "#ffffffaa"], [polygon([[112, 168], [128, 168], [120, 176]]), "#c06cff"]])
function subtract2() { return ellipse(120, 78, 0.1, 0.1) }
// Bug: bee with antennae
const bAnt = mirror(polyStroke([[96, 66, 4], [84, 34, 3], [66, 14, 3]])), bBalls = mirror(circle(64, 12, 9)), bWings = mirror(smooth(6, ellipse(30, 90, 18, 34)))
const bSil = smooth(5, head(), bAnt, bBalls, bWings)
const buzz = D("buzzlet", "Buzzlet", bSil, eyes(144, 34), [...sticker(bSil), [bWings, "#d7f0ff"], [bAnt, OUTLINE], [bBalls, "#ffd23d"], [head(), "body"], [intersect(head(), union(box(0, 80, 240, 100), box(0, 188, 240, 206))), "#2a1d1a"],
  [intersect(head(), box(0, 80, 240, 100)), "#2a1d1a"], ...finish(172), [ellipse(120, 176, 5, 3.5), OUTLINE]])
// Crystal: gem head
const gemTop = polygon([[50, 90], [80, 38], [160, 38], [190, 90]]), gemBody = head(80, 208)
const gSil2 = smooth(5, gemBody, gemTop)
const gem = D("gemling", "Gemling", gSil2, eyes(148, 34), [...sticker(gSil2), [gemBody, "body"], [gemTop, "body"], [gemTop, "#ffffff40"], [polyStroke([[80, 38, 2], [100, 90, 2]]), "#ffffff80"], [polyStroke([[160, 38, 2], [140, 90, 2]]), "#00000030"], [polyStroke([[120, 38, 2], [120, 90, 2]]), "#ffffff50"],
  ...finish(176, 80, 208), [union(star(52, 70, 8), star(190, 60, 6)), "#ffffffcc"], [ellipse(120, 176, 5, 3), OUTLINE]])
// Desert: cactus pup
const cArms = mirror(union(stroke([40, 150], [14, 140], [10, 104], 18, 14)))
const cSil2 = smooth(6, head(46, 210), cArms)
const cactus = D("cactling", "Cactling", cSil2, eyes(144, 34), [...sticker(cSil2), [cArms, "#58b866"], [head(46, 210), "#58b866"], [head(46, 210), "body"], [intersect(head(46, 210), union(polyStroke([[70, 56, 3], [70, 200, 3]]), polyStroke([[120, 50, 3], [120, 206, 3]]), polyStroke([[170, 56, 3], [170, 200, 3]]))), "#00000020"],
  ...finish(172, 46, 210), [circle(120, 46, 12), "#ff8fb4"], [circle(120, 46, 5), "#ffd23d"], [union(polyStroke([[30, 90, 1.5], [24, 86, 1.5]]), polyStroke([[210, 100, 1.5], [216, 96, 1.5]])), WHITE], [ellipse(120, 176, 5, 3), OUTLINE]])
// Moon moth
const mWings = mirror(smooth(8, polygon([[34, 90], [0, 48], [-4, 120], [34, 150]]))), mAnt = mirror(polyStroke([[100, 64, 4], [92, 36, 3], [74, 20, 2]]))
const mSil = smooth(5, head(), mWings, mAnt)
const moth = D("mothlet", "Mothlet", mSil, eyes(142, 34), [...sticker(mSil), [mWings, "#9b7be0"], [mirror(circle(14, 100, 12)), "#ffe66a"], [mAnt, OUTLINE], [head(), "body"], [ellipse(120, 188, 60, 24), "#ffffff40"],
  ...finish(170), [mirror(circle(70, 64, 5)), "#ffffff80"], [polygon([[112, 66], [128, 66], [120, 82]]), "#ffe66a"]])

export const CHIBI: Def[] = [ember, bubble, sprout, zap, pebble, frost, cloud, shade, buzz, gem, cactus, moth]
