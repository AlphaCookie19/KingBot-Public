// PEAK FORK: the About box on a Mac (KingBot menu → About KingBot) shows KingBot's own version and credits.
//
// Electron's About box shows package.json's version by default, which is the OpenMausBot base (e.g. 0.1.186). The build
// script (scripts/peak-electron-builder.mjs) writes KingBot's version into the packaged package.json as "peakVersion";
// this reads it back. In development there is no peakVersion, so the default About box is left as it is.
import { readFileSync } from "node:fs";
import path from "node:path";

export function peakAboutOptions(packageJson) {
  const version = typeof packageJson?.peakVersion === "string" ? packageJson.peakVersion : null;
  if (!version) return null;
  const base = typeof packageJson.version === "string" ? ` · based on OpenMausBot ${packageJson.version}` : "";
  return {
    applicationName: "KingBot",
    applicationVersion: version,
    version: "",
    credits: `Made by AlphaCookie19${base}. OpenMausBot is licensed under Apache-2.0.`,
    copyright: "AlphaCookie19",
  };
}

export function setPeakAboutPanel(app) {
  try {
    const options = peakAboutOptions(JSON.parse(readFileSync(path.join(app.getAppPath(), "package.json"), "utf8")));
    if (options) app.setAboutPanelOptions(options);
  } catch {
    // No About details to add: the default About box stays.
  }
}
