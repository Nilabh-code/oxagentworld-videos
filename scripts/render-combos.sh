#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
npx remotion render C01-StatsComic out/c01-stats-comic.mp4 --log=error
npx remotion render C02-StatsSwiss out/c02-stats-swiss.mp4 --log=error
npx remotion render C03-StatsSwissComic out/c03-stats-swiss-comic.mp4 --log=error
echo COMBOS_DONE