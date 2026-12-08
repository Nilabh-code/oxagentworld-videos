// C01 — S07 stat counters inside S08 comic sticker panels.
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {F, useFontsReady, clamp} from '../Brand';

const STATS = [
  {target: 10, label: 'COMMITS A DAY', bg: '#ffd93b', fg: '#141414', rot: -3, start: 12, x: '6%', y: '11%'},
  {target: 3, label: 'CLIPS A DAY', bg: '#7de3f4', fg: '#141414', rot: 2.5, start: 82, x: '15%', y: '39%'},
  {target: 1, label: 'FINE-TUNE A WEEK', bg: '#ff7a18', fg: '#ffffff', rot: -2, start: 152, x: '9%', y: '65%'},
];

export const C01StatsComic = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  useFontsReady();
  return (
    <AbsoluteFill style={{background: '#f6f1e4', backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.13) 3px, transparent 3.5px)', backgroundSize: '28px 28px', fontFamily: F.display, overflow: 'hidden'}}>
      {STATS.map((s, i) => {
        if (frame < s.start) return null;
        const local = frame - s.start;
        const pop = spring({frame: local, fps, config: {damping: 9, stiffness: 160, mass: 0.9}});
        const countP = interpolate(local, [14, 62], [0, 1], clamp);
        const val = Math.round(interpolate(countP, [0, 1], [0, s.target]));
        const barW = interpolate(countP, [0, 1], [0, 100]);
        return (
          <div key={i} style={{position: 'absolute', left: s.x, top: s.y, background: s.bg, color: s.fg, border: '6px solid #141414', borderRadius: 22, boxShadow: '14px 14px 0 #141414', padding: '34px 50px', transform: `scale(${Math.max(0.001, pop)}) rotate(${s.rot * (1 + (1 - pop) * 2)}deg)`}}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 34}}>
              <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 150, lineHeight: 1, minWidth: 170}}>{val}</div>
              <div style={{fontWeight: 800, fontSize: 42, letterSpacing: 1}}>{s.label}</div>
            </div>
            <div style={{height: 14, border: `3px solid ${s.fg}`, borderRadius: 8, marginTop: 26, overflow: 'hidden'}}>
              <div style={{height: '100%', width: `${barW}%`, background: s.fg}} />
            </div>
          </div>
        );
      })}
      {frame >= 222 && (() => {
        const pop = spring({frame: frame - 222, fps, config: {damping: 9, stiffness: 160, mass: 0.9}});
        return (
          <div style={{position: 'absolute', left: '16%', top: '85%', background: '#141414', color: '#ffffff', borderRadius: 22, boxShadow: '12px 12px 0 rgba(20,20,20,0.35)', padding: '26px 46px', fontSize: 52, fontWeight: 800, letterSpacing: 2, transform: `scale(${Math.max(0.001, pop)}) rotate(${3 * (1 + (1 - pop) * 2)}deg)`}}>
            @OXAGENTWORLD
          </div>
        );
      })()}
    </AbsoluteFill>
  );
};