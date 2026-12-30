import {
  forwardRef,
  memo,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { MAUS_COLORS, type MausColor, type MausMotion, type MausState } from "@/lib/mascot";
import { avatarMarks, type AvatarKind } from "@/lib/avatar-marks";
import { CARVED_BODIES, type CarvedBody, type CarvedBodyId } from "../../shared/carved-bodies";
import type { CursorAvatarHandle } from "./CursorAvatar";
import { mascotClock, put, usePrefersReducedMotion, type MascotTicket } from "./mascot-clock";
import { ACTIVE_STATES, HOVER_BLINK_MS, blinkOpenness, frameFloorMs, nextFrameAt } from "./mascot-motion";
import { mascotFaceInk, type MascotFaceColor } from "../../shared/bot-avatar";

/** Where the face looks and how it feels. */
export type CarvedPose = {
  /** Gaze, -1..1 each way. */
  gx: number;
  gy: number;
  /** Startle, 0..1: round eyes, open mouth, stretched body. */
  wide: number;
  /** Eyelids, 0 open .. 1 shut. */
  shut: number;
  /** Smile curvature: 1 is the resting smile, below 0 a frown. */
  smile: number;
};

export const REST_POSE: CarvedPose = { gx: 0, gy: 0, wide: 0, shut: 0, smile: 1 };

const PIVOT = 150;

type Rect = { x: number; y: number; width: number; height: number; rx: number; transform: string };
export type CarvedGeometry = {
  body: string;
  eyes: [Rect, Rect];
  smile: { d: string; transform: string; opacity: number };
  open: { cx: number; cy: number; rx: number; ry: number; opacity: number };
};

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Every attribute the face needs for a pose. */
/** `wink` (PEAK FORK): the bot's right eye stays shut. */
export function carvedGeometry(body: CarvedBody, p: CarvedPose, wink = false): CarvedGeometry {
  const e = body.eyes;
  const ax = Math.abs(p.gx);
  const lean = -p.gx * 9;
  const sx = 1 - 0.06 * p.wide;
  const sy = 1 + 0.09 * p.wide;
  const spread = e.dx * (1 - 0.1 * ax) * (1 + 0.14 * p.wide);
  const cx = e.cx + p.gx * e.dx * 1.05;
  const cy = e.cy + p.gy * 16 - p.wide * e.h * 0.42;
  let w = e.w * (1 + 0.05 * ax);
  let h = e.h * (1 - 0.3 * ax);
  w += (e.round - w) * p.wide;
  h += (e.round * 1.08 - h) * p.wide;
  h *= 1 - 0.9 * p.shut;
  const tilt = -p.gx * 18 * (1 - p.wide);
  const eye = (side: -1 | 1): Rect => {
    const k = 1 - 0.1 * Math.max(0, side * -p.gx);
    const ew = w * k;
    const eh = Math.max(wink && side === 1 ? Math.min(h * k, e.h * 0.1) : h * k, 0.5);
    const x = cx + side * spread;
    return {
      x: r2(x - ew / 2), y: r2(cy - eh / 2), width: r2(ew), height: r2(eh), rx: r2(Math.min(ew, eh) / 2),
      transform: `rotate(${r2(tilt)} ${r2(x)} ${r2(cy)})`,
    };
  };
  const mw = e.dx * 0.46;
  const half = mw * (1 - 0.25 * ax);
  const depth = mw * 0.5 * p.smile;
  const my = (e.mouthY ?? e.cy + e.h * 0.5 + e.dx * 0.42) + p.gy * 10;
  return {
    body: `translate(120 ${PIVOT}) rotate(${r2(lean)}) scale(${r2(sx * 1000) / 1000} ${r2(sy * 1000) / 1000}) translate(-120 ${-PIVOT})`,
    eyes: [eye(-1), eye(1)],
    smile: {
      d: `M${r2(cx - half)} ${r2(my - depth * 0.35)} Q${r2(cx)} ${r2(my + depth)} ${r2(cx + half)} ${r2(my - depth * 0.35)}`,
      transform: `rotate(${r2(tilt * 0.6)} ${r2(cx)} ${r2(my)})`,
      opacity: r2(1 - p.wide),
    },
    open: { cx: r2(cx), cy: r2(my + mw * 0.1), rx: r2(mw * 0.5 * p.wide), ry: r2(mw * 0.62 * p.wide), opacity: r2(p.wide) },
  };
}


function moodFor(state: MausState): Partial<CarvedPose> & { glance?: number } {
  switch (state) {
    case "surprised": case "alerting": case "scared": case "excited": case "celebrate": case "spawning": case "waking":
      return { wide: 1 };
    case "sleeping": case "powering-down":
      return { shut: 0.92, smile: 0.4, glance: 0 };
    case "drowsy": case "bored":
      return { shut: 0.55, smile: 0.6, glance: 0.3 };
    case "happy": case "laughing": case "proud": case "playful":
      return { smile: 1.5 };
    // PEAK FORK: the look editor's extra faces (their special eyes are drawn by EyeGlyphs below).
    case "wink":
      return { smile: 1.4, glance: 0.4 };
    case "smitten": case "starstruck":
      return { smile: 1.6, glance: 0 };
    case "cool":
      return { smile: 1.1, glance: 0 };
    case "sad":
      return { smile: -0.8, gy: 0.6, glance: 0.3 };
    case "thinking":
      return { gx: 0.6, gy: -0.6, glance: 0 };
    case "searching": case "radar": case "orbit": case "curious":
      return { glance: 2.2 };
    case "working": case "writing": case "loading":
      return { gy: 0.5, glance: 0.6 };
    default:
      return {};
  }
}

const STARTLE: ReadonlySet<MausMotion> = new Set(["arrive", "switch", "customize", "alert", "launch", "success", "celebrate", "surprise"]);
const GLANCES: ReadonlyArray<[number, number]> = [[0, 0], [0, 0], [-1, 0.25], [1, 0.25], [-0.8, 0.55], [0.8, 0.55], [-0.7, -0.4], [0.7, -0.4], [0, 0.5]];

function mix(hex: string, toward: string, t: number): string {
  const a = Number.parseInt(hex.slice(1), 16);
  const b = Number.parseInt(toward.slice(1), 16);
  const ch = (s: number) => Math.round(((a >> s) & 0xff) + ((((b >> s) & 0xff) - ((a >> s) & 0xff)) * t));
  return `#${[ch(16), ch(8), ch(0)].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/** The flat style wants more punch than a gradient's mid tone: saturation lifted 15%. */
export function vivid(hex: string): string {
  const n = Number.parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return hex;
  const s = Math.min(1, (l > 0.5 ? d / (2 - max - min) : d / (max + min)) * 1.15);
  const h = (max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6;
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const ch = (x: number) => {
    const t = (x + 1) % 1;
    return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
  };
  return `#${[ch(h + 1 / 3), ch(h), ch(h - 1 / 3)].map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("")}`;
}

export function carvedFills(body: CarvedBody, color: MausColor): { body: string; accent: string } {
  const accent = vivid(MAUS_COLORS[color] ?? MAUS_COLORS.green);
  if (body.paint === "bone") return { body: body.bone ?? "#f1ede6", accent };
  if (body.paint === "pale") return { body: mix(MAUS_COLORS[color] ?? MAUS_COLORS.green, "#ffffff", 0.86), accent };
  return { body: accent, accent };
}

export type CarvedAvatarProps = {
  body: CarvedBodyId;
  color: MausColor;
  faceColor?: MascotFaceColor | null;
  size?: number;
  state?: MausState;
  motion?: MausMotion;
  motionKey?: number;
  gaze?: { x?: number; y?: number };
  trackPointer?: boolean;
  animated?: boolean;
  label?: string;
  kind?: AvatarKind;
};

function CarvedAvatarComponent(
  { body: bodyId, color, faceColor, size = 44, state = "idle", motion = "none", motionKey = 0, gaze, trackPointer = true, animated, label, kind }: CarvedAvatarProps,
  ref: React.Ref<CursorAvatarHandle>,
) {
  const body = CARVED_BODIES[bodyId];
  const faceInk = mascotFaceInk(faceColor);
  const uid = useId().replace(/:/g, "");
  const reduced = usePrefersReducedMotion();
  const live = !reduced && (animated ?? ACTIVE_STATES.has(state));
  const group = useRef<SVGGElement>(null);
  const eyes = [useRef<SVGRectElement>(null), useRef<SVGRectElement>(null)] as const;
  const smile = useRef<SVGPathElement>(null);
  const open = useRef<SVGEllipseElement>(null);
  const pose = useRef<CarvedPose>(moodPose(state));
  const cue = useRef({ blinkAt: -1, startleUntil: 0, pointer: null as null | { x: number; y: number }, hovered: false });
  const props = useRef({ state, gaze, live });
  props.current = { state, gaze, live };
  const ticket = useRef<MascotTicket | null>(null);
  const [initial] = useState(() => carvedGeometry(body, pose.current, state === "wink"));

  const startle = () => {
    cue.current.startleUntil = performance.now() + 1100;
    cue.current.blinkAt = performance.now();
  };
  useImperativeHandle(ref, () => ({
    blink: () => { cue.current.blinkAt = performance.now(); ticket.current?.wake(); },
    spin: () => {
      startle();
      ticket.current?.wake();
    },
    setExpression: () => {},
  }));

  useEffect(() => {
    if (reduced || animated === false || motion === "none") return;
    if (motion === "blink") cue.current.blinkAt = performance.now();
    else if (STARTLE.has(motion)) startle();
    ticket.current?.wake();
  }, [motion, motionKey, animated, reduced]);

  const paint = (p: CarvedPose) => {
    const g = carvedGeometry(body, p, props.current.state === "wink");
    if (group.current) put(group.current, "transform", g.body);
    g.eyes.forEach((rect, i) => {
      const el = eyes[i].current;
      if (!el) return;
      for (const [k, v] of Object.entries(rect)) put(el, k, String(v));
    });
    if (smile.current) {
      put(smile.current, "d", g.smile.d);
      put(smile.current, "transform", g.smile.transform);
      put(smile.current, "opacity", String(g.smile.opacity));
    }
    if (open.current) for (const [k, v] of Object.entries(g.open)) put(open.current, k, String(v));
  };

  useEffect(() => {
    if (!reduced) return;
    pose.current = moodPose(state);
    paint(pose.current);
  }, [state, reduced, body]);

  useEffect(() => {
    if (reduced) return;
    let last = performance.now();
    let glanceAt = last + 900 + Math.random() * 2600;
    let blinkAt = last + 1500 + Math.random() * 3500;
    let target: [number, number] = [0, 0];
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const mood = moodFor(props.current.state);
      const rate = mood.glance ?? 1;
      if (rate > 0 && now > glanceAt) {
        target = GLANCES[Math.floor(Math.random() * GLANCES.length)];
        glanceAt = now + (1400 + Math.random() * 3200) / rate;
      }
      const engaged = props.current.live || cue.current.hovered;
      if (!engaged) blinkAt = now + 300 + Math.random() * 400;
      else if (now > blinkAt) {
        cue.current.blinkAt = now;
        blinkAt = now + HOVER_BLINK_MS[0] + Math.random() * (HOVER_BLINK_MS[1] - HOVER_BLINK_MS[0]);
      }
      const pointer = cue.current.pointer;
      const outside = props.current.gaze;
      const roam = engaged && rate > 0;
      const want: CarvedPose = {
        gx: pointer?.x ?? (mood.gx ?? (roam ? target[0] : 0)) + (outside?.x ?? 0),
        gy: pointer?.y ?? (mood.gy ?? (roam ? target[1] : 0)) + (outside?.y ?? 0),
        wide: now < cue.current.startleUntil ? 1 : mood.wide ?? 0,
        shut: mood.shut ?? 0,
        smile: mood.smile ?? 1,
      };
      const p = pose.current;
      const k = (speed: number) => 1 - Math.exp(-dt * speed);
      p.gx += (Math.max(-1, Math.min(1, want.gx)) - p.gx) * k(9);
      p.gy += (Math.max(-1, Math.min(1, want.gy)) - p.gy) * k(9);
      p.wide += (want.wide - p.wide) * k(want.wide > p.wide ? 18 : 7);
      p.smile += (want.smile - p.smile) * k(8);
      const open = cue.current.blinkAt < 0 ? null : blinkOpenness(now - cue.current.blinkAt);
      const blink = open === null ? 0 : 1 - open;
      p.shut += (Math.max(want.shut, blink) - p.shut) * (open !== null ? 1 : k(10));
      paint(p);
      const settled = open === null && (Object.keys(want) as Array<keyof CarvedPose>).every((key) => Math.abs(want[key] - p[key]) < 0.003);
      if (!engaged && settled) return now < cue.current.startleUntil ? cue.current.startleUntil : Infinity;
      return nextFrameAt(now, frameFloorMs(size, cue.current.hovered));
    };
    const added = mascotClock().add(step, group.current?.ownerSVGElement);
    ticket.current = added;
    return () => {
      added.remove();
      ticket.current = null;
    };
  }, [body, reduced, size]);

  useEffect(() => {
    ticket.current?.wake();
  }, [state, live, gaze?.x, gaze?.y]);

  const onPointerMove = (event: ReactPointerEvent<HTMLSpanElement>) => {
    if (!cue.current.hovered) return;
    ticket.current?.wake();
    const rect = event.currentTarget.getBoundingClientRect();
    cue.current.pointer = {
      x: Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1)),
      y: Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1)),
    };
  };
  const onPointerEnter = (event: ReactPointerEvent<HTMLSpanElement>) => {
    if (event.pointerType === "touch") return;
    cue.current.hovered = true;
    ticket.current?.wake();
  };
  const onPointerLeave = () => {
    cue.current.pointer = null;
    cue.current.hovered = false;
    ticket.current?.wake();
  };

  const fills = carvedFills(body, color);
  const resolve = (fill: string) => (fill === "body" ? fills.body : fill === "accent" ? fills.accent : fill);
  const cutFace = !faceInk;
  const glyph = eyeGlyphFor(state); // PEAK FORK
  const ink = faceInk ?? "black";
  const face = (
    <>
      <g clipPath={`url(#carved-${uid})`}>
        {initial.eyes.map((rect, i) => <rect key={i} ref={eyes[i]} {...rect} fill={ink} visibility={glyph ? "hidden" : undefined} />)}
      </g>
      {body.eyes.mouth && (
        <g>
          <path ref={smile} d={initial.smile.d} transform={initial.smile.transform} opacity={initial.smile.opacity}
            fill="none" stroke={ink} strokeWidth={body.eyes.w * 0.36} strokeLinecap="round" />
          <ellipse ref={open} {...initial.open} fill={ink} />
        </g>
      )}
    </>
  );
  return (
    <span
      {...avatarMarks(kind, "mascot")}
      className="inline-flex shrink-0"
      onPointerEnter={trackPointer && !reduced ? onPointerEnter : undefined}
      onPointerMove={trackPointer && !reduced ? onPointerMove : undefined}
      onPointerLeave={trackPointer && !reduced ? onPointerLeave : undefined}
    >
      <svg
        viewBox="-14 -14 268 268"
        width={size}
        height={size}
        role={label ? "img" : undefined}
        aria-label={label ?? undefined}
        aria-hidden={label ? undefined : true}
        data-carved-body={body.id}
        style={{ overflow: "visible" }}
      >
        <defs>
          <clipPath id={`carved-${uid}`}><path d={body.clip} /></clipPath>
          {cutFace && (
            <mask id={`carved-face-${uid}`} maskUnits="userSpaceOnUse" x="-300" y="-300" width="900" height="900">
              <rect x="-300" y="-300" width="900" height="900" fill="white" />
              {face}
            </mask>
          )}
        </defs>
        <g ref={group} transform={initial.body}>
          <g mask={cutFace ? `url(#carved-face-${uid})` : undefined}>
            {body.parts.map((part, i) => <path key={i} d={part.d} fill={resolve(part.fill)} />)}
          </g>
          {!cutFace && face}
          {glyph && <EyeGlyphs body={body} glyph={glyph} />}
        </g>
      </svg>
    </span>
  );
}


// ── PEAK FORK: special eyes for the look editor's extra faces ─────────────────────────────────────────────────────────
// Drawn on top of the head at the eyes' resting places, so they don't follow the gaze or blink (on purpose: a heart or
// a pair of sunglasses that blinks looks broken). The normal eyes are hidden while one of these faces is picked.

const GLYPH_INK = "#2a1d1a";

/** A heart centred on (x, y), `s` half its width. */
function heartPath(x: number, y: number, s: number): string {
  const r = (n: number) => Math.round(n * 100) / 100;
  return `M${r(x)} ${r(y + s * 0.95)}C${r(x - s * 0.25)} ${r(y + s * 0.7)} ${r(x - s)} ${r(y + s * 0.25)} ${r(x - s)} ${r(y - s * 0.25)}`
    + `C${r(x - s)} ${r(y - s * 0.8)} ${r(x - s * 0.3)} ${r(y - s * 0.95)} ${r(x)} ${r(y - s * 0.45)}`
    + `C${r(x + s * 0.3)} ${r(y - s * 0.95)} ${r(x + s)} ${r(y - s * 0.8)} ${r(x + s)} ${r(y - s * 0.25)}`
    + `C${r(x + s)} ${r(y + s * 0.25)} ${r(x + s * 0.25)} ${r(y + s * 0.7)} ${r(x)} ${r(y + s * 0.95)}Z`;
}

/** A five-point star centred on (x, y), `s` its outer radius. */
function starPath(x: number, y: number, s: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const k = i % 2 === 0 ? s : s * 0.48;
    pts.push(`${Math.round((x + Math.cos(a) * k) * 100) / 100} ${Math.round((y + Math.sin(a) * k) * 100) / 100}`);
  }
  return `M${pts.join("L")}Z`;
}

export type EyeGlyph = "hearts" | "stars" | "shades";

/** Which special eyes a face wears, if any. */
export function eyeGlyphFor(state: MausState): EyeGlyph | null {
  return state === "smitten" ? "hearts" : state === "starstruck" ? "stars" : state === "cool" ? "shades" : null;
}

function EyeGlyphs({ body, glyph }: { body: CarvedBody; glyph: EyeGlyph }) {
  const e = body.eyes;
  const left = e.cx - e.dx;
  const right = e.cx + e.dx;
  if (glyph === "hearts") {
    const s = Math.max(e.w, e.h) * 0.74;
    return (
      <g data-eye-glyph="hearts">
        {[left, right].map((x) => (
          <g key={x}>
            <path d={heartPath(x, e.cy, s)} fill="#ff5a7a" stroke={GLYPH_INK} strokeWidth={2.4} strokeLinejoin="round" />
            <ellipse cx={x - s * 0.42} cy={e.cy - s * 0.3} rx={s * 0.2} ry={s * 0.13} fill="#ffffff" opacity={0.85} />
          </g>
        ))}
      </g>
    );
  }
  if (glyph === "stars") {
    const s = Math.max(e.w, e.h) * 0.74;
    return (
      <g data-eye-glyph="stars">
        {[left, right].map((x) => (
          <path key={x} d={starPath(x, e.cy, s)} fill="#ffd34d" stroke={GLYPH_INK} strokeWidth={2.6} strokeLinejoin="round" />
        ))}
      </g>
    );
  }
  const lw = e.dx * 1.08;
  const lh = e.h * 0.86;
  return (
    <g data-eye-glyph="shades">
      <path d={`M${left + lw / 2} ${e.cy - lh * 0.3}Q${e.cx} ${e.cy - lh * 0.62} ${right - lw / 2} ${e.cy - lh * 0.3}`} fill="none" stroke={GLYPH_INK} strokeWidth={4} strokeLinecap="round" />
      {[left, right].map((x) => (
        <g key={x}>
          <rect x={x - lw / 2} y={e.cy - lh / 2} width={lw} height={lh} rx={lh * 0.42} fill="#17121a" stroke={GLYPH_INK} strokeWidth={2.4} />
          <path d={`M${x - lw * 0.28} ${e.cy - lh * 0.12}L${x - lw * 0.06} ${e.cy - lh * 0.3}`} stroke="#ffffff" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
        </g>
      ))}
    </g>
  );
}

function moodPose(state: MausState): CarvedPose {
  const m = moodFor(state);
  return { gx: m.gx ?? 0, gy: m.gy ?? 0, wide: m.wide ?? 0, shut: m.shut ?? 0, smile: m.smile ?? 1 };
}

export const CarvedAvatar = memo(forwardRef(CarvedAvatarComponent));
