// PEAK FORK: types for electron/peak-privacy.mjs (the server's TypeScript imports it).
export type PeakItem = "analytics" | "autoUpdate" | "upstreamReports" | "upstreamDownloads";
export type PeakSettings = Record<PeakItem, boolean>;

export declare const PEAK_ITEMS: readonly PeakItem[];
export declare const PEAK_SETTINGS_FILE: string;
export declare const PEAK_ENV_OVERRIDE: Readonly<Record<PeakItem, string>>;
export declare const PEAK_RESTART_ITEMS: readonly PeakItem[];

export function peakDefaults(): PeakSettings;
export function desktopDataDirFor(home: string, env?: Record<string, string | undefined>): string;
export function peakSettingsPath(dataDir: string): string;
export function readPeakSettings(dataDir: string): PeakSettings;
export function writePeakSettings(dataDir: string, settings: Partial<Record<PeakItem, unknown>>): PeakSettings;
export function peakForcedByEnv(env?: Record<string, string | undefined>): PeakSettings;
export function effectivePeakSettings(saved: Partial<Record<PeakItem, unknown>> | null | undefined, env?: Record<string, string | undefined>): PeakSettings;
export function peakAllowed(item: PeakItem, options: { dataDir: string; env?: Record<string, string | undefined> }): boolean;

export function hashAdminCode(code: string, salt?: Buffer): string;
export function adminCodeConfigured(stored?: string): boolean;
export function verifyAdminCode(code: unknown, stored?: string): boolean;
