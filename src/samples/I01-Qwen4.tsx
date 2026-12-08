// I01 — INFO SERIES #1: Qwen4-35B-A3B, fast cuts + comment CTA.
import {AbsoluteFill} from 'remotion';
import type {ReactNode} from 'react';
import {ComicSound, ComicSticker, HalftoneBg, useSticker} from '../Comic';

const Sub = ({children}: {children: ReactNode}) => (
  <div style={{fontFamily: "'JetBrains Mono', monospace", fontSize: 26, opacity: 0.72, marginTop: 10, letterSpacing: 1}}>{children}</div>
);

export const I01Qwen4 = () => {
  const meet = useSticker(6);
  const moe = useSticker(44);
  const speed = useSticker(82);
  const cta = useSticker(118);
  // facts fade out as the CTA slams in
  const factOut = cta.local <= 0 ? 1 : Math.max(0, 1 - cta.local / 12);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <HalftoneBg />
      <div style={{opacity: factOut}}>
        <ComicSticker bg="#ffd93b" fg="#141414" x="8%" y="12%" rot={-3} st={meet}>
          <div style={{fontWeight: 800, fontSize: 56, letterSpacing: 1}}>MEET QWEN4</div>
          <Sub>35B-A3B · runs on my pc</Sub>
        </ComicSticker>
        <ComicSticker bg="#7de3f4" fg="#141414" x="6%" y="34%" rot={2.5} st={moe}>
          <div style={{fontWeight: 800, fontSize: 42}}>35B TOTAL. 3B ACTIVE.</div>
          <Sub>mixture of experts — only 3B fires per token</Sub>
        </ComicSticker>
        <ComicSticker bg="#ff7a18" fg="#ffffff" x="10%" y="56%" rot={-2} st={speed}>
          <div style={{fontWeight: 800, fontSize: 56}}>~300 TOK/S</div>
          <Sub>16GB vram · local · free · no cloud</Sub>
        </ComicSticker>
      </div>
      <ComicSticker bg="#fdf8ec" fg="#141414" x="10%" y="34%" rot={-2} st={cta} style={{padding: '44px 56px', boxShadow: '16px 16px 0 #141414'}}>
        <div style={{fontWeight: 800, fontSize: 60, letterSpacing: 1}}>COMMENT QWEN4</div>
        <Sub>config + TPS · full breakdown</Sub>
        <div style={{fontFamily: "'JetBrains Mono', monospace", fontSize: 24, opacity: 0.6, marginTop: 14}}>@OXAGENTWORLD. +AURA.</div>
      </ComicSticker>
      <ComicSound pops={[6, 44, 82, 118]} whooshBefore={[6, 44, 82]} ding={118} thud={118} />
    </AbsoluteFill>
  );
};