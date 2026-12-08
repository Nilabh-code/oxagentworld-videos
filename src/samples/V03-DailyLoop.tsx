// V03 — the daily loop explained, comic style, with sound.
import {AbsoluteFill} from 'remotion';
import type {ReactNode} from 'react';
import {ComicSound, ComicSticker, HalftoneBg, useSticker} from '../Comic';

const Sub = ({children}: {children: ReactNode}) => (
  <div style={{fontFamily: "'JetBrains Mono', monospace", fontSize: 26, opacity: 0.72, marginTop: 10, letterSpacing: 1}}>{children}</div>
);

export const V03DailyLoop = () => {
  const loop = useSticker(10);
  const render = useSticker(55);
  const pub = useSticker(100);
  const larp = useSticker(145);
  const ship = useSticker(190);
  const follow = useSticker(235);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <HalftoneBg />
      <ComicSticker bg="#ffd93b" fg="#141414" x="10%" y="13%" rot={-3} st={loop} style={{fontSize: 62, fontWeight: 800}}>THE DAILY LARP</ComicSticker>
      <ComicSticker bg="#7de3f4" fg="#141414" x="14%" y="28%" rot={2} st={render}>
        <div style={{fontSize: 48, fontWeight: 800}}>RENDER 3 CLIPS</div>
        <Sub>code → frames → mp4 · let's go</Sub>
      </ComicSticker>
      <ComicSticker bg="#ff7a18" fg="#ffffff" x="30%" y="42%" rot={-2.5} st={pub}>
        <div style={{fontSize: 48, fontWeight: 800}}>POST 3 / DAY</div>
        <Sub>youtube · x · everywhere</Sub>
      </ComicSticker>
      <ComicSticker bg="#fbbf24" fg="#141414" x="12%" y="56%" rot={3} st={larp}>
        <div style={{fontSize: 48, fontWeight: 800}}>LARP ON X</div>
        <Sub>2-3 tweets a day · no cap</Sub>
      </ComicSticker>
      <ComicSticker bg="#141414" fg="#ffffff" x="32%" y="70%" rot={-2} st={ship} style={{fontSize: 56, fontWeight: 800}}>SHIP IT. FR.</ComicSticker>
      <ComicSticker bg="#fdf8ec" fg="#141414" x="16%" y="84%" rot={2} st={follow} style={{fontSize: 44, fontWeight: 800}}>@OXAGENTWORLD</ComicSticker>
      <ComicSound pops={[10, 55, 100, 145, 190, 235]} whooshBefore={[10, 55, 100, 145, 190]} ding={235} />
    </AbsoluteFill>
  );
};