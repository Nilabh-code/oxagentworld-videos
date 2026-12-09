// V04 — roadmap: what ships next, comic style, with sound.
// PILLARS (binding rule, Dec 9): cyber security · AI models · automated pen testing. Nothing else on this channel.
import {AbsoluteFill} from 'remotion';
import type {ReactNode} from 'react';
import {ComicSound, ComicSticker, HalftoneBg, useSticker} from '../Comic';

const Sub = ({children}: {children: ReactNode}) => (
  <div style={{fontFamily: "'JetBrains Mono', monospace", fontSize: 26, opacity: 0.72, marginTop: 10, letterSpacing: 1}}>{children}</div>
);

export const V04Roadmap = () => {
  const next = useSticker(10);
  const ft = useSticker(50);
  const rb = useSticker(95);
  const gm = useSticker(140);
  const watch = useSticker(185);
  const follow = useSticker(235);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <HalftoneBg />
      <ComicSticker bg="#ffd93b" fg="#141414" x="14%" y="13%" rot={-3} st={next} style={{fontSize: 60, fontWeight: 800}}>NEXT UP. NO CAP.</ComicSticker>
      <ComicSticker bg="#7de3f4" fg="#141414" x="10%" y="28%" rot={2} st={ft}>
        <div style={{fontSize: 46, fontWeight: 800}}>AUTO PEN TESTS</div>
        <Sub>artex · run a command, get a scan</Sub>
      </ComicSticker>
      <ComicSticker bg="#ff7a18" fg="#ffffff" x="26%" y="42%" rot={-2.5} st={rb}>
        <div style={{fontSize: 48, fontWeight: 800}}>AI MODELS</div>
        <Sub>qwen4 · fine-tunes weekly</Sub>
      </ComicSticker>
      <ComicSticker bg="#4ade80" fg="#141414" x="12%" y="56%" rot={3} st={gm}>
        <div style={{fontSize: 46, fontWeight: 800}}>CYBER SEC</div>
        <Sub>semgrep + bug bounties</Sub>
      </ComicSticker>
      <ComicSticker bg="#141414" fg="#ffffff" x="16%" y="70%" rot={-2} st={watch} style={{fontSize: 42, fontWeight: 800}}>YOU WATCH. WE SHIP.</ComicSticker>
      <ComicSticker bg="#fdf8ec" fg="#141414" x="18%" y="84%" rot={2.5} st={follow} style={{fontSize: 44, fontWeight: 800}}>@OXAGENTWORLD</ComicSticker>
      <ComicSound pops={[10, 50, 95, 140, 185, 235]} whooshBefore={[10, 50, 95, 140]} ding={235} />
    </AbsoluteFill>
  );
};