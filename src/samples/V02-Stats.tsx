// V02 — the liked 7+8 stats video, now with sound. A-E = music candidates.
import {AbsoluteFill} from 'remotion';
import {ComicBar, ComicSound, ComicSticker, CountNum, HalftoneBg, useSticker} from '../Comic';

const PANELS = [
  {target: 10, label: 'COMMITS A DAY', bg: '#ffd93b', fg: '#141414', rot: -3, start: 12, x: '6%', y: '11%'},
  {target: 3, label: 'CLIPS A DAY', bg: '#7de3f4', fg: '#141414', rot: 2.5, start: 82, x: '15%', y: '39%'},
  {target: 1, label: 'FINE-TUNE A WEEK', bg: '#ff7a18', fg: '#ffffff', rot: -2, start: 152, x: '9%', y: '65%'},
];

const V02Base = (music: string) => () => {
  const sts = PANELS.map((p) => useSticker(p.start));
  const end = useSticker(222);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <HalftoneBg />
      {PANELS.map((p, i) => (
        <ComicSticker key={i} bg={p.bg} fg={p.fg} x={p.x} y={p.y} rot={p.rot} st={sts[i]}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 34}}>
            <CountNum local={sts[i].local} to={p.target} style={{fontSize: 150, minWidth: 170, lineHeight: 1}} />
            <div style={{fontWeight: 800, fontSize: 42, letterSpacing: 1}}>{p.label}</div>
          </div>
          <ComicBar local={sts[i].local} color={p.fg} />
        </ComicSticker>
      ))}
      <ComicSticker bg="#141414" fg="#ffffff" x="16%" y="85%" rot={3} st={end} style={{fontSize: 44, fontWeight: 800, letterSpacing: 2}}>
        @OXAGENTWORLD. +AURA.
      </ComicSticker>
      <ComicSound music={music} pops={[12, 82, 152, 222]} ticks={[26, 96, 166]} whooshBefore={[12, 82, 152]} ding={222} thud={222} />
    </AbsoluteFill>
  );
};

export const V02Stats = V02Base('music-c.mp3');
export const V02StatsA = V02Base('music-a.mp3');
export const V02StatsB = V02Base('music-b.mp3');
export const V02StatsC = V02Base('music-c.mp3');
export const V02StatsD = V02Base('music-d.mp3');
export const V02StatsE = V02Base('music-e.mp3');