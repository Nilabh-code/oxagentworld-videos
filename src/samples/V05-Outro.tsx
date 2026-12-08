// V05 — outro: the plan recap + handles, comic style, with sound.
import {AbsoluteFill} from 'remotion';
import {ComicSound, ComicSticker, HalftoneBg, useSticker} from '../Comic';

export const V05Outro = () => {
  const plan = useSticker(10);
  const code = useSticker(60);
  const rend = useSticker(110);
  const post = useSticker(160);
  const big = useSticker(210);
  const handles = useSticker(250);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <HalftoneBg />
      <ComicSticker bg="#ffd93b" fg="#141414" x="12%" y="12%" rot={-3} st={plan} style={{fontSize: 58, fontWeight: 800}}>THAT'S THE PLAN</ComicSticker>
      <ComicSticker bg="#7de3f4" fg="#141414" x="16%" y="26%" rot={2} st={code} style={{fontSize: 48, fontWeight: 800}}>CODE EVERY DAY</ComicSticker>
      <ComicSticker bg="#ff7a18" fg="#ffffff" x="12%" y="40%" rot={-2.5} st={rend} style={{fontSize: 48, fontWeight: 800}}>RENDER EVERY DAY</ComicSticker>
      <ComicSticker bg="#4ade80" fg="#141414" x="12%" y="54%" rot={3} st={post} style={{fontSize: 48, fontWeight: 800}}>POST + LARP EVERY DAY</ComicSticker>
      <ComicSticker bg="#141414" fg="#ffffff" x="10%" y="68%" rot={-2} st={big} style={{fontSize: 56, fontWeight: 800}}>WITNESS THE LARP.</ComicSticker>
      <ComicSticker bg="#fdf8ec" fg="#141414" x="12%" y="82%" rot={2} st={handles} style={{padding: '30px 46px'}}>
        {['X · @OxAgentworld', 'YT · @OxAgentworld', 'GH · Nilabh-code'].map((h) => (
          <div key={h} style={{fontFamily: "'JetBrains Mono', monospace", fontSize: 30, lineHeight: 1.7, fontWeight: 600}}>{h}</div>
        ))}
      </ComicSticker>
      <ComicSound pops={[10, 60, 110, 160, 210, 250]} whooshBefore={[10, 60, 110, 160, 210]} ding={250} thud={210} />
    </AbsoluteFill>
  );
};