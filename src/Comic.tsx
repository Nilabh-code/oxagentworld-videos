// Shared comic-style primitives (the locked 7+8 look) + sound kit.
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {CSSProperties, ReactNode} from 'react';
import {F, clamp} from './Brand';

export const HalftoneBg = ({color = '#f6f1e4', dot = 'rgba(0,0,0,0.13)', dotPx = 3, gap = 28, drift = false}: {color?: string; dot?: string; dotPx?: number; gap?: number; drift?: boolean}) => {
  const frame = useCurrentFrame();
  const s = drift ? (frame * 0.6) % gap : 0;
  return <AbsoluteFill style={{background: color, backgroundImage: `radial-gradient(circle, ${dot} ${dotPx}px, transparent ${dotPx + 0.5}px)`, backgroundSize: `${gap}px ${gap}px`, backgroundPosition: `${s}px ${s}px`}} />;
};

export type StickerState = {visible: boolean; local: number; scale: number; rotMul: number};

export const useSticker = (start: number, popDelay = 0): StickerState => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - start - popDelay;
  if (local <= 0) return {visible: false, local: 0, scale: 0.001, rotMul: 1};
  const s = spring({frame: local, fps, config: {damping: 9, stiffness: 160, mass: 0.9}});
  return {visible: true, local, scale: Math.max(0.001, s), rotMul: 1 + (1 - s) * 2};
};

export const ComicSticker = ({bg, fg, x, y, rot, st, shadow = '14px 14px 0 #141414', border = '6px solid #141414', style, children}: {
  bg: string;
  fg: string;
  x: string;
  y: string;
  rot: number;
  st: StickerState;
  shadow?: string;
  border?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) =>
  st.visible ? (
    <div style={{position: 'absolute', left: x, top: y, background: bg, color: fg, border, borderRadius: 22, boxShadow: shadow, padding: '34px 50px', fontFamily: F.display, transform: `scale(${st.scale}) rotate(${rot * st.rotMul}deg)`, ...style}}>
      {children}
    </div>
  ) : null;

export const CountNum = ({local, to, window = [14, 62], style}: {local: number; to: number; window?: [number, number]; style?: CSSProperties}) => {
  const p = interpolate(local, window, [0, 1], clamp);
  return <span style={{fontFamily: F.mono, fontWeight: 700, ...style}}>{Math.round(interpolate(p, [0, 1], [0, to]))}</span>;
};

export const ComicBar = ({local, color, window = [14, 62]}: {local: number; color: string; window?: [number, number]}) => {
  const w = interpolate(local, window, [0, 100], clamp);
  return (
    <div style={{height: 14, border: `3px solid ${color}`, borderRadius: 8, marginTop: 26, overflow: 'hidden'}}>
      <div style={{height: '100%', width: `${w}%`, background: color}} />
    </div>
  );
};

export const ComicSound = ({pops = [], ticks = [], ding, thud, whooshBefore = [], musicVolume = 0.5, music = 'music-c.mp3'}: {
  pops?: number[];
  ticks?: number[];
  ding?: number;
  thud?: number;
  whooshBefore?: number[];
  musicVolume?: number;
  music?: string;
}) => (
  <>
    <Audio src={staticFile(music)} volume={musicVolume} />
    {whooshBefore.map((f) => (
      <Sequence key={`w${f}`} from={Math.max(0, f - 10)} durationInFrames={13}>
        <Audio src={staticFile('whoosh.wav')} volume={0.55} />
      </Sequence>
    ))}
    {pops.map((f) => (
      <Sequence key={`p${f}`} from={f} durationInFrames={6}>
        <Audio src={staticFile('pop.wav')} volume={0.85} />
      </Sequence>
    ))}
    {ticks.map((f) => (
      <Sequence key={`t${f}`} from={f} durationInFrames={56}>
        <Audio src={staticFile('ticktrain.wav')} volume={0.5} />
      </Sequence>
    ))}
    {ding !== undefined && (
      <Sequence from={ding} durationInFrames={30}>
        <Audio src={staticFile('ding.wav')} volume={0.8} />
      </Sequence>
    )}
    {thud !== undefined && (
      <Sequence from={thud} durationInFrames={12}>
        <Audio src={staticFile('thud.wav')} volume={0.75} />
      </Sequence>
    )}
  </>
);