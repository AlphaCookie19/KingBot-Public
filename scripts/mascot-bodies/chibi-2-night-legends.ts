/** KINGBOT preview: two more chibi groups. Night & Undead, and Legends & Beasts. All original. */
import { box, circle, ellipse, grow, intersect, mirror, polygon, polyStroke, smooth, stroke, subtract, union } from "./draw.ts"
import { type Def } from "./carved.ts"
const OUTLINE = "#2a1d1a", CREAM = "#fff7ec", GOLD = "#f2c94c", BONE = "#f1e6c8", BLUSH = "#ff6f8f66", SHADE = "#00000030", SHINE = "#ffffff66", WHITE = "#ffffff"
const sticker = (f: ReturnType<typeof circle>): Def["parts"] => [[grow(f, 13), CREAM], [grow(f, 7), OUTLINE]]
const head = (t = 56, b = 208) => box(30, t, 210, b, 56)
const finish = (cy = 168, t = 56, b = 208): Def["parts"] => [
  [intersect(head(t, b), box(0, b - 22, 240, 240)), SHADE], [mirror(ellipse(66, cy, 14, 9)), BLUSH], [mirror(polyStroke([[56, t + 26, 4], [74, t + 14, 3]])), SHINE]]
const eyes = (cy = 140, dx = 34, x: Partial<Def["eyes"]> = {}): Def["eyes"] => ({ cx: 120, cy, dx, w: 26, h: 34, round: 38, ink: OUTLINE, mouth: true, ...x })
const D = (id: string, name: string, face: Def["face"], e: Def["eyes"], parts: Def["parts"]): Def => ({ id, name, paint: "bot", bone: null, face, eyes: e, parts })

// ── Night & Undead
const gBody = smooth(10, box(34, 40, 206, 176, 60), circle(62, 190, 26), circle(120, 200, 28), circle(178, 190, 26), mirror(ellipse(24, 130, 14, 20)))
const ghost = D("ghostie", "Ghost", gBody, eyes(120, 34, { mouth: false }), [...sticker(gBody), [gBody, "body"], [gBody, "#ffffff59"], [intersect(gBody, box(0, 178, 240, 240)), SHADE],
  [mirror(ellipse(66, 148, 14, 9)), BLUSH], [mirror(polyStroke([[56, 70, 4], [74, 58, 3]])), WHITE], [ellipse(120, 156, 11, 14), OUTLINE]])
const vCape = polygon([[10, 130], [34, 226], [206, 226], [230, 130], [210, 150], [30, 150]])
const vHair = intersect(head(), smooth(6, box(0, 0, 240, 84), polygon([[0, 60], [120, 130], [240, 60]])))
const vEars = mirror(polygon([[34, 110], [8, 82], [38, 78]]))
const vSil = smooth(4, head(), vCape, vEars)
const vampire = D("vampling", "Vampire", vSil, eyes(138, 32, { ink: "#7a0c1a", mouth: false }), [...sticker(vSil), [vCape, "#5a1230"], [vEars, "body"], [head(), "body"],
  [vHair, "#241a30"], [polygon([[86, 140], [154, 140], [154, 76], [120, 120], [86, 76]]), "body"], ...finish(), [polyStroke([[100, 184, 2.5], [120, 190, 2.5], [140, 184, 2.5]]), OUTLINE],
  [mirror(polygon([[104, 186], [110, 202], [116, 188]])), WHITE], [polygon([[94, 208], [146, 208], [120, 230]]), "#d6455d"]])
const mummy = D("wrapped", "Wrapped Mummy", head(), eyes(138, 32, { mouth: false }), [...sticker(head()), [head(), "body"], ...finish(),
  [intersect(head(), union(polyStroke([[20, 82, 7], [220, 70, 7]]), polyStroke([[20, 104, 7], [220, 96, 7]]), polyStroke([[20, 178, 7], [220, 190, 7]]), polyStroke([[20, 200, 6], [220, 206, 6]]), polyStroke([[60, 60, 6], [190, 150, 6]]))), "#efe3c4"],
  [intersect(head(), box(40, 116, 200, 164, 22)), "#2a1d1a"], [mirror(circle(60, 170, 0.1)), OUTLINE], [polyStroke([[104, 186, 2], [120, 192, 2], [136, 186, 2]]), OUTLINE]])
const wEars = mirror(polygon([[50, 76], [40, 18], [96, 58]])), wFur = mirror(polygon([[30, 150], [8, 168], [30, 176], [12, 196], [36, 196]]))
const wSil = smooth(4, head(), wEars, wFur)
const werewolf = D("werewolf", "Werewolf", wSil, eyes(130, 36, { mouth: false, ink: "#ffd23d" }), [...sticker(wSil), [wEars, "body"], [mirror(polygon([[58, 66], [50, 38], [82, 58]])), "#2a1d1a88"], [wFur, "body"], [head(), "body"],
  [ellipse(120, 176, 48, 30), "#ffffff40"], [polygon([[108, 160], [132, 160], [120, 172]]), OUTLINE], [polyStroke([[100, 188, 2.5], [120, 196, 2.5], [140, 188, 2.5]]), OUTLINE], [mirror(polygon([[104, 192], [110, 204], [116, 192]])), WHITE],
  ...finish(176), [mirror(polyStroke([[60, 100, 3], [84, 108, 3]])), "#00000050"]])
const skull = D("skully", "Skeleton", head(), eyes(136, 34, { ink: "#ffd23d", mouth: false }), [...sticker(head()), [head(), "body"], [head(), "#ffffff38"], ...finish(),
  [mirror(ellipse(86, 136, 26, 30)), "#1c1626"], [polygon([[110, 168], [130, 168], [120, 150]]), "#1c1626"],
  [intersect(head(), box(70, 184, 170, 206, 6)), "#f8f4ea"], [polyStroke([[70, 195, 2], [170, 195, 2]]), "#2a1d1a"], [union(polyStroke([[90, 184, 2], [90, 206, 2]]), polyStroke([[110, 184, 2], [110, 206, 2]]), polyStroke([[130, 184, 2], [130, 206, 2]]), polyStroke([[150, 184, 2], [150, 206, 2]])), OUTLINE]])
const rHood = smooth(14, head(40, 214), polygon([[70, 70], [120, 10], [170, 70]])), rFace = ellipse(120, 148, 56, 52)
const reaper = D("reaper", "Reaper", rHood, eyes(148, 28, { ink: "#7dffe0", mouth: false, w: 20, h: 26 }), [...sticker(rHood), [rHood, "#3a2e5c"], [intersect(rHood, box(0, 190, 240, 240)), SHADE], [grow(rFace, 6), "accent"], [rFace, "#120b1e"],
  [polyStroke([[44, 70, 3], [70, 52, 3]]), SHINE], [mirror(circle(68, 196, 5)), "#00000040"]])

// ── Legends & Beasts
const pgWings = mirror(smooth(8, polygon([[30, 100], [0, 60], [-4, 110], [0, 170], [34, 160]])))
const pgSil = smooth(5, head(), mirror(polygon([[54, 72], [44, 30], [84, 60]])), pgWings)
const pegasus = D("pegasus", "Pegasus", pgSil, eyes(144, 34), [...sticker(pgSil), [pgWings, "#f6f1e8"], [mirror(polyStroke([[10, 92, 2], [20, 150, 2]])), "#d8d0c0"], [mirror(polygon([[54, 72], [44, 30], [84, 60]])), "body"],
  [head(), "body"], [smooth(6, ellipse(80, 66, 30, 15), ellipse(124, 74, 34, 13), ellipse(164, 66, 28, 15)), "#58a8e8"], ...finish(172), [ellipse(120, 180, 5, 3), OUTLINE]])
const mHair = smooth(10, ellipse(28, 140, 20, 60), ellipse(212, 140, 20, 60), ellipse(34, 190, 16, 30), ellipse(206, 190, 16, 30))
const mFins = mirror(polygon([[38, 110], [14, 96], [18, 136]])), mSil = smooth(5, head(), mHair, mFins)
const mermaid = D("mermaid", "Mermaid", mSil, eyes(144, 34), [...sticker(mSil), [mHair, "#33c6b0"], [head(), "body"], [smooth(8, ellipse(80, 68, 30, 14), ellipse(120, 70, 30, 12), ellipse(160, 68, 30, 14)), "#33c6b0"],
  ...finish(170), [circle(120, 62, 12), "#ffd2e8"], [circle(120, 62, 12), "#ffffff40"], [intersect(head(), union(circle(60, 200, 18), circle(96, 208, 18), circle(144, 208, 18), circle(180, 200, 18))), "#ffffff22"]])
const cSide = mirror(union(circle(40, 90, 28), ellipse(22, 110, 12, 22))), cSil = smooth(5, head(70, 214), cSide)
const cerberus = D("cerby", "Cerberus", cSil, eyes(150, 34), [...sticker(cSil), [cSide, "body"], [cSide, "#00000022"], [mirror(ellipse(40, 90, 6, 8)), OUTLINE], [mirror(ellipse(26, 118, 8, 16)), "#3a2a22"],
  [head(70, 214), "body"], ...finish(176, 70, 214), [mirror(ellipse(54, 90, 11, 15)), "#3a2a22"], [mirror(ellipse(34, 176, 0.1, 0.1)), OUTLINE], [ellipse(120, 180, 5, 3.5), OUTLINE]])
const bFrill = union(polygon([[60, 76], [74, 22], [96, 66]]), polygon([[100, 66], [120, 10], [140, 66]]), polygon([[144, 66], [166, 22], [180, 76]]))
const bSil = smooth(4, head(), grow(bFrill, 2))
const basilisk = D("basilisk", "Basilisk", bSil, eyes(138, 34, { ink: "#f2d02b", mouth: false }), [...sticker(bSil), [bFrill, "#e0643c"], [head(), "body"], ...finish(),
  [union(circle(60, 110, 6), circle(78, 90, 5), circle(180, 110, 6), circle(162, 90, 5)), "#00000030"], [mirror(ellipse(96, 140, 4, 15)), "#1a2a10"],
  [polyStroke([[104, 188, 2.5], [120, 194, 2.5], [136, 188, 2.5]]), OUTLINE], [polyStroke([[120, 194, 2], [120, 212, 2], [108, 224, 2]]), "#d6455d"], [polyStroke([[120, 212, 2], [132, 224, 2]]), "#d6455d"]])
const iWings = mirror(smooth(4, polygon([[30, 96], [0, 56], [6, 112], [34, 130]]))), iHorns = mirror(polygon([[72, 70], [58, 26], [94, 62]])), iFlame = polygon([[108, 62], [120, 22], [132, 62]])
const iSil = smooth(5, head(), iWings, iHorns, grow(iFlame, 2))
const imp = D("impy", "Imp", iSil, eyes(138, 34, { ink: "#ffd23d", mouth: false }), [...sticker(iSil), [iWings, "#7a2c5c"], [iHorns, "#2a1d1a"], [iFlame, "#ffb830"], [head(), "body"], [intersect(head(), box(0, 0, 240, 96)), "#00000028"], ...finish(),
  [polyStroke([[70, 174, 3], [100, 196, 3], [140, 196, 3], [170, 174, 3]]), OUTLINE], [mirror(polygon([[90, 184], [96, 198], [104, 188]])), WHITE], [mirror(polyStroke([[56, 104, 3], [82, 116, 3]])), "#00000060"]])
const tWings = mirror(smooth(6, polygon([[30, 104], [0, 66], [2, 112], [-2, 174], [34, 164]]))), tCrest = polygon([[94, 62], [104, 14], [118, 40], [132, 8], [146, 62]])
const tSil = smooth(5, head(), tWings, grow(tCrest, 2))
const thunder = D("thunderbird", "Thunderbird", tSil, eyes(142, 34, { mouth: false }), [...sticker(tSil), [tWings, "#2a58c8"], [mirror(polyStroke([[8, 92, 2], [18, 160, 2]])), "#8fc0ff"], [tCrest, "#ffe04a"], [head(), "body"], ...finish(),
  [polygon([[96, 164], [144, 164], [120, 204]]), "#ffb830"], [polyStroke([[100, 174, 2], [140, 174, 2]]), "#c8741f"], [polygon([[66, 70], [84, 70], [74, 92], [88, 92], [64, 122], [72, 98], [60, 98]]), "#ffe04a"]])

export const CHIBI: Def[] = [ghost, vampire, mummy, werewolf, skull, reaper, pegasus, mermaid, cerberus, basilisk, imp, thunder]
