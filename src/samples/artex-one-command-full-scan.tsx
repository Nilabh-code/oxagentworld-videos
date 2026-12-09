// V2 — flagship PEN clip: ARTEX, one command → full scan.
// V2 per Nilabh (Dec 9): real data only, HOOK in the first 2 seconds, and a
// VARIED format — terminal scan log + scan receipt instead of the stats-sticker
// template. Same locked kit (HalftoneBg / useSticker / ComicSticker / CountNum /
// ComicBar / ComicSound, music-c.mp3 bed). 10s @30fps, 1080x1920 vertical.
//
// Real-run data (artex-scans skill + memory):
//   ~40 model calls · ~2.4M tokens in / 100k+ out · 10–25 min on a small app
//   docker sandbox: read-only rootfs · cap-drop ALL · 2GB · 512 pids
//   brain: glm-5.3-flash (planner + sandboxed workers)
//   findings: sev-ranked, tied to captured req/resp · export md/csv/json
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import type {ReactNode} from 'react';
import {ComicBar, ComicSound, ComicSticker, CountNum, HalftoneBg, useSticker} from '../Comic';
import {C, F, clamp} from '../Brand';

const CMD = 'artexscan scan your-app.com --yes';

// [startFrame, line] — the scan log streaming in with real facts.
const LOG_LINES: [number, string][] = [
  [58, '> sandbox up · docker · ro-rootfs · 512 pids · 2GB'],
  [74, '> brain: glm-5.3-flash · planner + sandboxed workers'],
  [90, '> workers hunt · findings tied to real req/resp'],
  [106, '> sev-ranked · export md · csv · json · done'],
];

const Dot = ({c}: {c: string}) => (
  <div style={{width: 16, height: 16, borderRadius: 8, background: c}} />
);

// One log line: fades/slides in at its start frame. Pure function of frame.
const LogLine = ({frame, start, children}: {frame: number; start: number; children: ReactNode}) => {
  const local = frame - start;
  if (local < 0) return null;
  const p = interpolate(local, [0, 7], [0, 1], clamp);
  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${(1 - p) * 12}px)`,
        fontFamily: F.mono,
        fontSize: 24,
        lineHeight: 1.55,
        color: '#8ef0a8',
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </div>
  );
};

// Receipt row: dim label left, bold value right.
const Row = ({k, v}: {k: string; v: ReactNode}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', gap: 30}}>
    <span style={{opacity: 0.55}}>{k}</span>
    <span style={{fontWeight: 700, textAlign: 'right'}}>{v}</span>
  </div>
);

const Mini = ({children, st, x, y, rot, bg, fg}: {children: ReactNode; st: ReturnType<typeof useSticker>; x: string; y: string; rot: number; bg: string; fg: string}) => (
  <ComicSticker bg={bg} fg={fg} x={x} y={y} rot={rot} st={st} style={{fontSize: 30, fontWeight: 800, padding: '20px 32px', boxShadow: '10px 10px 0 #141414'}}>
    {children}
  </ComicSticker>
);

export const ArtexOneCommandFullScan = () => {
  const frame = useCurrentFrame();
  const term = useSticker(4);
  const head = useSticker(36);
  const receipt = useSticker(140);
  const cta = useSticker(228);
  const m1 = useSticker(240);
  const m2 = useSticker(252);
  const m3 = useSticker(264);

  // Typewriter command (hook): finishes ~1.1s in, cursor blinks after.
  const typed = Math.round(interpolate(frame, [10, 32], [0, CMD.length], clamp));
  const shown = CMD.slice(0, Math.max(0, typed));
  const cursorOn = Math.floor(frame / 7) % 2 === 0;

  // Act fades: run (terminal+headline) out for the receipt; receipt out for the CTA.
  const runOut = frame < 128 ? 1 : Math.max(0, 1 - (frame - 128) / 12);
  const receiptOut = frame < 216 ? 1 : Math.max(0, 1 - (frame - 216) / 12);

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <HalftoneBg drift />

      {/* ACT 1 — the run: terminal types the command, scan log streams in */}
      <div style={{opacity: runOut}}>
        <ComicSticker bg="#141414" fg="#e8e8e8" x="7%" y="6%" rot={-1.5} st={term} style={{width: '86%', padding: '30px 44px'}}>
          <div style={{display: 'flex', gap: 12, marginBottom: 20}}>
            <Dot c={C.red} />
            <Dot c={C.gold} />
            <Dot c={C.green} />
          </div>
          <div style={{fontFamily: F.mono, fontSize: 26, color: '#ffffff', whiteSpace: 'nowrap'}}>
            <span style={{color: C.cyan}}>$ </span>
            {shown}
            <span style={{opacity: cursorOn ? 1 : 0}}>▌</span>
          </div>
          <div style={{marginTop: 18}}>
            <ComicBar local={term.local} color={C.cyan} window={[40, 124]} />
          </div>
          <div style={{marginTop: 14}}>
            {LOG_LINES.map(([start, text]) => (
              <LogLine key={start} frame={frame} start={start}>
                {text}
              </LogLine>
            ))}
          </div>
        </ComicSticker>

        <ComicSticker bg="#ffd93b" fg="#141414" x="10%" y="28%" rot={-3} st={head}>
          <div style={{fontFamily: F.display, fontWeight: 800, fontSize: 64, letterSpacing: 1}}>ONE COMMAND.</div>
          <div style={{fontFamily: F.display, fontWeight: 800, fontSize: 64, letterSpacing: 1}}>FULL PENTEST.</div>
          <div style={{fontFamily: F.mono, fontSize: 26, opacity: 0.72, marginTop: 10, letterSpacing: 1}}>the scanner that larpes as a hacker fr · no cap</div>
        </ComicSticker>
      </div>

      {/* ACT 2 — the receipt: every real number from the run */}
      <div style={{opacity: receiptOut}}>
        <ComicSticker bg="#fdf8ec" fg="#141414" x="8%" y="16%" rot={1.5} st={receipt} style={{width: '84%', padding: '38px 50px', fontFamily: F.mono, fontSize: 27, lineHeight: 1.75}}>
          <div style={{fontWeight: 700, fontSize: 34, letterSpacing: 2, borderBottom: '3px dashed #141414', paddingBottom: 12, marginBottom: 14}}>SCAN RECEIPT — REAL RUN</div>
          <Row k="target" v="your-app.com" />
          <Row k="runtime" v="10–25 min · small app" />
          <Row k="model calls" v={<CountNum local={receipt.local} to={40} window={[8, 32]} />} />
          <Row k="tokens" v="2.4M in · 100K+ out" />
          <Row k="findings" v="sev-ranked · evidence-tied" />
          <Row k="export" v="md · csv · json" />
          <div style={{borderTop: '3px dashed #141414', marginTop: 14, paddingTop: 12, fontWeight: 700}}>TOTAL: 1 COMMAND · 0 CLOUD · +AURA</div>
        </ComicSticker>
      </div>

      {/* ACT 3 — CTA + hold fillers */}
      <ComicSticker bg="#fdf8ec" fg="#141414" x="10%" y="32%" rot={-2} st={cta} style={{padding: '44px 56px', boxShadow: '16px 16px 0 #141414'}}>
        <div style={{fontFamily: F.display, fontWeight: 800, fontSize: 60, letterSpacing: 1}}>COMMENT ARTEX</div>
        <div style={{fontFamily: F.mono, fontSize: 26, opacity: 0.72, marginTop: 10, letterSpacing: 1}}>full config + every real number</div>
        <div style={{fontFamily: F.mono, fontSize: 24, opacity: 0.6, marginTop: 14}}>OXAGENTWORLD · +AURA · NO CAP</div>
      </ComicSticker>

      <Mini st={m1} x="14%" y="7%" rot={-2} bg="#7de3f4" fg="#141414">EVIDENCE-TIED FINDINGS</Mini>
      <Mini st={m2} x="12%" y="54%" rot={2.5} bg="#4ade80" fg="#141414">MD · CSV · JSON EXPORT</Mini>
      <Mini st={m3} x="26%" y="64%" rot={-1.5} bg="#ffd93b" fg="#141414">MY MACHINE. NO CLOUD.</Mini>

      <ComicSound
        pops={[4, 36, 140, 228, 240, 252, 264]}
        ticks={[148]}
        whooshBefore={[4, 36, 140, 228]}
        ding={140}
        thud={228}
      />
    </AbsoluteFill>
  );
};