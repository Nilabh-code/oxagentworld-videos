// S01 — kinetic typography: words slam in on the beat.
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F, useFontsReady, clamp} from '../Brand';

const WORDS = [
  {text: 'DAY 1.', start: 0, end: 52, color: C.white, size: 150},
  {text: 'OXAGENTWORLD', start: 52, end: 112, color: C.accent, size: 106},
  {text: '10 COMMITS A DAY.', start: 112, end: 162, color: C.white, size: 90},
  {text: '3 CLIPS A DAY.', start: 162, end: 212, color: C.cyan, size: 100},
  {text: '1 FINE-TUNE A WEEK.', start: 212, end: 260, color: C.white, size: 82},
  {text: '@OXAGENTWORLD', start: 260, end: 300, color: C.accent, size: 92},
];

export const S01Kinetic = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  useFontsReady();
  return (
    <AbsoluteFill style={{background: C.ink, fontFamily: F.display, overflow: 'hidden'}}>
      {WORDS.map((w, i) => {
        if (frame < w.start || frame >= w.end) return null;
        const local = frame - w.start;
        const s = spring({frame: local, fps, config: {damping: 200, stiffness: 170}});
        const scale = interpolate(s, [0, 1], [2.4, 1]);
        const op = interpolate(local, [0, 5], [0, 1], clamp);
        const flash = interpolate(local, [0, 2, 7], [0.85, 0.2, 0], clamp);
        const rot = interpolate(s, [0, 1], [i % 2 ? 3 : -3, 0]);
        return (
          <AbsoluteFill key={i} style={{alignItems: 'center', justifyContent: 'center'}}>
            <div
              style={{
                color: w.color,
                fontSize: w.size,
                fontWeight: 700,
                letterSpacing: -3,
                textAlign: 'center',
                padding: '0 50px',
                transform: `scale(${scale}) rotate(${rot}deg)`,
                opacity: op,
                textShadow: `0 0 60px ${w.color}44`,
              }}
            >
              {w.text}
            </div>
            <AbsoluteFill style={{background: '#ffffff', opacity: flash}} />
          </AbsoluteFill>
        );
      })}
      <div style={{position: 'absolute', bottom: 60, left: 90, right: 90, height: 6, background: '#ffffff18', borderRadius: 3}}>
        <div style={{height: '100%', width: `${(frame / durationInFrames) * 100}%`, background: C.accent, borderRadius: 3}} />
      </div>
    </AbsoluteFill>
  );
};