// C03 — swiss block structure (S04) + comic sticker panels (S08) + counting stats (S07).
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F, useFontsReady, clamp} from '../Brand';

const BLOCKS = [
  {target: 10, label: 'COMMITS / DAY', bg: C.accent, pBg: '#ffd93b', pFg: '#141414', rot: -2.5, start: 12, dir: -1},
  {target: 3, label: 'CLIPS / DAY', bg: '#141414', pBg: '#7de3f4', pFg: '#141414', rot: 2, start: 76, dir: 1},
  {target: 1, label: 'FINE-TUNE / WEEK', bg: C.cyan, pBg: '#f6f1e4', pFg: '#141414', rot: -2, start: 140, dir: -1},
];

export const C03StatsSwissComic = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  useFontsReady();
  return (
    <AbsoluteFill style={{background: '#efe9dc', fontFamily: F.body, flexDirection: 'column', overflow: 'hidden'}}>
      {BLOCKS.map((b, i) => {
        if (frame < b.start) return null;
        const local = frame - b.start;
        const slide = spring({frame: local, fps, config: {damping: 200, stiffness: 80}});
        const x = interpolate(slide, [0, 1], [b.dir * 1300, 0]);
        const popLocal = Math.max(0, local - 16);
        const pop = local > 16 ? spring({frame: popLocal, fps, config: {damping: 9, stiffness: 160, mass: 0.9}}) : 0;
        const countP = interpolate(popLocal, [12, 58], [0, 1], clamp);
        const val = Math.round(interpolate(countP, [0, 1], [0, b.target]));
        const barW = interpolate(countP, [0, 1], [0, 100]);
        return (
          <div key={i} style={{flex: 1, background: b.bg, transform: `translateX(${x}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: i < 2 ? '3px solid #141414' : 'none'}}>
            <div style={{background: b.pBg, color: b.pFg, border: '6px solid #141414', borderRadius: 22, boxShadow: '12px 12px 0 #141414', padding: '34px 50px', transform: `scale(${Math.max(0.001, pop)}) rotate(${b.rot * (1 + (1 - pop) * 2)}deg)`}}>
              <div style={{display: 'flex', alignItems: 'baseline', gap: 34}}>
                <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 140, lineHeight: 1, minWidth: 160}}>{val}</div>
                <div style={{fontFamily: F.display, fontWeight: 800, fontSize: 40, letterSpacing: 1}}>{b.label}</div>
              </div>
              <div style={{height: 14, border: `3px solid ${b.pFg}`, borderRadius: 8, marginTop: 24, overflow: 'hidden'}}>
                <div style={{height: '100%', width: `${barW}%`, background: b.pFg}} />
              </div>
            </div>
          </div>
        );
      })}
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.5) 2px, transparent 2.5px)', backgroundSize: '22px 22px', opacity: 0.08, pointerEvents: 'none'}} />
      {frame >= 214 && (
        <div style={{position: 'absolute', bottom: 56, left: '50%', transform: 'translateX(-50%)', background: '#141414', color: '#ffffff', borderRadius: 999, boxShadow: '10px 10px 0 rgba(20,20,20,0.35)', padding: '20px 44px', fontFamily: F.display, fontWeight: 800, fontSize: 36, letterSpacing: 5, opacity: interpolate(frame, [214, 226], [0, 1], clamp)}}>
          @OXAGENTWORLD
        </div>
      )}
    </AbsoluteFill>
  );
};