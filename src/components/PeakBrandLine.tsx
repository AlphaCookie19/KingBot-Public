// KINGBOT: a quiet "KingBot" line under the message box, with a small crowned knight-bot. (File and function names keep
// their old PeakBot-era names so upstream merges stay easy.) To remove it, delete this file and its uses in ChatView.tsx,
// RoomComposer.tsx and Sidebar.tsx.
import { upstreamOffersHidden } from "@/lib/brand";

/**
 * The KingBot mark: a steel knight-bot helmet with glowing eyes and a gold jewelled crown (the same picture as the app
 * icon, without the tile). It keeps its own colours, so it looks the same on every theme.
 */
export function PeakMark({ size = 11 }: { size?: number }) {
  return (
    <svg viewBox="250 40 524 840" width={Math.round(size * 0.63)} height={size} aria-hidden="true" className="shrink-0"><defs><linearGradient id="kbmau" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2b0"/><stop offset=".25" stopColor="#ffd24d"/><stop offset=".6" stopColor="#e29a1c"/><stop offset="1" stopColor="#9a5a08"/></linearGradient>
<linearGradient id="kbmau2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2b92f"/><stop offset="1" stopColor="#a8640a"/></linearGradient>
<linearGradient id="kbmst" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f8fc"/><stop offset=".45" stopColor="#a9bccd"/><stop offset="1" stopColor="#5b6e82"/></linearGradient>
<radialGradient id="kbmrb" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#fff"/><stop offset=".3" stopColor="#ff8aa8"/><stop offset="1" stopColor="#c2123f"/></radialGradient>
<radialGradient id="kbmsp" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#fff"/><stop offset=".3" stopColor="#7ee4ff"/><stop offset="1" stopColor="#0a6fc2"/></radialGradient>
<radialGradient id="kbmpe" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#fff"/><stop offset="1" stopColor="#e8c97a"/></radialGradient></defs><path d="M270 820 L270 520 C270 360 380 290 512 290 C644 290 754 360 754 520 L754 820 Q754 860 714 860 L310 860 Q270 860 270 820 Z" fill="url(#kbmst)" stroke="#3b4a5c" strokeWidth="8"/><rect x="330" y="470" width="364" height="170" rx="85" fill="#07111f"/><rect x="480" y="640" width="64" height="200" rx="10" fill="#5b6e82" opacity=".5"/><rect x="396" y="505" width="60" height="100" rx="30" fill="#7af2ff"/><rect x="568" y="505" width="60" height="100" rx="30" fill="#7af2ff"/><path d="M350 340 C380 320 420 305 470 298" stroke="#fff" strokeOpacity=".7" strokeWidth="12" fill="none" strokeLinecap="round"/><circle cx="270" cy="600" r="22" fill="url(#kbmau2)"/><circle cx="754" cy="600" r="22" fill="url(#kbmau2)"/><g transform="translate(296 40) scale(1.7)"><path d="M36 206 L26 104 L74 146 L120 62 L166 146 L214 104 L204 206 Z" fill="#7a4608" stroke="#7a4608" strokeWidth="9" strokeLinejoin="round"/><path d="M36 206 L26 104 L74 146 L120 62 L166 146 L214 104 L204 206 Z" fill="url(#kbmau)"/>
<path d="M33 170 L207 170 L204 206 L36 206 Z" fill="url(#kbmau2)"/><path d="M33 170 L207 170" stroke="#fff3b8" strokeWidth="3"/>
<path d="M40 112 L52 164" stroke="#fff" strokeOpacity=".7" strokeWidth="6" strokeLinecap="round"/>
<circle cx="26" cy="96" r="14" fill="url(#kbmpe)" stroke="#7a4608" strokeWidth="4"/><circle cx="120" cy="54" r="15" fill="url(#kbmpe)" stroke="#7a4608" strokeWidth="4"/><circle cx="214" cy="96" r="14" fill="url(#kbmpe)" stroke="#7a4608" strokeWidth="4"/>
<circle cx="120" cy="132" r="13" fill="url(#kbmsp)" stroke="#7a4608" strokeWidth="3"/><circle cx="74" cy="190" r="9" fill="url(#kbmrb)"/><circle cx="166" cy="190" r="9" fill="url(#kbmrb)"/></g></svg>
  );
}

export function PeakBrandLine() {
  if (!upstreamOffersHidden()) return null;
  return (
    <div data-peak-brand="" className="flex items-center justify-center gap-1.5 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-tertiary/70 select-none">
      <PeakMark size={14} />
      <span>KingBot</span>
    </div>
  );
}

/** KINGBOT: the knight-bot mark and a one-line wordmark at the top of the sidebar. */
export function PeakSidebarLogo({ corner = false }: { corner?: boolean }) {
  if (!upstreamOffersHidden()) return null;
  // `corner`: the Windows/Linux desktop window, whose top row is a short strip with its buttons on the right.
  return (
    <div data-peak-logo="" aria-label="KingBot" role="img" className={corner
      ? "pointer-events-none absolute left-4 top-1 flex items-center gap-2 text-ink select-none"
      : "mr-auto flex items-center gap-2 self-center pl-4 text-ink select-none"}>
      <PeakMark size={24} />
      <span aria-hidden="true" className="whitespace-nowrap text-[13px] font-extrabold leading-none tracking-[0.01em]">KingBot</span>
    </div>
  );
}
