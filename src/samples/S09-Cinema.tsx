// S09 — cinematic: letterbox, grain, slow zoom, light sweep.
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, F, useFontsReady, clamp} from '../Brand';

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

export const S09Cinema = () => {
  const frame = useCurrentFrame();
  useFontsReady();
  const zoom = interpolate(frame, [0, 300], [1, 1.1], clamp);
  const sweep = interpolate(frame, [70, 200], [-45, 145], clamp);
  const fadeIn = interpolate(frame, [0, 50], [0, 1], clamp);
  const fadeOut = interpolate(frame, [252, 296], [1, 0], clamp);
  const op = Math.min(fadeIn, fadeOut);
  return (
    <AbsoluteFill style={{background: '#0b0b10', fontFamily: F.body, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, alignItems: 'center', justifyContent: 'center', opacity: op}}>
        <div style={{width: 240, height: 2, background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`, marginBottom: 60}} />
        <div style={{color: C.white, fontSize: 86, fontWeight: 400, letterSpacing: 22, textIndent: 22}}>OXAGENTWORLD</div>
        <div style={{color: 'rgba(255,255,255,0.55)', fontSize: 30, fontWeight: 400, letterSpacing: 10, marginTop: 44}}>A BUILD IN PUBLIC · DEC 2026</div>
        <div style={{width: 240, height: 2, background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`, marginTop: 60}} />
        <div style={{position: 'absolute', top: 0, bottom: 0, width: 300, left: `${sweep}%`, background: 'linear-gradient(100deg, transparent, rgba(255,255,255,0.07) 45%, rgba(255,255,255,0.12) 50%, rgba(255,255,255,0.07) 55%, transparent)', transform: 'skewX(-12deg)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{backgroundImage: GRAIN, opacity: 0.07, mixBlendMode: 'overlay', pointerEvents: 'none'}} />
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 150, background: '#000'}} />
      <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 150, background: '#000'}} />
    </AbsoluteFill>
  );
};