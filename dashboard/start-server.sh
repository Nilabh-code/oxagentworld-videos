#!/usr/bin/env bash
# OxAgentworld pipeline board — idempotent start.
set -u
cd "$(dirname "$0")"
PORT="${OXBOARD_PORT:-8345}"
if curl -s -o /dev/null "http://127.0.0.1:$PORT/api/board" 2>/dev/null; then
  echo "board already running on :$PORT"
  exit 0
fi
if [ ! -x .venv/bin/python ]; then
  echo "creating venv (uv, py3.13)…"
  uv venv --python 3.13 .venv >/dev/null
  uv pip install --python .venv/bin/python fastapi uvicorn >/dev/null
fi
mkdir -p logs
nohup .venv/bin/python server.py >> logs/server.log 2>&1 &
echo "started: http://127.0.0.1:$PORT (log: logs/server.log, pid $!)"