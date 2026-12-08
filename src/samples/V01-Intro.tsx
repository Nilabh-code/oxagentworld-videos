// V01 — channel intro: comic sticker slams, with sound.
import {AbsoluteFill} from 'remotion';
import {ComicSound, ComicSticker, HalftoneBg, useSticker} from '../Comic';

export const V01Intro = () => {
  const day1 = useSticker(9);
  const brand = useSticker(60);
  const build = useSticker(120);
  const s1 = useSticker(180);
  const s2 = useSticker(196);
  const s3 = useSticker(212);
  const follow = useSticker(232);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <HalftoneBg />
      <ComicSticker bg="#ffd93b" fg="#141414" x="14%" y="15%" rot={-4} st={day1} style={{fontSize: 120, fontWeight: 800, letterSpacing: -2}}>DAY 1.</ComicSticker>
      <ComicSticker bg="#ff7a18" fg="#ffffff" x="6%" y="29%" rot={2.5} st={brand} style={{fontSize: 84, fontWeight: 800}}>OXAGENTWORLD</ComicSticker>
      <ComicSticker bg="#7de3f4" fg="#141414" x="8%" y="45%" rot={-2} st={build} style={{fontSize: 44, fontWeight: 800, letterSpacing: 2}}>BUILDING IN PUBLIC. NO CAP.</ComicSticker>
      <ComicSticker bg="#141414" fg="#ffffff" x="10%" y="58%" rot={3} st={s1} style={{fontSize: 40, fontWeight: 700}}>10 COMMITS / DAY</ComicSticker>
      <ComicSticker bg="#4ade80" fg="#141414" x="38%" y="66%" rot={-3} st={s2} style={{fontSize: 40, fontWeight: 700}}>3 CLIPS / DAY</ComicSticker>
      <ComicSticker bg="#f87171" fg="#ffffff" x="14%" y="74%" rot={2} st={s3} style={{fontSize: 40, fontWeight: 700}}>1 FINE-TUNE / WEEK</ComicSticker>
      <ComicSticker bg="#fdf8ec" fg="#141414" x="12%" y="86%" rot={-2.5} st={follow} style={{fontSize: 34, fontWeight: 800}}>FOLLOW THE LARP · @OXAGENTWORLD</ComicSticker>
      <ComicSound pops={[9, 60, 120, 180, 196, 212, 232]} whooshBefore={[9, 60, 120, 232]} ding={232} thud={232} />
    </AbsoluteFill>
  );
};