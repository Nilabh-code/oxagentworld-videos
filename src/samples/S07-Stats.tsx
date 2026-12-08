// S07 — stat reveal: counters climb, bars fill.
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F, useFontsReady, clamp} from '../Brand';

const STATS = [
  {target: 10, label: 'COMMITS A DAY', color: C.accent, start: 15},
  {target: 3, label: 'CLIPS A DAY', color: C.cyan, start: 80},
  {target: 1, label: 'FINE-TUNE A WEEK', color: C.purple, start: 145},
];

export const S07Stats = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  useFontsReady();
  return (
    <AbsoluteFill style={{background: '#0a0a10', fontFamily: F.body, padding: '0 100px', flexDirection: 'column', justifyContent: 'center', gap: 90}}>
      {STATS.map((s, i) => {
        if (frame < s.start) return null;
        const local = frame - s.start;
        const slide = spring({frame: local, fps, config: {damping: 200, stiffness: 100}});
        const x = interpolate(slide, [0, 1], [-500, 0]);
        const countP = interpolate(local, [12, 60], [0, 1], clamp);
        const val = Math.round(interpolate(countP, [0, 1], [0, s.target]));
        const barW = interpolate(countP, [0, 1], [0, 100]);
        return (
          <div key={i} style={{transform: `translateX(${x}px)`, opacity: interpolate(local, [0, 10], [0, 1], clamp)}}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 40}}>
              <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 170, color: s.color, lineHeight: 1, minWidth: 200}}>{val}</div>
              <div style={{fontWeight: 600, fontSize: 44, color: C.dim, letterSpacing: 4}}>{s.label}</div>
            </div>
            <div style={{height: 10, background: '#ffffff14', borderRadius: 5, marginTop: 26}}>
              <div style={{height: '100%', width: `${barW}%`, background: `linear-gradient(90deg, ${s.color}, ${s.color}88)`, borderRadius: 5}} />
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', color: C.white, fontSize: 42, fontWeight: 700, letterSpacing: 3, opacity: interpolate(frame, [220, 245], [0, 1], clamp)}}>
        @OxAgentworld
      </div>
    </AbsoluteFill>
  );
};