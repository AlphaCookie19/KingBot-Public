/** The desktop app serves its own page on the first of these that is free; each has its own page storage.
 * KINGBOT: 8899 / 18899 / 28899 instead of upstream's 8799 / 18799 / 28799, which the original OpenMausBot app uses. If KingBot took one
 * of those first, the original app would fall back to another port and lose its saved window state. */
export const DESKTOP_PORTS = Object.freeze([8899, 18899, 28899]);
