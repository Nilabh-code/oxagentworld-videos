#!/usr/bin/env python3
"""OxAgentworld board MCP — real-time board access for Hermes.

Proxies the board backend (http://127.0.0.1:8345); falls back to reading
board.json / tasks.json directly when the server is down. Register once:

  hermes mcp add oxboard \
      --command /home/nilabh/oxagentworld-videos/dashboard/.venv/bin/python \
      --args /home/nilabh/oxagentworld-videos/dashboard/mcp_board.py

Tools: board_summary, comments, tasks, approve, push, drop, comment, add_idea.
"""
from __future__ import annotations

import json
import os
import urllib.request
from collections import Counter
from pathlib import Path

from mcp.server.fastmcp import FastMCP

HERE = Path(__file__).resolve().parent
BOARD = HERE / "board.json"
TASKS = HERE / "tasks.json"
API = os.environ.get("OXBOARD_API", "http://127.0.0.1:8345")

mcp = FastMCP("oxboard")


def _http(method: str, path: str, body=None):
    req = urllib.request.Request(
        API + path, method=method,
        data=json.dumps(body).encode() if body is not None else None,
        headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=15) as r:
        return json.loads(r.read())


def get_board():
    try:
        return _http("GET", "/api/board"), True
    except Exception:
        return json.loads(BOARD.read_text()), False


def get_tasks():
    try:
        return _http("GET", "/api/tasks"), True
    except Exception:
        try:
            return json.loads(TASKS.read_text()), False
        except Exception:
            return [], False


def _idea(b, iid):
    return next((x for x in b.get("ideas", []) if x.get("id") == iid), None)


# ---------- plain cores (testable without the MCP runtime) ----------

def summary_text() -> str:
    b, live = get_board()
    ts, _ = get_tasks()
    out = [f"OXAGENTWORLD BOARD ({'live' if live else 'FILE FALLBACK - backend down'}) updated {b.get('updated', '?')}"]
    counts = Counter(x.get("status", "?") for x in b.get("ideas", []))
    out.append("columns: " + " | ".join(f"{k} {v}" for k, v in sorted(counts.items())))
    running = [t for t in ts if t.get("status") == "running"]
    if running:
        out.append("running agent tasks: " + ", ".join(f"{t.get('kind')} #{t.get('idea_id')}" for t in running))
    for x in b.get("ideas", []):
        cs = x.get("comments") or []
        last = f" | last comment ({cs[-1].get('by')}, {cs[-1].get('date')}): {cs[-1].get('text')}" if cs else ""
        out.append(f"#{x.get('id')} [{x.get('status')}] {x.get('pillar')}/{x.get('format')} due {x.get('due') or '-'} - {x.get('title')}{last}")
    return "\n".join(out)


def comments_text(idea_id=None) -> str:
    b, _ = get_board()
    rows = []
    for x in b.get("ideas", []):
        if idea_id is not None and x.get("id") != idea_id:
            continue
        for c in x.get("comments") or []:
            rows.append((c.get("date", ""), x.get("id"), c.get("by", "?"), c.get("text", "")))
    if not rows:
        return "no comments" + (f" on #{idea_id}" if idea_id else "")
    rows.sort(key=lambda r: r[0])
    return "\n".join(f"#{rid} ({by}, {date}): {text}" for date, rid, by, text in rows)


def tasks_text() -> str:
    ts, _ = get_tasks()
    if not ts:
        return "no tasks yet"
    lines = []
    for t in ts[::-1]:
        lines.append(f"{t.get('id')} | {t.get('kind')} #{t.get('idea_id')} | {t.get('status')} | {t.get('started')}")
        tail = (t.get("log_tail") or "").strip()
        if tail:
            lines.append("  log: " + tail[-300:].replace("\n", " / "))
    return "\n".join(lines)


def action(method: str, path: str, body=None) -> str:
    try:
        return json.dumps(_http(method, path, body))
    except Exception as e:
        return f"backend down ({e}) - run dashboard/start-server.sh"


# ---------- MCP tools ----------

@mcp.tool()
def board_summary() -> str:
    """Full OxAgentworld content pipeline board: column counts, every idea with status/due/pillar, latest comment per idea, and running agent tasks."""
    return summary_text()


@mcp.tool()
def comments(idea_id: int = 0) -> str:
    """Board comments (what Nilabh wrote on cards) - use to see his feedback in real time. Pass idea_id for one card, 0 for all."""
    return comments_text(idea_id or None)


@mcp.tool()
def tasks() -> str:
    """Agent task list (render/push spawns fired from board clicks) with status and log tails."""
    return tasks_text()


@mcp.tool()
def approve(idea_id: int) -> str:
    """Approve an idea on the board: status -> approved and a real render agent turn spawns."""
    return action("POST", f"/api/ideas/{idea_id}/approve")


@mcp.tool()
def push(idea_id: int) -> str:
    """Push a rendered clip: spawns a real agent turn that publishes to YouTube + X larp."""
    return action("POST", f"/api/ideas/{idea_id}/push")


@mcp.tool()
def drop(idea_id: int) -> str:
    """Drop an idea (the pillar rule bites): card moves to DROPPED."""
    return action("POST", f"/api/ideas/{idea_id}/drop")


@mcp.tool()
def comment(idea_id: int, text: str, by: str = "bot") -> str:
    """Write a comment on a card (sticks to the board for him to see)."""
    return action("POST", f"/api/ideas/{idea_id}/comment", {"text": text, "by": by})


@mcp.tool()
def add_idea(title: str, pillar: str = "CYBER", format: str = "SHORT", due: str = "", notes: str = "") -> str:
    """Add a new idea card. pillar: CYBER|AI|PEN|META. format: SHORT|LONG. due: YYYY-MM-DD."""
    return action("POST", "/api/ideas",
                  {"title": title, "pillar": pillar, "format": format, "due": due, "notes": notes})


if __name__ == "__main__":
    mcp.run()