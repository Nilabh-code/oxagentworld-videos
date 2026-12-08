// S03 — retro terminal: the build log types itself out.
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {F, useFontsReady} from '../Brand';

const LINES = [
  {t: '$ oxagentworld init', c: '#f5f5f7', delay: 12},
  {t: '> video engine ......... ok', c: '#4ade80', delay: 52},
  {t: '> cadence 10/day ....... ok', c: '#4ade80', delay: 88},
  {t: '> 3 clips a day ........ ok', c: '#4ade80', delay: 124},
  {t: '> 1 fine-tune/week ..... ok', c: '#4ade80', delay: 160},
  {t: '$ follow @OxAgentworld', c: '#ff7a18', delay: 205},
];
const CPS = 1.7;

export const S03Terminal = () => {
  const frame = useCurrentFrame();
  useFontsReady();
  const activeIdx = LINES.reduce((acc, l, i) => (frame >= l.delay ? i : acc), -1);
  return (
    <AbsoluteFill style={{background: '#08080c', fontFamily: F.mono, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{width: 940, background: '#0d0d14', border: '1px solid #26262f', borderRadius: 20, boxShadow: '0 40px 100px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
        <div style={{display: 'flex', gap: 14, padding: '22px 28px', borderBottom: '1px solid #1d1d26', alignItems: 'center'}}>
          {['#ff5f57', '#febc2e', '#28c840'].map((d, i) => (
            <div key={i} style={{width: 22, height: 22, borderRadius: '50%', background: d}} />
          ))}
          <div style={{color: '#5a5a68', fontSize: 26, marginLeft: 18}}>nilabh@oxagentworld — zsh</div>
        </div>
        <div style={{padding: '40px 44px', minHeight: 660}}>
          {LINES.map((l, i) => {
            if (frame < l.delay) return null;
            const chars = Math.max(0, Math.floor((frame - l.delay) * CPS));
            const done = chars >= l.t.length;
            const showCursor = i === activeIdx && !done;
            return (
              <div key={i} style={{color: l.c, fontSize: 34, lineHeight: 1.85, textShadow: `0 0 14px ${l.c}55`, whiteSpace: 'pre'}}>
                {l.t.slice(0, chars)}
                {showCursor && (
                  <span style={{background: l.c, opacity: Math.floor(frame / 12) % 2 ? 0 : 0.85, width: 18, height: 34, display: 'inline-block', verticalAlign: 'middle'}} />
                )}
              </div>
            );
          })}
        </div>
      </div>
      <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.28) 0px, rgba(0,0,0,0.28) 2px, transparent 2px, transparent 5px)', opacity: 0.5, pointerEvents: 'none'}} />
      <div style={{position: 'absolute', bottom: 90, color: '#3a3a46', fontSize: 26, letterSpacing: 4}}>OXAGENTWORLD BUILD LOG</div>
    </AbsoluteFill>
  );
};