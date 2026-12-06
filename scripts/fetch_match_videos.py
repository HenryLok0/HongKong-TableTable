"""Index HKTTA YouTube descriptions that name both players and a timestamp.

Public channel metadata only. Match lines such as "蘇籽童 對 杜凱琹 00:02:46"
become card links that open the recording at that moment.
"""

from __future__ import annotations

import json
import re
import sys
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timedelta, timezone
from pathlib import Path

import yt_dlp

ROOT = Path(__file__).resolve().parents[1]
OUT_PATH = ROOT / "data" / "match_videos.json"
CHANNEL = "https://www.youtube.com/@hktta/videos"
HKT = timezone(timedelta(hours=8))
HAN_NAME = re.compile(r"^[\u3400-\u9fff]{2,5}$")
CLOCK = re.compile(r"(?<!\d)(\d{1,2}):(\d{2})(?::(\d{2}))?(?!\d)")
PAREN = re.compile(r"\([^)]*\)|（[^）]*）")
EVENT_WORD = (
    "決賽",
    "準決",
    "四強",
    "八強",
    "十六強",
    "冠軍",
    "亞軍",
    "季軍",
    "殿軍",
    "單打",
    "雙打",
    "混合",
    "男子",
    "女子",
    "甲組",
    "乙組",
    "丙組",
    "丁組",
    "戊組",
    "錄播",
    "直播",
    "賽事",
    "循環",
)
MAX_CLIPS = 8


def is_person(name: str) -> bool:
    if not HAN_NAME.fullmatch(name):
        return False
    if any(word in name for word in EVENT_WORD):
        return False
    if any(ch in name for ch in "組歲賽"):
        return False
    return True


def clock_seconds(line: str) -> int | None:
    match = CLOCK.search(line)
    if not match:
        return None
    first, second, third = match.groups()
    if third is None:
        return int(first) * 60 + int(second)
    return int(first) * 3600 + int(second) * 60 + int(third)


def side_names(text: str) -> list[str]:
    names: list[str] = []
    for token in reversed(text.split()):
        bits = [bit for bit in re.split(r"[／/]", token) if bit]
        if not bits or any(not is_person(bit) for bit in bits):
            if names:
                break
            continue
        names = bits + names
    return names


def parse_line(line: str) -> tuple[list[str], list[str], int | None] | None:
    if "對" not in line:
        return None
    seconds = clock_seconds(line)
    cleaned = PAREN.sub(" ", line)
    cleaned = CLOCK.sub(" ", cleaned)
    parts = [part.strip(" -\t") for part in cleaned.split("對")]
    parts = [part for part in parts if part]
    if len(parts) < 2:
        return None
    left = side_names(parts[0])
    right = side_names(parts[-1])
    if not left or not right:
        return None
    return left, right, seconds


def list_ids() -> list[str]:
    opts = {"extract_flat": "in_playlist", "quiet": True, "skip_download": True, "no_warnings": True}
    with yt_dlp.YoutubeDL(opts) as ydl:
        info = ydl.extract_info(CHANNEL, download=False)
    ids = []
    for entry in info.get("entries") or []:
        if entry and entry.get("id"):
            ids.append(entry["id"])
    return ids


def video_info(video_id: str) -> dict | None:
    opts = {"skip_download": True, "quiet": True, "no_warnings": True, "ignoreerrors": True}
    with yt_dlp.YoutubeDL(opts) as ydl:
        info = ydl.extract_info(f"https://www.youtube.com/watch?v={video_id}", download=False)
    if not info:
        return None
    return {
        "id": video_id,
        "title": info.get("title") or "",
        "date": info.get("upload_date") or "",
        "description": info.get("description") or "",
    }


def index_video(video: dict) -> list[tuple[str, dict]]:
    rows = []
    seen = set()
    for raw in (video.get("description") or "").splitlines():
        parsed = parse_line(raw.strip())
        if not parsed:
            continue
        left, right, seconds = parsed
        for name in left:
            key = (name, video["id"], seconds, "、".join(right))
            if key in seen:
                continue
            seen.add(key)
            rows.append((name, clip(video, "、".join(right), seconds)))
        for name in right:
            key = (name, video["id"], seconds, "、".join(left))
            if key in seen:
                continue
            seen.add(key)
            rows.append((name, clip(video, "、".join(left), seconds)))
    return rows


def clip(video: dict, opponent: str, seconds: int | None) -> dict:
    item = {
        "id": video["id"],
        "title": video["title"],
        "date": video["date"],
        "opp": opponent,
    }
    if seconds is not None:
        item["t"] = seconds
    return item


def main() -> None:
    ids = list_ids()
    print(f"videos {len(ids)}", flush=True)
    players: dict[str, list[dict]] = defaultdict(list)
    done = 0
    with ThreadPoolExecutor(max_workers=6) as pool:
        futures = [pool.submit(video_info, video_id) for video_id in ids]
        for future in as_completed(futures):
            done += 1
            if done % 20 == 0:
                print(f"fetched {done}/{len(ids)}", flush=True)
            video = future.result()
            if not video:
                continue
            for name, item in index_video(video):
                players[name].append(item)
    for name, clips in players.items():
        clips.sort(key=lambda item: (item.get("date") or "", item.get("t") or 0), reverse=True)
        del clips[MAX_CLIPS:]
    payload = {
        "updated": datetime.now(HKT).strftime("%Y-%m-%d %H:%M"),
        "channel": "https://www.youtube.com/@hktta",
        "players": dict(sorted(players.items())),
    }
    OUT_PATH.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"players {len(players)} bytes {OUT_PATH.stat().st_size}")
    for name in ("陳顥樺", "黎騏豪", "龐雅尤", "駱俊亨"):
        print(name, json.dumps(players.get(name, []), ensure_ascii=False)[:500])


if __name__ == "__main__":
    sys.exit(main())
