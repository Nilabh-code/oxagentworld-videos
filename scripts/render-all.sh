#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
for pair in \
  "S01-Kinetic s01-kinetic-typography" \
  "S02-Aurora s02-aurora-glass" \
  "S03-Terminal s03-terminal" \
  "S04-Swiss s04-swiss-blocks" \
  "S05-Depth s05-depth-particles" \
  "S06-Glass s06-glass-calm" \
  "S07-Stats s07-stat-reveal" \
  "S08-Comic s08-comic-panels" \
  "S09-Cinema s09-cinematic" \
  "S10-Glitch s10-glitch-cyber"
do
  set -- $pair
  echo "=== rendering $1 -> out/$2.mp4"
  npx remotion render "$1" "out/$2.mp4" --log=error
done
echo ALL_SAMPLES_DONE