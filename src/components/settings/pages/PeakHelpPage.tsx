// PEAK FORK: Settings → "KingBot help". Draws the help text kept in src/lib/peak-help-content.ts (edit the words
// there, not here) and the credits. Registered in settings-index.ts (id "peakhelp") and SettingsPageBody.tsx.
import { desktopAppVersion } from "@/lib/app-links";
import { PEAK_HELP, PEAK_HELP_CREDITS } from "@/lib/peak-help-content";
import { PEAK_VERSION_HISTORY, peakVersionText } from "@/lib/peak-version";
import { SettingsGroup } from "../../SettingsPrimitives";

export function PeakHelpPage() {
  return (
    <>
      {PEAK_HELP.map((section) => (
        <SettingsGroup key={section.id} block={`peak-help-${section.id}`} label={section.title} description={section.intro}>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-ink-secondary">
            {section.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </SettingsGroup>
      ))}
      <SettingsGroup block="peak-help-version" label="Version" description={`KingBot ${peakVersionText(desktopAppVersion())}`}>
        <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-ink-secondary">
          {PEAK_VERSION_HISTORY.map((release) => (
            <li key={release.version}><strong className="text-ink">{release.version}</strong> · {release.date} · {release.notes}</li>
          ))}
        </ul>
      </SettingsGroup>
      <SettingsGroup block="peak-help-credits" label="Credits">
        <div data-peak-credits="" className="flex flex-col gap-1 text-sm leading-relaxed text-ink-secondary">
          <p>
            Made by <strong className="text-ink">{PEAK_HELP_CREDITS.madeBy}</strong> for {PEAK_HELP_CREDITS.team}.
          </p>
          <p>{PEAK_HELP_CREDITS.builtWith}.</p>
          <p className="text-ink-tertiary">{PEAK_HELP_CREDITS.basedOn}.</p>
        </div>
      </SettingsGroup>
    </>
  );
}
