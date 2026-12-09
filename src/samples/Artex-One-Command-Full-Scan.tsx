// I01 candidate — flagship PEN clip: ARTEX, one command → full scan.
// PILLARS: automated pen testing (+ cyber sec facts). Genz voice. 10s @30fps, 1080x1920.
// Real-run facts: ~40 model calls, ~2.4M tokens in / 100k+ out, 30-60 min per target,
// docker on my own machine, scan → findings → report end to end.
import {AbsoluteFill} from 'remotion';
import type {ReactNode} from 'react';
import {ComicBar, ComicSound, ComicSticker, CountNum, HalftoneBg, useSticker} from '../Comic';

const Sub = ({children}: {children: ReactNode}) => (
  <div style={{fontFamily: "'JetBrains Mono', monospace", fontSize: 26, opacity: 0.72, marginTop: 10, letterSpacing: 1}}>{children}</div>
);

const Mini = ({children, st, x, y, rot, bg, fg}: {children: ReactNode; st: ReturnType<typeof useSticker>; x: string; y: string; rot: number; bg: string; fg: string}) => (
  <ComicSticker bg={bg} fg={fg} x={x} y={y} rot={rot} st={st} style={{fontSize: 30, fontWeight: 800, padding: '20px 32px', boxShadow: '10px 10px 0 #141414'}}>
    {children}
  </ComicSticker>
);

export const ArtexOneCommandFullScan = () => {
  const hook = useSticker(6);
  const flow = useSticker(44);
  const stats = useSticker(82);
  const cta = useSticker(118);
  const n1 = useSticker(140);
  const n2 = useSticker(162);
  const n3 = useSticker(184);
  const n4 = useSticker(206);
  // facts fade out as the CTA slams in
  const factOut = cta.local <= 0 ? 1 : Math.max(0, 1 - cta.local / 12);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <HalftoneBg drift />
      <div style={{opacity: factOut}}>
        <ComicSticker bg="#ffd93b" fg="#141414" x="10%" y="10%" rot={-3} st={hook}>
          <div style={{fontWeight: 800, fontSize: 62, letterSpacing: 1}}>ONE COMMAND.</div>
          <div style={{fontWeight: 800, fontSize: 62, letterSpacing: 1}}>FULL SCAN.</div>
          <Sub>artex · the scanner that larpes as a hacker fr</Sub>
        </ComicSticker>
        <ComicSticker bg="#7de3f4" fg="#141414" x="6%" y="36%" rot={2.5} st={flow}>
          <div style={{fontWeight: 800, fontSize: 44}}>SCAN → FINDINGS → REPORT</div>
          <Sub>one run, end to end. no cap.</Sub>
        </ComicSticker>
        <ComicSticker bg="#ff7a18" fg="#ffffff" x="10%" y="56%" rot={-2} st={stats}>
          <div style={{fontWeight: 800, fontSize: 54}}>
            <CountNum local={stats.local} to={40} window={[8, 34]} /> MODEL CALLS
          </div>
          <Sub>2.4M TOKENS IN · 100K+ OUT · real run, my machine</Sub>
          <ComicBar local={stats.local} color="#ffffff" window={[8, 34]} />
        </ComicSticker>
      </div>
      <Mini st={n4} x="26%" y="6%" rot={2} bg="#4ade80" fg="#141414">REPORT → EXPORT → SHIP</Mini>
      <Mini st={n1} x="14%" y="60%" rot={-2} bg="#7de3f4" fg="#141414">SEV-RANKED FINDINGS</Mini>
      <Mini st={n2} x="28%" y="70%" rot={2.5} bg="#f87171" fg="#ffffff">XSS · SQLi · RCE</Mini>
      <Mini st={n3} x="12%" y="80%" rot={-1.5} bg="#ffd93b" fg="#141414">30-60 MIN / TARGET</Mini>
      <ComicSticker bg="#fdf8ec" fg="#141414" x="10%" y="32%" rot={-2} st={cta} style={{padding: '44px 56px', boxShadow: '16px 16px 0 #141414'}}>
        <div style={{fontWeight: 800, fontSize: 60, letterSpacing: 1}}>COMMENT ARTEX</div>
        <Sub>full scan config + findings</Sub>
        <div style={{fontFamily: "'JetBrains Mono', monospace", fontSize: 24, opacity: 0.6, marginTop: 14}}>@OXAGENTWORLD. +AURA.</div>
      </ComicSticker>
      <ComicSound pops={[6, 44, 82, 118, 140, 162, 184, 206]} ticks={[82]} whooshBefore={[6, 44, 82, 118]} ding={118} thud={118} />
    </AbsoluteFill>
  );
};