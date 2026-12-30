/**
 * PEAK FORK: re-derives every look's bot name colours (`--identity-<colour>` in src/styles.css) from the bot colours in
 * src/lib/mascot.ts (MAUS_COLORS), the same way upstream derives them: each one is the bot colour, darkened or lightened
 * just enough to read at 4.5:1 on that look's chat background (toneForSurface in src/lib/color-contrast.ts).
 * src/lib/bot-identity.test.ts checks the result.
 *
 * Run after changing MAUS_COLORS:
 *     node --experimental-strip-types scripts/peak-retone-identity.ts
 * then `pnpm check:contrast`. It only rewrites `--identity-*` lines that are out of step, and prints each change.
 */
import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

import { toneForSurface } from "../src/lib/color-contrast.ts"

const root = (path: string) => fileURLToPath(new URL(`../${path}`, import.meta.url))
const STYLES = root("src/styles.css")
const MASCOT = root("src/lib/mascot.ts")

// MAUS_COLORS, read from the source text (mascot.ts imports app-only modules, so it can't be imported here).
const mascot = readFileSync(MASCOT, "utf8")
const block = /export const MAUS_COLORS = \{([\s\S]*?)\} satisfies/.exec(mascot)?.[1]
if (!block) throw new Error("MAUS_COLORS not found in src/lib/mascot.ts")
const colors = Object.fromEntries([...block.matchAll(/(\w+): "(#[0-9A-Fa-f]{6})"/g)].map((m) => [m[1], m[2]]))

let css = readFileSync(STYLES, "utf8")
let changes = 0

// Each look is one `[data-skin="id"] { ... }` block that sets --color-app and the --identity-* colours.
css = css.replace(/(\[data-skin="([\w-]+)"\] \{)([^}]*)\}/g, (whole, open: string, id: string, body: string) => {
  const app = /--color-app:\s*(#[0-9A-Fa-f]{6})/.exec(body)?.[1]
  if (!app || !/--identity-/.test(body)) return whole
  const next = body.replace(/--identity-(\w+):\s*(#[0-9A-Fa-f]{6});/g, (line, color: string, current: string) => {
    const base = colors[color]
    if (!base) return line
    const wanted = toneForSurface(base, app)
    if (wanted.toLowerCase() === current.toLowerCase()) return line
    changes += 1
    console.log(`${id.padEnd(10)} --identity-${color.padEnd(7)} ${current} -> ${wanted}`)
    return `--identity-${color}: ${wanted};`
  })
  return `${open}${next}}`
})

writeFileSync(STYLES, css)
console.log(changes ? `${changes} colours updated in src/styles.css` : "already in step: nothing to change")
