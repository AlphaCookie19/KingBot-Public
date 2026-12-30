// PEAK FORK: Settings → Features → "Privacy & connections".
//
// Lists the features our build keeps off by default (usage analytics, automatic updates, reports to the MausBot team,
// downloads from the MausBot project). Changing any of them needs the security code set by whoever built the app
// (scripts/peak-set-code.mjs). With no code in the build the switches are shown but can't be changed.
// Server side: server/routes/peak-privacy.ts. Settings storage: electron/peak-privacy.mjs.
import { useEffect, useState } from "react";
import type { LocaleKey } from "@/locales";
import { upstreamOffersHidden } from "@/lib/brand";
import { t } from "@/lib/i18n";
import { readPeakPrivacy, savePeakPrivacy, type PeakItem, type PeakPrivacyState, type PeakSettings } from "@/lib/peak-privacy";
import { ApiError } from "@/state/api";
import { SETTINGS_INPUT, SettingRow, SettingsFormFoot, SettingsGroup, SettingsRows, Switch } from "../../SettingsPrimitives";

const COPY: Record<PeakItem, { title: LocaleKey; line: LocaleKey }> = {
  analytics: { title: "settings.peak.analytics", line: "settings.peak.analyticsLine" },
  autoUpdate: { title: "settings.peak.autoUpdate", line: "settings.peak.autoUpdateLine" },
  upstreamReports: { title: "settings.peak.upstreamReports", line: "settings.peak.upstreamReportsLine" },
  upstreamDownloads: { title: "settings.peak.upstreamDownloads", line: "settings.peak.upstreamDownloadsLine" },
};

type Note = { tone: "error" | "done"; text: string } | null;

/** The server's refusal, in words for the person. */
function refusalText(error: unknown): string {
  const code = error instanceof ApiError ? error.body?.code : undefined;
  if (code === "wrong_code") return t("settings.peak.wrongCode");
  if (code === "locked") return t("settings.peak.tooMany");
  if (code === "no_code") return t("settings.peak.locked");
  return t("settings.peak.saveError");
}

export function PeakPrivacyGroup() {
  const [state, setState] = useState<PeakPrivacyState | null>(null);
  const [draft, setDraft] = useState<PeakSettings | null>(null);
  const [code, setCode] = useState("");
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState<Note>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let live = true;
    readPeakPrivacy()
      .then((next) => {
        if (!live) return;
        setState(next);
        setDraft(next.saved);
      })
      .catch(() => {
        if (live) setLoadFailed(true);
      });
    return () => {
      live = false;
    };
  }, []);

  if (loadFailed) {
    return (
      <SettingsGroup label={t("settings.peak.title")} block="peak-privacy" description={t("settings.peak.loadError")}>
        {null}
      </SettingsGroup>
    );
  }
  if (!state || !draft) return null;

  const locked = !state.codeConfigured;
  // Our builds have no code, so there's nothing to change here: the page stays hidden and the four features stay off.
  // A build made after scripts/peak-set-code.mjs shows it again.
  if (locked && upstreamOffersHidden()) return null;
  const changed = state.items.some((item) => draft[item] !== state.saved[item]);
  const needsRestart = state.items.some((item) => draft[item] !== state.saved[item] && state.restartItems.includes(item));

  const save = async () => {
    if (saving || !changed || !code) return;
    setSaving(true);
    setNote(null);
    try {
      const next = await savePeakPrivacy(code, draft);
      setState(next);
      setDraft(next.saved);
      setCode("");
      setNote({ tone: "done", text: needsRestart ? t("settings.peak.savedRestart") : t("settings.peak.saved") });
    } catch (error) {
      setNote({ tone: "error", text: refusalText(error) });
    } finally {
      setSaving(false);
    }
  };

  const tagFor = (item: PeakItem) => {
    if (state.forced[item]) return t("settings.peak.forced");
    if (state.restartItems.includes(item)) return t("settings.peak.restart");
    return undefined;
  };

  return (
    <SettingsGroup label={t("settings.peak.title")} block="peak-privacy" description={t(locked ? "settings.peak.lockedLine" : "settings.peak.line")}>
      <SettingsRows>
        {state.items.map((item) => (
          <SettingRow key={item} title={t(COPY[item].title)} subtitle={t(COPY[item].line)} tag={tagFor(item)}>
            <Switch
              data-peak-switch={item}
              checked={draft[item]}
              aria-label={t(COPY[item].title)}
              disabled={locked || saving}
              onClick={() => {
                setNote(null);
                setDraft({ ...draft, [item]: !draft[item] });
              }}
            />
          </SettingRow>
        ))}
        {!locked && (
          <SettingsFormFoot
            status={note
              ? <span role={note.tone === "error" ? "alert" : "status"} className={note.tone === "error" ? "text-danger" : undefined}>{note.text}</span>
              : changed ? t("settings.peak.unsaved") : null}
          >
            <input
              type="password"
              autoComplete="off"
              aria-label={t("settings.peak.code")}
              placeholder={t("settings.peak.code")}
              value={code}
              disabled={saving}
              onChange={(event) => setCode(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") void save();
              }}
              className={`${SETTINGS_INPUT} w-40`}
            />
            <button type="button" className="ui-button" disabled={!changed || !code || saving} onClick={() => void save()}>
              {t("settings.peak.save")}
            </button>
          </SettingsFormFoot>
        )}
      </SettingsRows>
    </SettingsGroup>
  );
}
