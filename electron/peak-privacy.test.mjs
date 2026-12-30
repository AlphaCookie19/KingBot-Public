// PEAK FORK: tests for electron/peak-privacy.mjs (the Privacy & connections switches and the security code).
import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  PEAK_ITEMS, adminCodeConfigured, desktopDataDirFor, effectivePeakSettings, hashAdminCode, peakAllowed, peakDefaults,
  peakForcedByEnv, peakSettingsPath, readPeakSettings, verifyAdminCode, writePeakSettings,
} from "./peak-privacy.mjs";

let dir;
beforeEach(() => { dir = mkdtempSync(path.join(tmpdir(), "peak-privacy-")); });
afterEach(() => { rmSync(dir, { recursive: true, force: true }); });

describe("saved settings", () => {
  it("has everything off when nothing was saved", () => {
    expect(readPeakSettings(dir)).toEqual(peakDefaults());
    expect(Object.values(peakDefaults()).every((value) => value === false)).toBe(true);
  });

  it("treats a damaged or odd file as everything off", () => {
    writeFileSync(peakSettingsPath(dir), "{not json");
    expect(readPeakSettings(dir)).toEqual(peakDefaults());
    writeFileSync(peakSettingsPath(dir), JSON.stringify({ analytics: "yes", autoUpdate: 1, upstreamReports: null }));
    expect(readPeakSettings(dir)).toEqual(peakDefaults());
  });

  it("saves only the known items as true/false, readable by this user only", () => {
    writePeakSettings(dir, { analytics: true, upstreamDownloads: true, somethingElse: true });
    expect(readPeakSettings(dir)).toEqual({ analytics: true, autoUpdate: false, upstreamReports: false, upstreamDownloads: true });
    const saved = JSON.parse(readFileSync(peakSettingsPath(dir), "utf8"));
    expect(Object.keys(saved).sort()).toEqual([...PEAK_ITEMS].sort());
    if (process.platform !== "win32") expect(statSync(peakSettingsPath(dir)).mode & 0o777).toBe(0o600);
  });
});

describe("builder overrides", () => {
  it("forces an item on with its environment variable set to 1, and never forces anything off", () => {
    const env = { PEAK_ALLOW_ANALYTICS: "1", PEAK_AUTO_UPDATE: "0" };
    expect(peakForcedByEnv(env)).toEqual({ analytics: true, autoUpdate: false, upstreamReports: false, upstreamDownloads: false });
    expect(effectivePeakSettings({ autoUpdate: true }, env)).toEqual({ analytics: true, autoUpdate: true, upstreamReports: false, upstreamDownloads: false });
    expect(peakForcedByEnv({ PEAK_ALLOW_UPSTREAM: "1" })).toMatchObject({ upstreamReports: true, upstreamDownloads: true });
  });

  it("answers per item from the file and the environment together", () => {
    writePeakSettings(dir, { upstreamReports: true });
    expect(peakAllowed("upstreamReports", { dataDir: dir, env: {} })).toBe(true);
    expect(peakAllowed("analytics", { dataDir: dir, env: {} })).toBe(false);
    expect(peakAllowed("analytics", { dataDir: dir, env: { PEAK_ALLOW_ANALYTICS: "1" } })).toBe(true);
  });

  it("finds the desktop's data folder the same way main.mjs does", () => {
    expect(desktopDataDirFor("/home/someone", {})).toBe(path.join("/home/someone", ".openmausbot"));
    expect(desktopDataDirFor("/home/someone", { OMB_DATA_DIR: "/data/peak" })).toBe("/data/peak");
  });
});

describe("security code", () => {
  it("matches only the right code, and stores no trace of the code itself", () => {
    const stored = hashAdminCode("correct horse 42");
    expect(stored.startsWith("scrypt$")).toBe(true);
    expect(stored.includes("correct horse")).toBe(false);
    expect(adminCodeConfigured(stored)).toBe(true);
    expect(verifyAdminCode("correct horse 42", stored)).toBe(true);
    expect(verifyAdminCode("correct horse 43", stored)).toBe(false);
    expect(verifyAdminCode("", stored)).toBe(false);
    expect(verifyAdminCode(undefined, stored)).toBe(false);
  });

  it("gives a different hash each time (random salt)", () => {
    expect(hashAdminCode("same code")).not.toBe(hashAdminCode("same code"));
  });

  it("is locked when no code was set or the stored value is damaged", () => {
    expect(adminCodeConfigured("")).toBe(false);
    expect(verifyAdminCode("anything", "")).toBe(false);
    expect(adminCodeConfigured("scrypt$notanumber$abc$def")).toBe(false);
    expect(verifyAdminCode("anything", "plain-text-code")).toBe(false);
  });

  it("ships with no code set, so a fresh build is view-only until the builder sets one", () => {
    expect(adminCodeConfigured()).toBe(false);
  });
});
