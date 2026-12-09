import {Composition} from 'remotion';
import {S01Kinetic} from './samples/S01-Kinetic';
import {S02Aurora} from './samples/S02-Aurora';
import {S03Terminal} from './samples/S03-Terminal';
import {S04Swiss} from './samples/S04-Swiss';
import {S05Depth} from './samples/S05-Depth';
import {S06Glass} from './samples/S06-Glass';
import {S07Stats} from './samples/S07-Stats';
import {S08Comic} from './samples/S08-Comic';
import {S09Cinema} from './samples/S09-Cinema';
import {S10Glitch} from './samples/S10-Glitch';
import {C01StatsComic} from './samples/C01-StatsComic';
import {C02StatsSwiss} from './samples/C02-StatsSwiss';
import {C03StatsSwissComic} from './samples/C03-StatsSwissComic';
import {V01Intro} from './samples/V01-Intro';
import {V02Stats} from './samples/V02-Stats';
import {V02StatsA, V02StatsB, V02StatsC, V02StatsD, V02StatsE} from './samples/V02-Stats';
import {V03DailyLoop} from './samples/V03-DailyLoop';
import {V04Roadmap} from './samples/V04-Roadmap';
import {V05Outro} from './samples/V05-Outro';
import {I01Qwen4} from './samples/I01-Qwen4';
import {I02Agrobot} from './samples/I02-Agrobot';
import {ArtexOneCommandFullScan} from './samples/Artex-One-Command-Full-Scan';

const D = 300; // 10s @ 30fps
const W = 1080;
const H = 1920;

export const RemotionRoot = () => (
  <>
    <Composition id="S01-Kinetic" component={S01Kinetic} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="S02-Aurora" component={S02Aurora} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="S03-Terminal" component={S03Terminal} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="S04-Swiss" component={S04Swiss} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="S05-Depth" component={S05Depth} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="S06-Glass" component={S06Glass} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="S07-Stats" component={S07Stats} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="S08-Comic" component={S08Comic} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="S09-Cinema" component={S09Cinema} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="S10-Glitch" component={S10Glitch} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="C01-StatsComic" component={C01StatsComic} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="C02-StatsSwiss" component={C02StatsSwiss} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="C03-StatsSwissComic" component={C03StatsSwissComic} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="V01-Intro" component={V01Intro} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="V02-Stats" component={V02Stats} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="V02A-Stats" component={V02StatsA} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="V02B-Stats" component={V02StatsB} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="V02C-Stats" component={V02StatsC} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="V02D-Stats" component={V02StatsD} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="V02E-Stats" component={V02StatsE} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="V03-DailyLoop" component={V03DailyLoop} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="V04-Roadmap" component={V04Roadmap} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="V05-Outro" component={V05Outro} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="I01-Qwen4" component={I01Qwen4} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="I02-Agrobot" component={I02Agrobot} durationInFrames={D} fps={30} width={W} height={H} />
    <Composition id="Artex-One-Command-Full-Scan" component={ArtexOneCommandFullScan} durationInFrames={D} fps={30} width={W} height={H} />
  </>
);