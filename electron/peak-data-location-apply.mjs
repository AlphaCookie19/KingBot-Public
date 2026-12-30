// KINGBOT: applies the rules in peak-data-location.mjs at start-up. Must be the FIRST import in electron/main.mjs.
// Every KingBot run gets its own data folder (default ~/.kingbot), so it can never touch the original OpenMausBot app's data.
import fs from "node:fs";
import path from "node:path";
import { app } from "electron";
import { peakDataLocation } from "./peak-data-location.mjs";

function applyPeakDataLocation() {
  let dir = null;
  try {
    dir = peakDataLocation({
      env: process.env,
      packaged: app.isPackaged,
      platform: process.platform,
      exePath: app.getPath("exe"),
      home: app.getPath("home"),
    });
    if (!dir) return;
    fs.mkdirSync(path.join(dir, "window"), { recursive: true });
  } catch {
    return; // can't write there: stop rather than fall back to a folder the original app might be using
  }
  process.env.OMB_DATA_DIR = dir;
  // The phone companion's device list (off by default) would otherwise sit in ~/.openmausbot-companion, shared with the original app.
  if (!process.env.OMB_COMPANION_DIR) process.env.OMB_COMPANION_DIR = path.join(dir, "companion");
  app.setPath("userData", path.join(dir, "window"));
}

applyPeakDataLocation();
