// S10 — glitch cyber: synthwave floor, RGB-split glitch text.
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, F, useFontsReady, clamp} from '../Brand';

const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const S10Glitch = () => {
  const frame = useCurrentFrame();
  useFontsReady();
  const gridY = (frame * 4) % 70;
  const gSeed = Math.floor(frame / 3);
  const glitchOn = hash(gSeed) > 0.72;
  const jx = glitchOn ? (hash(gSeed + 9) - 0.5) * 26 : 0;
  const title = 'NIGHT BUILD MODE';
  const sub = '@OxAgentworld';
  const titleIn = interpolate(frame, [10, 40], [0, 1], clamp);
  const subIn = interpolate(frame, [120, 150], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #07070f 0%, #0d0a1a 55%, #1a0f22 100%)', fontFamily: F.display, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: '50%', top: '38%', marginLeft: -190, marginTop: -190, width: 380, height: 380, borderRadius: '50%', background: `linear-gradient(180deg, ${C.accent} 0%, ${C.purple} 100%)`, opacity: 0.5, filter: 'blur(2px)'}} />
      <div style={{position: 'absolute', bottom: 0, left: '-25%', right: '-25%', height: '46%', transform: 'perspective(420px) rotateX(58deg)', transformOrigin: 'top center', backgroundImage: 'repeating-linear-gradient(0deg, rgba(34,211,238,0.55) 0px, rgba(34,211,238,0.55) 2px, transparent 2px, transparent 68px), repeating-linear-gradient(90deg, rgba(167,139,250,0.45) 0px, rgba(167,139,250,0.45) 2px, transparent 2px, transparent 68px)', backgroundPosition: `0px ${gridY}px`, maskImage: 'linear-gradient(to bottom, transparent 0%, black 35%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 35%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: '54%', height: 4, background: `linear-gradient(90deg, transparent, ${C.cyan}, transparent)`, opacity: 0.7}} />
      <div style={{position: 'absolute', top: '15%', left: 0, right: 0, textAlign: 'center', opacity: titleIn}}>
        <div style={{position: 'relative', display: 'inline-block'}}>
          {glitchOn && (
            <>
              <div style={{position: 'absolute', inset: 0, color: C.red, transform: `translate(${-jx}px, ${jx * 0.3}px)`, clipPath: 'inset(10% 0 55% 0)', opacity: 0.9}}>{title}</div>
              <div style={{position: 'absolute', inset: 0, color: C.cyan, transform: `translate(${jx}px, ${-jx * 0.3}px)`, clipPath: 'inset(60% 0 8% 0)', opacity: 0.9}}>{title}</div>
            </>
          )}
          <div style={{position: 'relative', color: C.white, fontSize: 94, fontWeight: 700, letterSpacing: 4, textShadow: `0 0 30px ${C.purple}88`}}>{title}</div>
        </div>
      </div>
      <div style={{position: 'absolute', top: '30%', left: 0, right: 0, textAlign: 'center', opacity: subIn}}>
        <div style={{display: 'inline-block', border: `2px solid ${C.cyan}`, color: C.cyan, fontSize: 44, fontWeight: 700, padding: '18px 44px', borderRadius: 12, boxShadow: `0 0 24px ${C.cyan}55`, textShadow: `0 0 14px ${C.cyan}`}}>{sub}</div>
      </div>
      <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.3) 0px, rgba(0,0,0,0.3) 2px, transparent 2px, transparent 5px)', opacity: 0.4, pointerEvents: 'none'}} />
      <AbsoluteFill style={{background: '#000', opacity: hash(frame) > 0.94 ? 0.12 : 0, pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};