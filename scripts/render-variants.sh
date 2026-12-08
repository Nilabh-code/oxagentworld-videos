#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
npx remotion render V02A-Stats out/v02-a-comical.mp4 --log=error
npx remotion render V02B-Stats out/v02-b-ukulele.mp4 --log=error
npx remotion render V02C-Stats out/v02-c-keeps smiling.mp4 --log=error
npx remotion render V02D-Stats out/v02-d-gummies.mp4 --log=error
npx remotion render V02E-Stats out/v02-e-monkeys.mp4 --log=error
echo VARIANTS_DONE