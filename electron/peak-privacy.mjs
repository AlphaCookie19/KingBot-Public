// PEAK FORK: the "Privacy & connections" switches, in one place.
//
// Plain JavaScript so both halves of the app can use it: the desktop shell (electron/*.mjs) and the server
// (server/*.ts imports it, like other electron/*.mjs helpers).
//
// How it works, in short:
// - Each item below is OFF unless someone turned it on.
// - The choices are saved in <data folder>/peak-privacy.json (the data folder is ~/.openmausbot unless OMB_DATA_DIR says
//   otherwise). A missing or damaged file means "everything off".
// - Turning items on or off from the Settings page needs the security code (see electron/peak-admin-code.mjs).
// - For troubleshooting, whoever builds the app can force an item ON by starting the app with its environment variable set to "1"
//   (PEAK_ENV_OVERRIDE below). That never turns anything off and is never saved to the file.
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";
import { PEAK_ADMIN_CODE_HASH } from "./peak-admin-code.mjs";

/** Every switch on the page, in the order the page lists them. */
export const PEAK_ITEMS = Object.freeze([
  // Usage analytics to the upstream project's PostHog account: the app window (src/lib/analytics.ts) and the desktop
  // shell's launch stages (electron/launch-analytics.mjs).
  "analytics",
  // Automatic app updates (electron/updater.mjs). Also needs an update feed set in electron-builder.yml.
  "autoUpdate",
  // "@devs" bug reports sent to the upstream MausBot team (server/devs-report-send.ts).
  "upstreamReports",
  // Announcements, release notes and model lists downloaded from the upstream project and models.dev
  // (server/peak-privacy-defaults.ts).
  "upstreamDownloads",
]);

export const PEAK_SETTINGS_FILE = "peak-privacy.json";

/** Builder override: this environment variable set to "1" forces the item ON. */
export const PEAK_ENV_OVERRIDE = Object.freeze({
  analytics: "PEAK_ALLOW_ANALYTICS",
  autoUpdate: "PEAK_AUTO_UPDATE",
  upstreamReports: "PEAK_ALLOW_UPSTREAM",
  upstreamDownloads: "PEAK_ALLOW_UPSTREAM",
});

/** Items read once when the app starts: changing them takes effect after a restart. */
export const PEAK_RESTART_ITEMS = Object.freeze(["analytics", "autoUpdate"]);

/** Everything off. */
export function peakDefaults() {
  return Object.fromEntries(PEAK_ITEMS.map((item) => [item, false]));
}

/** The data folder the desktop app uses: the same rule as desktopDataDir() in electron/main.mjs. */
export function desktopDataDirFor(home, env = process.env) {
  return env.OMB_DATA_DIR || path.join(home, ".openmausbot");
}

export function peakSettingsPath(dataDir) {
  return path.join(dataDir, PEAK_SETTINGS_FILE);
}

/** The saved choices. Anything missing, unreadable or not exactly `true` counts as off. */
export function readPeakSettings(dataDir) {
  const settings = peakDefaults();
  let saved;
  try {
    saved = JSON.parse(readFileSync(peakSettingsPath(dataDir), "utf8"));
  } catch {
    return settings;
  }
  if (!saved || typeof saved !== "object") return settings;
  for (const item of PEAK_ITEMS) settings[item] = saved[item] === true;
  return settings;
}

/** Saves the choices (only the known items, as true/false). Written to a temporary file first, then renamed, so a crash
 * mid-write never leaves a half-written file. Readable by this user only. */
export function writePeakSettings(dataDir, settings) {
  const clean = Object.fromEntries(PEAK_ITEMS.map((item) => [item, settings?.[item] === true]));
  mkdirSync(dataDir, { recursive: true });
  const file = peakSettingsPath(dataDir);
  const temp = `${file}.${process.pid}.tmp`;
  writeFileSync(temp, `${JSON.stringify(clean, null, 2)}\n`, { mode: 0o600 });
  renameSync(temp, file);
  return clean;
}

/** Which items the builder override forces on right now. */
export function peakForcedByEnv(env = process.env) {
  return Object.fromEntries(PEAK_ITEMS.map((item) => [item, env[PEAK_ENV_OVERRIDE[item]] === "1"]));
}

/** What is actually in force: saved choice OR builder override. */
export function effectivePeakSettings(saved, env = process.env) {
  const forced = peakForcedByEnv(env);
  return Object.fromEntries(PEAK_ITEMS.map((item) => [item, saved?.[item] === true || forced[item]]));
}

/** The one question most callers ask: is this item allowed right now? */
export function peakAllowed(item, { dataDir, env = process.env }) {
  return effectivePeakSettings(readPeakSettings(dataDir), env)[item] === true;
}

// ── The security code ──────────────────────────────────────────────────────────────────────────────────────────────
// Stored as "scrypt$<N>$<salt base64>$<hash base64>". scrypt is deliberately slow, so guessing codes from the hash is
// expensive. The code is compared in constant time.

const SCRYPT = { N: 16384, r: 8, p: 1, keyLength: 32 };

/** Turns a code into the stored form. Used by scripts/peak-set-code.mjs. */
export function hashAdminCode(code, salt = randomBytes(16)) {
  const key = scryptSync(String(code).normalize("NFKC"), salt, SCRYPT.keyLength, { N: SCRYPT.N, r: SCRYPT.r, p: SCRYPT.p });
  return `scrypt$${SCRYPT.N}$${salt.toString("base64")}$${key.toString("base64")}`;
}

/** True when this build has a code (otherwise the page is view-only). */
export function adminCodeConfigured(stored = PEAK_ADMIN_CODE_HASH) {
  return parseStored(stored) !== null;
}

/** True only when `code` matches the stored hash. An empty or malformed stored value never matches. */
export function verifyAdminCode(code, stored = PEAK_ADMIN_CODE_HASH) {
  const parsed = parseStored(stored);
  if (!parsed || typeof code !== "string" || code.length === 0 || code.length > 200) return false;
  const key = scryptSync(code.normalize("NFKC"), parsed.salt, parsed.hash.length, { N: parsed.N, r: SCRYPT.r, p: SCRYPT.p });
  return key.length === parsed.hash.length && timingSafeEqual(key, parsed.hash);
}

function parseStored(stored) {
  const parts = typeof stored === "string" ? stored.split("$") : [];
  if (parts.length !== 4 || parts[0] !== "scrypt") return null;
  const N = Number(parts[1]);
  const salt = Buffer.from(parts[2], "base64");
  const hash = Buffer.from(parts[3], "base64");
  if (!Number.isInteger(N) || N < 1024 || salt.length < 8 || hash.length < 16) return null;
  return { N, salt, hash };
}
