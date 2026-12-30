// PEAK FORK: a small Claude usage badge in the chat header, like a game's FPS counter: "5h 92% · Wk 85%" left.
//
// The numbers are the same as in the model menu and Settings → Spending (GET /api/plan-usage, which asks Anthropic). They
// cover the whole Claude account, not just KingBot. The badge refreshes every 5 minutes and when the window comes back
// into focus. Turn it on or off in Settings → Appearance → "Show Claude usage". Clicking it opens Settings → Spending.
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { upstreamOffersHidden } from "@/lib/brand";
import { cn } from "@/lib/cn";
import { api } from "@/state/store";
import { useStoreDispatch } from "@/state/store-select";

const KEY = "peak-usage-badge"; // localStorage: "0" hides the badge
const REFRESH_MS = 5 * 60_000;
const listeners = new Set<() => void>();

function storage(): Storage | undefined {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
}

export function readUsageBadge(): boolean {
  try {
    return storage()?.getItem(KEY) !== "0";
  } catch {
    return true;
  }
}

export function setUsageBadge(on: boolean): void {
  try {
    storage()?.setItem(KEY, on ? "1" : "0");
  } catch {
    // no storage: the choice lasts until the window closes
  }
  for (const listener of listeners) listener();
}

export function useUsageBadge(): boolean {
  return useSyncExternalStore((listener) => { listeners.add(listener); return () => listeners.delete(listener); }, readUsageBadge, () => true);
}

interface UsageWindow { available: boolean; remainingPercent: number | null; resetsAt?: string | null }
interface UsageProvider { name: string; driver: string; ok: boolean; fiveHour: UsageWindow; weekly: UsageWindow }
interface Limit { left: number; resetsAt: string | null }

/** The Claude figures to show, as whole percentages left, or null when there are none. */
export function claudeLeft(providers: readonly UsageProvider[] | undefined): { fiveHour: Limit | null; weekly: Limit | null } | null {
  const claude = providers?.find((provider) => provider.ok && provider.driver === "claude") ?? providers?.find((provider) => provider.ok);
  if (!claude) return null;
  const limit = (window: UsageWindow): Limit | null => window.available && window.remainingPercent !== null
    ? { left: Math.round(Math.max(0, Math.min(100, window.remainingPercent))), resetsAt: window.resetsAt ?? null } : null;
  const shown = { fiveHour: limit(claude.fiveHour), weekly: limit(claude.weekly) };
  return shown.fiveHour === null && shown.weekly === null ? null : shown;
}

/** Green while there's plenty, gold below 40% left, red below 15%. `bar` is the bar's fill, otherwise the text colour. */
export function usageTone(left: number | null, bar = false): string {
  if (left === null) return bar ? "bg-ink-tertiary" : "text-ink-secondary";
  if (left < 15) return bar ? "bg-danger" : "text-danger";
  if (left < 40) return bar ? "bg-accent" : "text-accent-text";
  return bar ? "bg-[#7fb38a]" : "text-ink";
}

/** "in 3h 10m", "Fri 6:59 AM" (more than a day away), or "" when unknown. */
export function resetText(resetsAt: string | null, now = Date.now()): string {
  const at = resetsAt ? Date.parse(resetsAt) : NaN;
  if (!Number.isFinite(at) || at <= now) return "";
  const minutes = Math.floor((at - now) / 60_000);
  if (minutes >= 1440) return new Date(at).toLocaleString(undefined, { weekday: "short", hour: "numeric", minute: "2-digit" });
  const hours = Math.floor(minutes / 60), mins = minutes % 60;
  return hours > 0 ? `in ${hours}h ${mins}m` : `in ${mins}m`;
}

function Gauge() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" className="shrink-0 text-accent-text" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M12 14l4-4" /><path d="M3.3 19a10 10 0 1 1 17.4 0" />
    </svg>
  );
}

/** One limit: a small bar, "92% left" and its name. The name and "left" fold away on narrow windows. */
function Part({ limit, long, short }: { limit: Limit; long: string; short: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="hidden text-ink-tertiary max-[1100px]:inline">{short}</span>
      <span className="h-1.5 w-10 overflow-hidden rounded-full bg-ink/10 max-[1100px]:w-8"><span className={cn("block h-full rounded-full", usageTone(limit.left, true))} style={{ width: `${limit.left}%` }} /></span>
      <span className={cn("font-semibold tabular-nums", usageTone(limit.left))}>{limit.left}%<span className="max-[1100px]:hidden"> left</span></span>
      <span className="text-ink-tertiary max-[1100px]:hidden">{long}</span>
    </span>
  );
}

export function PeakUsageBadge() {
  const on = useUsageBadge();
  const dispatch = useStoreDispatch();
  const [left, setLeft] = useState<ReturnType<typeof claudeLeft>>(null);
  const [hover, setHover] = useState(false);
  const load = useCallback(async () => {
    try {
      const report = await api<{ providers: UsageProvider[] }>("/api/plan-usage");
      setLeft(claudeLeft(report.providers));
    } catch {
      // keep the last figures; the full panel shows errors
    }
  }, []);
  useEffect(() => {
    if (!on || !upstreamOffersHidden()) return;
    void load();
    const timer = window.setInterval(() => void load(), REFRESH_MS);
    const onFocus = () => void load();
    window.addEventListener("focus", onFocus);
    return () => { window.clearInterval(timer); window.removeEventListener("focus", onFocus); };
  }, [on, load]);
  if (!on || !upstreamOffersHidden() || !left) return null;
  const line = (name: string, limit: Limit | null) => limit && (
    <div className="flex justify-between gap-4"><span>{name}</span>
      <span><b className={usageTone(limit.left)}>{limit.left}% left</b>{resetText(limit.resetsAt) && <span className="text-ink-tertiary"> · resets {resetText(limit.resetsAt)}</span>}</span></div>
  );
  return (
    <span className="relative flex" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <button type="button" data-peak-usage="" aria-label="Claude usage left. Open details."
        onClick={() => dispatch({ type: "toggleAppSettings", open: true, section: "usage" })}
        onFocus={() => setHover(true)} onBlur={() => setHover(false)}
        className="ui-button min-h-7 gap-2 rounded-full px-3 py-0.5 text-[12px] font-medium">
        <Gauge />
        {left.fiveHour && <Part limit={left.fiveHour} long="5h" short="5h" />}
        {left.fiveHour && left.weekly && <span aria-hidden="true" className="h-4 w-px bg-hairline" />}
        {left.weekly && <Part limit={left.weekly} long="this week" short="Week" />}
      </button>
      {hover && (
        <div role="tooltip" data-peak-usage-card="" className="absolute right-0 top-full z-50 mt-2 w-72 rounded-xl border border-hairline/50 bg-panel p-3 text-[12px] leading-5 text-ink-secondary shadow-2xl">
          <div className="mb-1 font-semibold text-ink">Claude usage left</div>
          {line("5-hour", left.fiveHour)}
          {line("Weekly", left.weekly)}
          <div className="mt-1 text-ink-tertiary">Your whole Claude account, not just KingBot. Click for details.</div>
        </div>
      )}
    </span>
  );
}
