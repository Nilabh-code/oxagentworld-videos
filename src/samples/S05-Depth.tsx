// S05 — depth particle field + glowing brand core + orbit rings.
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F, useFontsReady, clamp, seededRng} from '../Brand';

const rng = seededRng(7);
const DOTS = Array.from({length: 110}, () => ({
  x: rng() * 100,
  y: rng() * 100,
  z: 0.25 + rng() * 0.75,
  cyan: rng() > 0.75,
}));

export const S05Depth = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  useFontsReady();
  const titleIn = spring({frame: Math.max(0, frame - 30), fps, config: {damping: 200, stiffness: 90}});
  const titleOp = interpolate(frame, [30, 55], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #101024 0%, #05050a 70%)', fontFamily: F.display, overflow: 'hidden'}}>
      {DOTS.map((d, i) => {
        const top = (d.y + frame * d.z * 0.05) % 100;
        const size = 2 + d.z * 5;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${d.x}%`,
              top: `${top}%`,
              width: size,
              height: size,
              borderRadius: '50%',
              background: d.cyan ? C.cyan : '#cfd3ff',
              opacity: 0.12 + d.z * 0.45,
              boxShadow: d.cyan ? `0 0 ${size * 3}px ${C.cyan}` : 'none',
            }}
          />
        );
      })}
      {[0, 1].map((i) => {
        const w = i === 0 ? 560 : 780;
        const rot = frame * (i === 0 ? 0.9 : -0.6);
        const ringIn = interpolate(frame, [10 + i * 20, 60 + i * 20], [0, 1], clamp);
        const col = i === 0 ? 'rgba(34,211,238,0.35)' : 'rgba(255,122,24,0.28)';
        const dotCol = i === 0 ? C.cyan : C.accent;
        return (
          <div key={i} style={{position: 'absolute', left: '50%', top: '46%', width: w, height: w, marginLeft: -w / 2, marginTop: -w / 2, border: `1px solid ${col}`, borderRadius: '50%', transform: `rotateX(62deg) rotate(${rot}deg)`, opacity: ringIn}}>
            <div style={{position: 'absolute', top: -7, left: '50%', marginLeft: -7, width: 14, height: 14, borderRadius: '50%', background: dotCol, boxShadow: `0 0 18px ${dotCol}`}} />
          </div>
        );
      })}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{color: C.white, fontSize: 108, fontWeight: 700, letterSpacing: 2, textShadow: `0 0 40px ${C.accent}88, 0 0 120px ${C.accent}44`, transform: `scale(${interpolate(titleIn, [0, 1], [0.7, 1])})`, opacity: titleOp}}>
          OXAGENTWORLD
        </div>
        <div style={{color: C.dim, fontSize: 36, fontWeight: 500, letterSpacing: 8, marginTop: 34, opacity: interpolate(frame, [70, 100], [0, 1], clamp)}}>
          A BUILD IN PUBLIC
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)', pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};