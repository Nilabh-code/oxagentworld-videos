// S02 — aurora gradient blobs + frosted glass cards.
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {CSSProperties} from 'react';
import {C, F, useFontsReady, clamp} from '../Brand';

const BLOBS = [
  {color: '#ff7a18', x: 24, y: 28, r: 44, sx: 0.8, sy: 1.2, o: 0.5},
  {color: '#22d3ee', x: 78, y: 24, r: 38, sx: 1.3, sy: 0.7, o: 0.4},
  {color: '#a78bfa', x: 52, y: 80, r: 50, sx: 0.9, sy: 1.5, o: 0.45},
  {color: '#ff4d6d', x: 10, y: 66, r: 34, sx: 1.1, sy: 0.9, o: 0.32},
];

type Card = {t: string; sub?: string; start: number; kind: 'title' | 'stat' | 'pill'};
const CARDS: Card[] = [
  {t: 'the daily loop', sub: 'oxagentworld', start: 25, kind: 'title'},
  {t: '10 commits / day', start: 85, kind: 'stat'},
  {t: '3 clips / day', start: 135, kind: 'stat'},
  {t: '1 fine-tune / week', start: 185, kind: 'stat'},
  {t: '@OxAgentworld', start: 235, kind: 'pill'},
];

export const S02Aurora = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  useFontsReady();
  const glass: CSSProperties = {
    background: 'rgba(255,255,255,0.07)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(255,255,255,0.14)',
    borderRadius: 30,
    boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
  };
  return (
    <AbsoluteFill style={{background: '#0b0b14', fontFamily: F.body, overflow: 'hidden'}}>
      {BLOBS.map((b, i) => {
        const dx = Math.sin((frame / 45) * b.sx + i * 1.7) * 5;
        const dy = Math.cos((frame / 55) * b.sy + i * 2.3) * 4;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${b.x + dx}%`,
              top: `${b.y + dy}%`,
              width: `${b.r * 2}%`,
              aspectRatio: '1 / 1',
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              background: `radial-gradient(circle, ${b.color} 0%, transparent 66%)`,
              opacity: b.o,
              filter: 'blur(28px)',
            }}
          />
        );
      })}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 28, padding: '0 70px'}}>
        {CARDS.map((c, i) => {
          if (frame < c.start) return null;
          const local = frame - c.start;
          const s = spring({frame: local, fps, config: {damping: 200, stiffness: 110}});
          const y = interpolate(s, [0, 1], [70, 0]);
          const op = interpolate(local, [0, 14], [0, 1], clamp);
          if (c.kind === 'title') {
            return (
              <div key={i} style={{...glass, padding: '46px 70px', textAlign: 'center', transform: `translateY(${y}px)`, opacity: op}}>
                <div style={{color: C.white, fontSize: 74, fontWeight: 800, letterSpacing: -1}}>{c.t}</div>
                <div style={{color: C.dim, fontSize: 32, fontWeight: 500, marginTop: 12, letterSpacing: 6}}>{(c.sub || '').toUpperCase()}</div>
              </div>
            );
          }
          if (c.kind === 'pill') {
            return (
              <div key={i} style={{background: C.accent, color: '#161616', fontSize: 44, fontWeight: 800, padding: '26px 54px', borderRadius: 999, transform: `translateY(${y}px)`, opacity: op, boxShadow: '0 18px 50px rgba(255,122,24,0.4)'}}>
                {c.t}
              </div>
            );
          }
          return (
            <div key={i} style={{...glass, padding: '30px 52px', transform: `translateY(${y}px)`, opacity: op}}>
              <div style={{color: C.white, fontSize: 46, fontWeight: 600}}>{c.t}</div>
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};