# oxagentworld-videos

10 Remotion style samples for the OxAgentworld daily video channel.
Pick a direction → 3 clips a day ship from here.

All compositions: **1080x1920 vertical, 30fps, 10s** (Shorts-ready).

| id | style |
|---|---|
| S01-Kinetic | kinetic typography slams |
| S02-Aurora | aurora gradient blobs + glass cards |
| S03-Terminal | retro terminal build log |
| S04-Swiss | swiss/bauhaus color blocks |
| S05-Depth | particle depth + glowing brand |
| S06-Glass | calm glassmorphism |
| S07-Stats | stat counters + bars |
| S08-Comic | comic sticker panels |
| S09-Cinema | cinematic letterbox + grain |
| S10-Glitch | synthwave glitch cyber |

## render one
```sh
npx remotion render S03-Terminal out/s03.mp4
```

## render all
```sh
bash scripts/render-all.sh
```

Stack: Remotion 4 + React 19 + fontsource (Space Grotesk / Inter / JetBrains Mono / Syne).
Shared brand tokens + font-ready hook in `src/Brand.tsx`.