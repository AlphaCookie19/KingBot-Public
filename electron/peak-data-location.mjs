// KINGBOT: where KingBot keeps bots, chats and settings. Never the original OpenMausBot app's folders.
//
// Upstream OpenMausBot keep their data in C:\Users\<name>\.openmausbot and
// C:\Users\<name>\AppData\Roaming\openmausbot. KingBot must not touch those, so it always uses its own:
//
//   C:\Users\<name>\.kingbot\            bots, chats and settings (the usual place)
//   C:\Users\<name>\.kingbot\window\     the window's settings, logs and caches
//
// When KingBot is installed on another drive (the installer lets you pick), the data follows it, as in the work version:
//
//   D:\Apps\KingBot\               the app (the installer replaces this folder on every update)
//   D:\Apps\KingBot Data\          bots, chats and settings (never touched by the installer)
//   D:\Apps\KingBot Data\window\   the window's settings, logs and caches
//
// The data sits BESIDE the app folder, not inside it, because installing a new version or uninstalling clears the
// app folder, and we never want that to delete anyone's bots.
//
// Rules, in order (see kingbotDataLocation below; peakDataLocation is the same function under its old name):
// 1. OMB_DATA_DIR already set: that wins, nothing changes.
// 2. Development runs, Mac and Linux: <home>\.kingbot.
// 3. The installed Windows app inside the person's own user folder (the installer's suggestion on C:): <home>\.kingbot.
// 4. The installed Windows app anywhere else: "<folder the app is in>\..\KingBot Data".
//
// The old rule "keep an existing ~/.openmausbot" is gone on purpose: on a PC that also runs the original OpenMausBot app, that
// folder belongs to the original app.
//
// The rules live here (no Electron, so tests can load them); peak-data-location-apply.mjs uses them and must be the first
// import in electron/main.mjs, so OMB_DATA_DIR is set before any other module reads it.
import path from "node:path";

export const PEAK_DATA_FOLDER = "KingBot Data";
export const PEAK_HOME_FOLDER = ".kingbot";

function inside(child, parent) {
  const relative = path.win32.relative(parent.toLowerCase(), child.toLowerCase());
  return relative === "" || (!relative.startsWith("..") && !path.win32.isAbsolute(relative));
}

/** The data folder to use, or null when OMB_DATA_DIR already names one. Pure, so it can be tested. */
export function kingbotDataLocation({ env, packaged, platform, exePath, home }) {
  if (env.OMB_DATA_DIR) return null;
  const flavour = platform === "win32" ? path.win32 : path.posix;
  const usual = flavour.join(home, PEAK_HOME_FOLDER);
  if (!packaged || platform !== "win32") return usual;
  const appFolder = path.win32.dirname(exePath);
  if (inside(appFolder, home)) return usual;
  return path.win32.join(path.win32.dirname(appFolder), PEAK_DATA_FOLDER);
}

export const peakDataLocation = kingbotDataLocation;
