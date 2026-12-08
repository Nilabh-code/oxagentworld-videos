#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
npx remotion render V01-Intro out/v01-intro.mp4 --log=error
npx remotion render V02-Stats out/v02-stats.mp4 --log=error
npx remotion render V03-DailyLoop out/v03-daily-loop.mp4 --log=error
npx remotion render V04-Roadmap out/v04-roadmap.mp4 --log=error
npx remotion render V05-Outro out/v05-outro.mp4 --log=error
echo VIDEOS_DONE