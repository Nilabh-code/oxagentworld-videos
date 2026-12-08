// S08 — comic panels: halftone bg, sticker panels pop with overshoot.
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {F, useFontsReady} from '../Brand';

const PANELS = [
  {t: 'DAY 1!', bg: '#ffd93b', fg: '#141414', rot: -5, start: 12, x: '10%', y: '13%', size: 84},
  {t: '3 CLIPS A DAY', bg: '#7de3f4', fg: '#141414', rot: 3, start: 70, x: '28%', y: '36%', size: 64},
  {t: 'BOOM.', bg: '#ff7a18', fg: '#ffffff', rot: -3, start: 128, x: '12%', y: '58%', size: 92},
  {t: '@OXAGENTWORLD', bg: '#141414', fg: '#ffffff', rot: 2, start: 186, x: '24%', y: '78%', size: 54},
];

export const S08Comic = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  useFontsReady();
  return (
    <AbsoluteFill style={{background: '#f6f1e4', backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.13) 3px, transparent 3.5px)', backgroundSize: '28px 28px', fontFamily: F.display, overflow: 'hidden'}}>
      {PANELS.map((p, i) => {
        if (frame < p.start) return null;
        const local = frame - p.start;
        const s = spring({frame: local, fps, config: {damping: 9, stiffness: 160, mass: 0.9}});
        const rot = p.rot * (1 + (1 - s) * 2);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: p.x,
              top: p.y,
              background: p.bg,
              color: p.fg,
              border: '6px solid #141414',
              borderRadius: 22,
              boxShadow: '12px 12px 0 #141414',
              padding: '30px 48px',
              fontSize: p.size,
              fontWeight: 700,
              letterSpacing: 1,
              transform: `scale(${Math.max(0.001, s)}) rotate(${rot}deg)`,
            }}
          >
            {p.t}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};