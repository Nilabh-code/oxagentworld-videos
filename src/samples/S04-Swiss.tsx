// S04 — swiss/bauhaus blocks: oversized numbers, hard slides.
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F, useFontsReady, clamp} from '../Brand';

const BLOCKS = [
  {n: '10', label: 'COMMITS / DAY', bg: C.accent, fg: '#161616', start: 12, dir: -1},
  {n: '3', label: 'CLIPS / DAY', bg: '#141414', fg: C.white, start: 72, dir: 1},
  {n: '1', label: 'FINE-TUNE / WEEK', bg: C.cyan, fg: '#161616', start: 132, dir: -1},
];

export const S04Swiss = () => {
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
        return (
          <div key={i} style={{flex: 1, background: b.bg, transform: `translateX(${x}px)`, display: 'flex', alignItems: 'center', padding: '0 80px', gap: 60, borderBottom: i < 2 ? '3px solid #141414' : 'none'}}>
            <div style={{fontFamily: F.swiss, fontWeight: 800, fontSize: 320, color: b.fg, lineHeight: 1}}>{b.n}</div>
            <div style={{fontWeight: 800, fontSize: 44, color: b.fg, letterSpacing: 5, maxWidth: 400}}>{b.label}</div>
          </div>
        );
      })}
      {frame >= 200 && (
        <div style={{position: 'absolute', bottom: 64, left: '50%', transform: 'translateX(-50%)', background: '#141414', color: C.white, fontWeight: 800, fontSize: 36, letterSpacing: 6, padding: '22px 46px', borderRadius: 999, opacity: interpolate(frame, [200, 214], [0, 1], clamp), boxShadow: '0 16px 40px rgba(0,0,0,0.3)'}}>
          @OXAGENTWORLD
        </div>
      )}
    </AbsoluteFill>
  );
};