// I01 — INFO SERIES #1: Qwen4-35B-A3B in 10 seconds.
import {AbsoluteFill} from 'remotion';
import type {ReactNode} from 'react';
import {ComicSound, ComicSticker, HalftoneBg, useSticker} from '../Comic';

const Sub = ({children}: {children: ReactNode}) => (
  <div style={{fontFamily: "'JetBrains Mono', monospace", fontSize: 26, opacity: 0.72, marginTop: 10, letterSpacing: 1}}>{children}</div>
);

export const I01Qwen4 = () => {
  const meet = useSticker(12);
  const moe = useSticker(82);
  const speed = useSticker(152);
  const end = useSticker(222);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <HalftoneBg />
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
      <ComicSticker bg="#141414" fg="#ffffff" x="16%" y="80%" rot={3} st={end} style={{fontSize: 44, fontWeight: 800, letterSpacing: 2}}>
        @OXAGENTWORLD. +AURA.
      </ComicSticker>
      <ComicSound pops={[12, 82, 152, 222]} whooshBefore={[12, 82, 152]} ding={222} thud={222} />
    </AbsoluteFill>
  );
};