#!/usr/bin/env python3
"""OxAgentworld content pipeline — real backend.

Serves the board (index.html) + a JSON API over board.json (source of truth;
data.js is auto-mirrored for the static GitHub Pages copy). Clicking
APPROVE / PUSH / comment / add-idea in the UI fires a real request here.
approve + push spawn a REAL `hermes chat --oneshot` agent turn that does the
work (write composition → render → report back through the API → commit+push).

Run: ./start-server.sh   (or .venv/bin/python server.py)
Port: OXBOARD_PORT env, default 8345. Binds 0.0.0.0 (LAN + tailnet).
"""
from __future__ import annotations

import json
import os
import re
import shutil
import subprocess
import time
import unicodedata
from datetime import date
from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

HERE = Path(__file__).resolve().parent
REPO = HERE.parent
BOARD = HERE / "board.json"
DATAJS = HERE / "data.js"
TASKS = HERE / "tasks.json"
LOGS = HERE / "logs"
PORT = int(os.environ.get("OXBOARD_PORT", "8345"))
HERMES = shutil.which("hermes") or str(Path.home() / ".local" / "bin" / "hermes")

app = FastAPI(title="OxAgentworld pipeline board")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])
app.mount("/thumbs", StaticFiles(directory=str(HERE / "thumbs")), name="thumbs")
app.mount("/queue", StaticFiles(directory=str(REPO / "queue")), name="queue")
app.mount("/out", StaticFiles(directory=str(REPO / "out")), name="out")


# ---------------- state ----------------

def _read(path: Path, default):
    try:
        return json.loads(path.read_text())
    except Exception:
        return default


def _write(path: Path, obj) -> None:
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(obj, indent=2, ensure_ascii=False))
    tmp.replace(path)


def load_board():
    b = _read(BOARD, {"ideas": []})
    b.setdefault("ideas", [])
    return b


def save_board(b) -> None:
    b["updated"] = date.today().isoformat()
    _write(BOARD, b)
    # keep the static Pages mirror in sync
    DATAJS.write_text("window.DASH = " + json.dumps(b, indent=2, ensure_ascii=False) + ";\n")


def load_tasks():
    return _read(TASKS, [])


def save_tasks(t):
    _write(TASKS, t[-60:])


def find_idea(b, iid):
    return next((x for x in b["ideas"] if x.get("id") == iid), None)


def today_label():
    d = date.today()
    return f"{d:%b} {d.day}"


def video_url(it):
    """Resolve an idea's rendered mp4 for in-card playback: queue/ first (upload-ready), then out/."""
    f = it.get("file")
    if not f:
        return None
    if (REPO / "queue" / f).exists():
        return "queue/" + f
    if (REPO / "out" / f).exists():
        return "out/" + f
    return None


# ---------------- agent task spawning ----------------

def slugify(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    s = re.sub(r"[^a-zA-Z0-9]+", "-", s).strip("-").lower()
    return (s[:48] or "idea")


def comp_from_slug(slug: str) -> str:
    return "-".join(w.capitalize() for w in slug.split("-"))[:48]


RENDER_PROMPT = """OxAgentworld pipeline task — RENDER idea #{id}: "{title}" (pillar: {pillar}, {fmt}, due {due}).
Spec/notes: {notes}

Repo: /home/nilabh/oxagentworld-videos (branch main — commit AND push when done).
Read these skills first: oxagentworld-channel + remotion-video.

Do this, autonomously, no questions:
1. Write a NEW composition src/samples/{kebab}.tsx following the locked 7+8 stats-comic kit (src/Comic.tsx: HalftoneBg, useSticker, ComicSticker, CountNum, ComicBar, ComicSound; music bed = public/music-c.mp3 via ComicSound). {fmt}, 300 frames @30fps (10s) for SHORT.
2. Voice: genz slang (larp / no cap / fr / +aura). Content pillars ONLY: cyber security, AI models, automated pen testing. NO personal info, NO agrobot/robotics.
3. Register it in src/Root.tsx as <Composition id="{comp}" .../>.
4. Render: npx remotion render {comp} out/{file} --log=error
5. Extract 2 representative frames (ffmpeg -ss <t> -i out/{file} -frames:v 1 -vf scale=540:-2) into dashboard/thumbs/ as {thumbname} (overwrite ok). Also `cp out/{file} queue/` — queue/ is the upload-ready folder the YT picker shows.
6. Report back through the API:
   curl -s -X POST http://127.0.0.1:{port}/api/ideas/{id}/rendered -H 'Content-Type: application/json' -d '{{"thumb": "thumbs/{thumbname}", "file": "{file}"}}'
7. git add -A && git commit -m "pipeline: render #{id} — {title}" && git push origin main (if rejected: git pull --rebase && push). Verify the push landed.
You are done when the curl returned ok AND the push is verified."""

PUSH_PROMPT = """OxAgentworld pipeline task — PUSH rendered clip #{id}: "{title}" (queue/{file}).
Repo: /home/nilabh/oxagentworld-videos. Read skill oxagentworld-channel (YT upload recipe + X mechanics + exposure/pillar rules).

Do this, autonomously, no questions:
1. Publish on YouTube via the in-app browser pane (desktop_preview + drive_preview → https://studio.youtube.com, logged in as the channel). Full recipe in the skill: title + description you write (slang voice; desc ends with X: @OxAgentworld / GH: github.com/Nilabh-code / music: Okay - Ska (mixkit, free license)), 15 tags, language English (United States), category Science & Technology, not made for kids, comments on, PUBLIC, publish. If the pane is dead, revive per the skill (fresh open → populated elements → click; else Ctrl+Shift+L note in summary).
2. Post the X larp (@OxAgentworld): slang caption, attach the clip or the YT link. If x.com session is dead, note it in your summary instead of fighting it.
3. Report back through the API:
   curl -s -X POST http://127.0.0.1:{port}/api/ideas/{id}/done -H 'Content-Type: application/json' -d '{{"status": "pushed", "url": "<youtube url>", "views": "<views or 0>"}}'
4. git add -A && git commit -m "pipeline: push #{id} — {title}" && git push origin main (rebase if rejected).
You are done when the curl returned ok AND the push is verified."""


def spawn_task(kind: str, idea: dict):
    LOGS.mkdir(exist_ok=True)
    slug = slugify(idea["title"])
    comp = comp_from_slug(slug)
    file = f"{slug}.mp4"
    thumbname = f"{slug}.jpg"
    fmt = "LONG-FORM 1920x1080 horizontal" if idea.get("format") == "LONG" else "SHORT 1080x1920 vertical"
    if kind == "render":
        prompt = RENDER_PROMPT.format(
            id=idea["id"], title=idea["title"], pillar=idea.get("pillar", ""), fmt=fmt,
            due=idea.get("due", ""), notes=idea.get("notes", ""), kebab=slug,
            comp=comp, file=file, thumbname=thumbname, port=PORT)
    else:
        prompt = PUSH_PROMPT.format(
            id=idea["id"], title=idea["title"], file=idea.get("file", slug + ".mp4"), port=PORT)
    stamp = int(time.time())
    log = LOGS / f"{kind}-{idea['id']}-{stamp}.log"
    with open(log, "w") as fh:
        p = subprocess.Popen(
            [HERMES, "chat", "-q", prompt, "--oneshot", "--yolo", "--max-turns", "90"],
            stdout=fh, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL,
            cwd=str(REPO), start_new_session=True)
    t = {"id": f"{kind}-{idea['id']}-{stamp}", "idea_id": idea["id"], "kind": kind,
         "pid": p.pid, "log": str(log.relative_to(HERE)), "status": "running",
         "started": time.strftime("%Y-%m-%d %H:%M:%S"), "ended": None}
    tasks = load_tasks()
    tasks.append(t)
    save_tasks(tasks)
    return t


def pid_alive(pid) -> bool:
    try:
        stat = Path(f"/proc/{int(pid)}/stat").read_text()
        return stat.rsplit(")", 1)[1].split()[0] != "Z"
    except (OSError, ValueError, IndexError):
        return False


def refresh_tasks():
    tasks = load_tasks()
    changed = False
    for t in tasks:
        if t.get("status") == "running" and not pid_alive(t.get("pid")):
            t["status"] = "ended"
            t["ended"] = time.strftime("%Y-%m-%d %H:%M:%S")
            changed = True
    if changed:
        save_tasks(tasks)
    return tasks


# ---------------- api ----------------

@app.get("/")
def root():
    return FileResponse(HERE / "index.html")


@app.get("/api/board")
def api_board():
    refresh_tasks()
    b = load_board()
    for it in b["ideas"]:
        it["video"] = video_url(it)
    return JSONResponse(b)


@app.get("/api/tasks")
def api_tasks():
    tasks = refresh_tasks()
    out = []
    for t in list(tasks)[-24:][::-1]:
        tail = ""
        try:
            tail = "\n".join((HERE / t["log"]).read_text().splitlines()[-14:])
        except OSError:
            pass
        out.append({**t, "log_tail": tail})
    return JSONResponse(out)


@app.post("/api/ideas")
async def add_idea(request: Request):
    body = await request.json()
    title = (body.get("title") or "").strip()
    if not title:
        return JSONResponse({"ok": False, "error": "title required"}, status_code=400)
    b = load_board()
    nid = max([x.get("id", 0) for x in b["ideas"]] + [0]) + 1
    idea = {"id": nid, "title": title,
            "pillar": body.get("pillar", "CYBER"),
            "format": body.get("format", "SHORT"),
            "status": "idea",
            "due": body.get("due", ""),
            "notes": (body.get("notes") or "").strip(),
            "comments": []}
    b["ideas"].append(idea)
    save_board(b)
    return JSONResponse({"ok": True, "idea": idea})


@app.post("/api/ideas/{iid}/approve")
async def approve(iid: int):
    b = load_board()
    idea = find_idea(b, iid)
    if not idea:
        return JSONResponse({"ok": False, "error": "no idea"}, status_code=404)
    idea["status"] = "approved"
    save_board(b)
    t = spawn_task("render", idea)
    return JSONResponse({"ok": True, "task": t})


@app.post("/api/ideas/{iid}/push")
async def push(iid: int):
    b = load_board()
    idea = find_idea(b, iid)
    if not idea:
        return JSONResponse({"ok": False, "error": "no idea"}, status_code=404)
    t = spawn_task("push", idea)
    return JSONResponse({"ok": True, "task": t})


@app.post("/api/ideas/{iid}/drop")
async def drop(iid: int):
    b = load_board()
    idea = find_idea(b, iid)
    if not idea:
        return JSONResponse({"ok": False, "error": "no idea"}, status_code=404)
    idea["status"] = "dropped"
    save_board(b)
    return JSONResponse({"ok": True})


@app.post("/api/ideas/{iid}/comment")
async def comment(iid: int, request: Request):
    body = await request.json()
    text = (body.get("text") or "").strip()
    if not text:
        return JSONResponse({"ok": False, "error": "empty comment"}, status_code=400)
    b = load_board()
    idea = find_idea(b, iid)
    if not idea:
        return JSONResponse({"ok": False, "error": "no idea"}, status_code=404)
    idea.setdefault("comments", []).append({"by": body.get("by") or "nilabh", "date": today_label(), "text": text})
    save_board(b)
    return JSONResponse({"ok": True})


@app.post("/api/ideas/{iid}/rendered")
async def rendered(iid: int, request: Request):
    body = await request.json()
    b = load_board()
    idea = find_idea(b, iid)
    if not idea:
        return JSONResponse({"ok": False, "error": "no idea"}, status_code=404)
    idea["status"] = "rendered"
    idea["thumb"] = body.get("thumb") or idea.get("thumb")
    idea["file"] = body.get("file") or idea.get("file")
    idea.setdefault("comments", []).append(
        {"by": "bot", "date": today_label(),
         "text": f"rendered → {idea['file']} · thumb on card · your move: push or re-render"})
    save_board(b)
    return JSONResponse({"ok": True})


@app.post("/api/ideas/{iid}/done")
async def done(iid: int, request: Request):
    body = await request.json()
    b = load_board()
    idea = find_idea(b, iid)
    if not idea:
        return JSONResponse({"ok": False, "error": "no idea"}, status_code=404)
    idea["status"] = body.get("status", "pushed")
    if body.get("url"):
        idea["url"] = body["url"]
    if body.get("views"):
        idea["views"] = body["views"]
    if body.get("notes"):
        idea["notes"] = body["notes"]
    idea.setdefault("comments", []).append(
        {"by": "bot", "date": today_label(),
         "text": f"pushed → {idea.get('url', '?')} · board updated"})
    save_board(b)
    return JSONResponse({"ok": True})


if __name__ == "__main__":
    import uvicorn
    save_board(load_board())  # sync the data.js mirror at boot
    uvicorn.run(app, host="0.0.0.0", port=PORT)