// C02 — S07 counting stats inside S04 swiss full-bleed blocks.
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F, useFontsReady, clamp} from '../Brand';

const BLOCKS = [
  {target: 10, label: 'COMMITS / DAY', bg: C.accent, fg: '#161616', start: 12, dir: -1},
  {target: 3, label: 'CLIPS / DAY', bg: '#141414', fg: C.white, start: 76, dir: 1},
  {target: 1, label: 'FINE-TUNE / WEEK', bg: C.cyan, fg: '#161616', start: 140, dir: -1},
];

export const C02StatsSwiss = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  useFontsReady();
  return (
    <AbsoluteFill style={{background: '#efe9dc', fontFamily: F.body, flexDirection: 'column', overflow: 'hidden'}}>
      {BLOCKS.map((b, i) => {
        if (frame < b.start) return null;
        const local = frame - b.start;
        const s = spring({frame: local, fps, config: {damping: 200, stiffness: 80}});
        const x = interpolate(s, [0, 1], [b.dir * 1300, 0]);
        const countP = interpolate(local, [14, 70], [0, 1], clamp);
        const val = Math.round(interpolate(countP, [0, 1], [0, b.target]));
        return (
          <div key={i} style={{flex: 1, background: b.bg, transform: `translateX(${x}px)`, display: 'flex', alignItems: 'center', padding: '0 80px', gap: 70, borderBottom: i < 2 ? '3px solid #141414' : 'none'}}>
            <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 280, color: b.fg, lineHeight: 1, minWidth: 360}}>{val}</div>
            <div style={{fontFamily: F.display, fontWeight: 800, fontSize: 46, color: b.fg, letterSpacing: 5, maxWidth: 420}}>{b.label}</div>
          </div>
        );
      })}
      {frame >= 210 && (
        <div style={{position: 'absolute', bottom: 64, left: '50%', transform: 'translateX(-50%)', background: '#141414', color: C.white, fontWeight: 800, fontSize: 36, letterSpacing: 6, padding: '22px 46px', borderRadius: 999, opacity: interpolate(frame, [210, 224], [0, 1], clamp), boxShadow: '0 16px 40px rgba(0,0,0,0.3)'}}>
          @OXAGENTWORLD
        </div>
      )}
    </AbsoluteFill>
  );
};