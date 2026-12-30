// KINGBOT: KingBot's own version number (this file keeps its old PeakBot name so upstream merges stay easy), shown in Settings (This app, the Updates row) and in About.
//
// Raise it every time a new KingBot installer goes out, and add a line to PEAK_VERSION_HISTORY so the help page can say
// what changed. The upstream OpenMausBot version (package.json, e.g. 0.1.186) stays as it is: the app uses it to check
// that its parts match, and it says which upstream release this build is based on.

export const PEAK_VERSION = "0.2.1";

/** Newest first. One short line per release, in plain words. */
export const PEAK_VERSION_HISTORY: readonly { version: string; date: string; notes: string }[] = [
  { version: "0.2.1", date: "2026-12-02", notes: "New app icon and sidebar logo: a steel knight-bot with a gold crown, on a Frostkeep navy tile." },
  { version: "0.2.0", date: "2026-12-02", notes: "Gold crown app icon and one-line KingBot logo, the Frostkeep theme, and 100+ new bot heads (heroes, mythical creatures, supers, anime-style, dinos)." },
  { version: "0.1.0", date: "2026-12-02", notes: "First KingBot build: a personal copy of KingBot that installs beside it, with its own name, data folder and ports." },
];

/** "1.0.0", or with the upstream base: "1.0.0 (based on OpenMausBot 0.1.186)". */
export function peakVersionText(upstream?: string): string {
  return upstream ? `${PEAK_VERSION} (based on OpenMausBot ${upstream})` : PEAK_VERSION;
}
