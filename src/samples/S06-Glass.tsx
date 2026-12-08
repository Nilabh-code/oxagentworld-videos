// S06 — calm glassmorphism: floating frosted cards, slow drift.
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {CSSProperties} from 'react';
import {C, F, useFontsReady, clamp} from '../Brand';

export const S06Glass = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  useFontsReady();
  const glass: CSSProperties = {
    background: 'rgba(255,255,255,0.09)',
    backdropFilter: 'blur(30px)',
    WebkitBackdropFilter: 'blur(30px)',
    border: '1px solid rgba(255,255,255,0.16)',
    borderRadius: 36,
    boxShadow: '0 30px 80px rgba(0,0,0,0.35)',
  };
  const blob = (color: string, x: number, y: number, r: number, ph: number): CSSProperties => ({
    position: 'absolute',
    left: `${x + Math.sin(frame / 70 + ph) * 4}%`,
    top: `${y + Math.cos(frame / 85 + ph) * 3.5}%`,
    width: `${r * 2}%`,
    aspectRatio: '1 / 1',
    borderRadius: '50%',
    transform: 'translate(-50%, -50%)',
    background: `radial-gradient(circle, ${color} 0%, transparent 65%)`,
    opacity: 0.4,
    filter: 'blur(34px)',
  });
  const mainIn = spring({frame: Math.max(0, frame - 15), fps, config: {damping: 200, stiffness: 80}});
  const chip1 = spring({frame: Math.max(0, frame - 100), fps, config: {damping: 200, stiffness: 100}});
  const chip2 = spring({frame: Math.max(0, frame - 150), fps, config: {damping: 200, stiffness: 100}});
  const pillIn = spring({frame: Math.max(0, frame - 210), fps, config: {damping: 200, stiffness: 110}});
  const float = (ph: number) => Math.sin(frame / 40 + ph) * 10;
  return (
    <AbsoluteFill style={{background: '#0c0c16', fontFamily: F.body, overflow: 'hidden'}}>
      <div style={blob('#ff7a18', 30, 30, 42, 0)} />
      <div style={blob('#22d3ee', 75, 35, 38, 2)} />
      <div style={blob('#a78bfa', 45, 78, 46, 4)} />
      <div style={{position: 'absolute', left: '50%', top: '40%', transform: `translate(-50%, -50%) scale(${interpolate(mainIn, [0, 1], [0.86, 1])})`, opacity: interpolate(mainIn, [0, 0.4], [0, 1], clamp), ...glass, padding: '70px 100px', textAlign: 'center'}}>
        <div style={{color: C.white, fontSize: 88, fontWeight: 800, letterSpacing: -1}}>OxAgentworld</div>
        <div style={{color: 'rgba(255,255,255,0.65)', fontSize: 34, fontWeight: 500, marginTop: 20, letterSpacing: 4}}>A BUILD IN PUBLIC</div>
      </div>
      <div style={{position: 'absolute', left: 90, top: '22%', ...glass, padding: '28px 44px', transform: `translateY(${float(0)}px) scale(${interpolate(chip1, [0, 1], [0.8, 1])})`, opacity: interpolate(chip1, [0, 0.4], [0, 1], clamp)}}>
        <div style={{color: C.white, fontSize: 38, fontWeight: 600}}>3 clips / day</div>
      </div>
      <div style={{position: 'absolute', right: 90, top: '62%', ...glass, padding: '28px 44px', transform: `translateY(${float(2.2)}px) scale(${interpolate(chip2, [0, 1], [0.8, 1])})`, opacity: interpolate(chip2, [0, 0.4], [0, 1], clamp)}}>
        <div style={{color: C.white, fontSize: 38, fontWeight: 600}}>10 commits / day</div>
      </div>
      <div style={{position: 'absolute', left: '50%', bottom: 170, transform: `translateX(-50%) scale(${interpolate(pillIn, [0, 1], [0.8, 1])})`, opacity: interpolate(pillIn, [0, 0.4], [0, 1], clamp), background: C.white, color: '#141414', fontSize: 40, fontWeight: 800, padding: '26px 60px', borderRadius: 999}}>
        @OxAgentworld
      </div>
    </AbsoluteFill>
  );
};