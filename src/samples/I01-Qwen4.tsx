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
  const n1 = useSticker(140);
  const n2 = useSticker(162);
  const n3 = useSticker(184);
  const n4 = useSticker(206);
  // facts fade out as the CTA slams in
  const factOut = cta.local <= 0 ? 1 : Math.max(0, 1 - cta.local / 12);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <HalftoneBg drift />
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
      <ComicSticker bg="#4ade80" fg="#141414" x="14%" y="6%" rot={2} st={n1} style={{fontSize: 30, fontWeight: 800, padding: '20px 32px', boxShadow: '10px 10px 0 #141414'}}>NVFP4 QUANTIZED</ComicSticker>
      <ComicSticker bg="#f87171" fg="#ffffff" x="12%" y="60%" rot={-2} st={n2} style={{fontSize: 30, fontWeight: 800, padding: '20px 32px', boxShadow: '10px 10px 0 #141414'}}>BASALT ENGINE</ComicSticker>
      <ComicSticker bg="#ffd93b" fg="#141414" x="30%" y="71%" rot={2.5} st={n3} style={{fontSize: 30, fontWeight: 800, padding: '20px 32px', boxShadow: '10px 10px 0 #141414'}}>RTX 5060 Ti · 16GB</ComicSticker>
      <ComicSticker bg="#7de3f4" fg="#141414" x="12%" y="82%" rot={-1.5} st={n4} style={{fontSize: 30, fontWeight: 800, padding: '20px 32px', boxShadow: '10px 10px 0 #141414'}}>OC: 198W +350MHz</ComicSticker>
      <ComicSticker bg="#fdf8ec" fg="#141414" x="10%" y="34%" rot={-2} st={cta} style={{padding: '44px 56px', boxShadow: '16px 16px 0 #141414'}}>
        <div style={{fontWeight: 800, fontSize: 60, letterSpacing: 1}}>COMMENT QWEN4</div>
        <Sub>config + TPS · full breakdown</Sub>
        <div style={{fontFamily: "'JetBrains Mono', monospace", fontSize: 24, opacity: 0.6, marginTop: 14}}>@OXAGENTWORLD. +AURA.</div>
      </ComicSticker>
      <ComicSound pops={[6, 44, 82, 118, 140, 162, 184, 206]} whooshBefore={[6, 44, 82, 118]} ding={118} thud={118} />
    </AbsoluteFill>
  );
};