// PEAK FORK: the usage badge's figures (src/components/PeakUsageBadge.tsx).
import { describe, expect, it } from "vitest";
import { claudeLeft, resetText, usageTone } from "./PeakUsageBadge";

const window = (remainingPercent: number | null, available = true) => ({ available, remainingPercent });

describe("the Claude usage badge", () => {
  it("shows Claude's 5-hour and weekly percentages left, rounded", () => {
    expect(claudeLeft([{ name: "Claude", driver: "claude", ok: true, fiveHour: window(91.6), weekly: window(85.2) }])).toEqual({ fiveHour: { left: 92, resetsAt: null }, weekly: { left: 85, resetsAt: null } });
  });

  it("prefers Claude over another provider, and shows nothing when there are no figures", () => {
    const codex = { name: "Codex", driver: "codex", ok: true, fiveHour: window(10), weekly: window(10) };
    const claude = { name: "Claude", driver: "claude", ok: true, fiveHour: window(70), weekly: window(null, false) };
    expect(claudeLeft([codex, claude])).toEqual({ fiveHour: { left: 70, resetsAt: null }, weekly: null });
    expect(claudeLeft([{ ...claude, fiveHour: window(null, false) }])).toBeNull();
    expect(claudeLeft([])).toBeNull();
  });

  it("turns gold below 40% left and red below 15%", () => {
    expect(usageTone(80)).toBe("text-ink");
    expect(usageTone(80, true)).toBe("bg-[#7fb38a]");
    expect(usageTone(39)).toBe("text-accent-text");
    expect(usageTone(14)).toBe("text-danger");
  });

  it("says when a limit resets", () => {
    const now = Date.parse("2026-11-29T12:00:00Z");
    expect(resetText("2026-11-29T15:10:00Z", now)).toBe("in 3h 10m");
    expect(resetText("2026-11-29T12:45:00Z", now)).toBe("in 45m");
    expect(resetText(null, now)).toBe("");
  });
});
