// PEAK FORK: stops the server downloading content from the upstream project and models.dev, unless the
// "Downloads from the MausBot project" switch is on (Settings → Features → Privacy & connections).
//
// Upstream already has an off switch (an environment variable) for each of these downloads. This file turns those
// switches on when our setting is off, and back off when our setting is turned on. The app then uses the copies bundled
// with this release instead.
//
// It is imported first thing by server/config.ts, which every server entry point loads. The modules below read their
// switch when they are about to download (not when they load), so setting it here is early enough, and a change from
// the Settings page takes effect straight away.
//
// See electron/peak-privacy.mjs for how the setting is stored.
import { defaultDataDir } from "./data-dir.ts";
import { peakAllowed } from "../electron/peak-privacy.mjs";

/** Each upstream switch we control, and what it stops. Kept as data so a person can read the list in one place. */
export const PEAK_SWITCHED_OFF: Readonly<Record<string, string>> = Object.freeze({
  // server/announcements/remote-file.ts: announcement cards and release notes from
  // raw.githubusercontent.com/milind-soni/OpenMausBot/main/announcements/*.json (checked at launch, then about hourly).
  OMB_DISABLE_ANNOUNCEMENTS: "upstream announcement cards and release notes",
  // server/model-manifest/manifest.ts: the model list from
  // raw.githubusercontent.com/milind-soni/OpenMausBot/main/server/model-manifest/model-manifest.json (at launch, then on a timer).
  OMB_DISABLE_MODEL_MANIFEST_FETCH: "model list from the upstream repo",
  // server/model-catalog/catalog.ts: the public model catalogue at https://models.dev/api.json.
  OMB_DISABLE_MODEL_CATALOG_FETCH: "model catalogue from models.dev",
});

/** The switches this file set, so turning downloads back on only clears ours, never a value someone set on purpose. */
const setByUs = new Set<string>();

/** Applies the setting: `allowed` false turns every upstream switch on (downloads stop); true clears the ones we set. */
export function applyPeakDownloadSwitches(allowed: boolean): void {
  for (const name of Object.keys(PEAK_SWITCHED_OFF)) {
    if (!allowed) {
      if (process.env[name] === undefined) {
        process.env[name] = "1";
        setByUs.add(name);
      }
    } else if (setByUs.has(name)) {
      delete process.env[name];
      setByUs.delete(name);
    }
  }
}

applyPeakDownloadSwitches(peakAllowed("upstreamDownloads", { dataDir: defaultDataDir() }));
