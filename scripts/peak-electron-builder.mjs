#!/usr/bin/env node
// KINGBOT: runs electron-builder with KingBot's own version in the file names, e.g. KingBot-0.1.0-setup.exe.
//
// The version comes from PEAK_VERSION in src/lib/peak-version.ts (the one shown in the app), so there is only one
// place to change it. The app's internal version in package.json (the OpenMausBot base, e.g. 0.1.186) is left alone:
// the app uses it to check its own parts match. Any arguments are passed on to electron-builder, e.g. --win or --mac.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(join(root, "src", "lib", "peak-version.ts"), "utf8");
const match = /export const PEAK_VERSION = "(\d+\.\d+\.\d+)";/.exec(source);
if (!match) {
  console.error("peak-electron-builder: couldn't find PEAK_VERSION in src/lib/peak-version.ts");
  process.exit(1);
}
const version = match[1];
const overrides = [
  `-c.artifactName=KingBot-${version}-\${arch}.\${ext}`,
  `-c.nsis.artifactName=KingBot-${version}-setup.\${ext}`,
  // The Mac disk image, e.g. KingBot-0.1.0-arm64.dmg (Apple silicon) and KingBot-0.1.0-x64.dmg (Intel).
  `-c.dmg.artifactName=KingBot-${version}-\${arch}.\${ext}`,
  // Read by the Mac About box (electron/peak-about.mjs), so it shows this version rather than the OpenMausBot one.
  `-c.extraMetadata.peakVersion=${version}`,
  // The app's file details on Windows (Properties → Details) name AlphaCookie19; LICENSE and NOTICE still credit OpenMausBot.
  "-c.extraMetadata.author.name=AlphaCookie19",
];
// Mac without an Apple Developer ID: sign "ad hoc" (no certificate) so Apple-silicon Macs will open the app at all.
// People then allow it once in System Settings → Privacy & Security → Open Anyway. Hardened runtime needs a real
// certificate, so it is off for these builds. With CSC_LINK or CSC_NAME set (a real certificate), nothing changes.
const mac = process.argv.includes("--mac");
if (mac && !process.env.CSC_LINK && !process.env.CSC_NAME) {
  overrides.push("-c.mac.identity=-", "-c.mac.hardenedRuntime=false", "-c.dmg.sign=false");
}
console.log(`peak-electron-builder: KingBot ${version}${mac ? " (Mac)" : ""}`);
// build/installer.nsh reads PEAK_VERSION for the version shown in Windows' Installed apps list.
// Runs electron-builder's own script with this Node, without a shell, so arguments with spaces stay whole on Windows.
const cli = join(root, "node_modules", "electron-builder", "cli.js");
const result = spawnSync(process.execPath, [cli, ...process.argv.slice(2), ...overrides], { cwd: root, stdio: "inherit", env: { ...process.env, PEAK_VERSION: version } });
process.exit(result.status ?? 1);
