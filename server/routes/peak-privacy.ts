// PEAK FORK: the API behind Settings → Features → "Privacy & connections".
//
//   GET  /api/peak/privacy   what is saved, what is in force, and whether this build has a security code
//   POST /api/peak/privacy   { code, settings: { analytics?, autoUpdate?, upstreamReports?, upstreamDownloads? } }
//                            saves the choices when the code is right
//
// Only the owner (or an admin) of this app can use it. The code itself is never stored or logged: it is checked against
// the hash in electron/peak-admin-code.mjs. After 5 wrong codes, further tries are refused for 10 minutes.
// See electron/peak-privacy.mjs for the settings themselves.
import { DATA_DIR } from "../config.ts";
import { applyPeakDownloadSwitches } from "../peak-privacy-defaults.ts";
import { ownerOrAdmin } from "../request-auth.ts";
import {
  PEAK_ITEMS, PEAK_RESTART_ITEMS, adminCodeConfigured, effectivePeakSettings, peakForcedByEnv, readPeakSettings, verifyAdminCode,
  writePeakSettings,
} from "../../electron/peak-privacy.mjs";
import { PASS, type RouteContext } from "./table.ts";

export const PEAK_PRIVACY_PATH = "/api/peak/privacy";

const MAX_WRONG_CODES = 5;
const LOCKOUT_MS = 10 * 60_000;
let wrongCodes = 0;
let lockedUntil = 0;

/** What the Settings page shows. Never includes the code or its hash. */
export function peakPrivacyState(dataDir: string, env: NodeJS.ProcessEnv = process.env) {
  const saved = readPeakSettings(dataDir);
  return {
    items: PEAK_ITEMS,
    saved,
    effective: effectivePeakSettings(saved, env),
    forced: peakForcedByEnv(env),
    restartItems: PEAK_RESTART_ITEMS,
    codeConfigured: adminCodeConfigured(),
  };
}

/** For tests: forget wrong attempts. */
export function resetPeakCodeAttempts(): void {
  wrongCodes = 0;
  lockedUntil = 0;
}

// A function declaration, not a const: table.ts lists it, and a declaration is ready even when this module is the one
// imported first.
export async function peakPrivacyRoutes({ req, res, path, method, auth, json, readBody }: RouteContext): Promise<typeof PASS | void> {
  if (path !== PEAK_PRIVACY_PATH) return PASS;
  if (!ownerOrAdmin(auth)) return json(res, 403, { error: "Only the owner of this app can see or change these settings." });
  res.setHeader("cache-control", "no-store");
  if (method === "GET") return json(res, 200, peakPrivacyState(DATA_DIR));
  if (method !== "POST") return json(res, 405, { error: "Use GET or POST." });

  if (!adminCodeConfigured()) return json(res, 423, { error: "This build has no security code, so these settings can't be changed.", code: "no_code" });
  if (Date.now() < lockedUntil) return json(res, 429, { error: "Too many wrong codes. Try again in a few minutes.", code: "locked" });

  let body: { code?: unknown; settings?: Record<string, unknown> } | null = null;
  try {
    body = await readBody(req, 10_000);
  } catch {
    return json(res, 400, { error: "That request could not be read." });
  }
  if (!verifyAdminCode(typeof body?.code === "string" ? body.code : "")) {
    wrongCodes += 1;
    if (wrongCodes >= MAX_WRONG_CODES) {
      wrongCodes = 0;
      lockedUntil = Date.now() + LOCKOUT_MS;
    }
    // 422, not 403: the page treats 401/403 as "your sign-in changed", which a mistyped code is not.
    return json(res, 422, { error: "That security code is not right.", code: "wrong_code" });
  }
  wrongCodes = 0;

  const next = readPeakSettings(DATA_DIR);
  for (const item of PEAK_ITEMS) {
    const value = body?.settings?.[item];
    if (typeof value === "boolean") next[item] = value;
  }
  writePeakSettings(DATA_DIR, next);
  // Downloads follow the setting straight away; the other items are read when they are used or at the next start.
  applyPeakDownloadSwitches(effectivePeakSettings(next).upstreamDownloads);
  return json(res, 200, peakPrivacyState(DATA_DIR));
}
