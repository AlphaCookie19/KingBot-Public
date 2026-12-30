// PEAK FORK: the page's side of Settings → Features → "Privacy & connections" (server: server/routes/peak-privacy.ts).
import { setPeakAnalyticsAllowed } from "@/lib/analytics";
import { api } from "@/state/api";

export type PeakItem = "analytics" | "autoUpdate" | "upstreamReports" | "upstreamDownloads";
export type PeakSettings = Record<PeakItem, boolean>;

export interface PeakPrivacyState {
  items: PeakItem[];
  /** what is saved on this computer */
  saved: PeakSettings;
  /** what is in force: saved, or forced on by a builder override */
  effective: PeakSettings;
  /** items a builder override (an environment variable) forces on */
  forced: PeakSettings;
  /** items that take effect after the app restarts */
  restartItems: PeakItem[];
  /** false: this build has no security code, so nothing can be changed */
  codeConfigured: boolean;
}

export const PEAK_PRIVACY_PATH = "/api/peak/privacy";

export function readPeakPrivacy(): Promise<PeakPrivacyState> {
  return api<PeakPrivacyState>(PEAK_PRIVACY_PATH, { timeoutMs: 10_000 });
}

export function savePeakPrivacy(code: string, settings: Partial<PeakSettings>): Promise<PeakPrivacyState> {
  return api<PeakPrivacyState>(PEAK_PRIVACY_PATH, { method: "POST", body: JSON.stringify({ code, settings }), timeoutMs: 20_000 });
}

/** At start: turn analytics on only when the server says "Usage analytics" is allowed. Any failure leaves it off. */
export async function loadPeakAnalyticsChoice(): Promise<void> {
  try {
    const state = await readPeakPrivacy();
    if (state.effective?.analytics === true) setPeakAnalyticsAllowed(true);
  } catch {
    // Off stays off.
  }
}
