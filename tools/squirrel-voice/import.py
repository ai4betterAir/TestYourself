"""Import 40 reviewed squirrel prompts using the existing game recording player.

Use Python 3.9+ and ffmpeg. Pass the folder of approved MP3s as the argument.
Run without --apply to check the files before changing the site.
"""
import argparse
import hashlib
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
INDEX = ROOT / "js/acorn-narration.js"
PROMPTS = Path(__file__).with_name("prompts.json")
RATE = 24000


def ffmpeg(data, *options):
    result = subprocess.run(
        ["ffmpeg", "-v", "error", "-xerror", *options, "pipe:1"],
        input=data, stdout=subprocess.PIPE, check=True,
    )
    return result.stdout


def decode(data):
    return ffmpeg(data, "-f", "mp3", "-i", "pipe:0", "-ac", "1", "-ar", str(RATE), "-f", "s16le")


def expected_questions():
    for r in range(5):
        parts = 2 + r
        for n in range(3 + r, 7 + r):
            yield f"Pip stores {parts-1}/{parts} of {parts*n} acorns. How many does Pip store?"
            yield f"Pip and Dot share {(parts+1)*n} acorns in the ratio {parts} to 1. How many does Pip get?"


def build(directory):
    prompts = json.loads(PROMPTS.read_text(encoding="utf8"))
    if len(prompts) != 40 or {p["question"] for p in prompts} != set(expected_questions()):
        raise ValueError("Question list does not match all 40 game variants")
    prefix, raw = INDEX.read_text(encoding="utf8").split("window.acornNarration=", 1)
    mapping = json.loads(raw.strip().removesuffix(";"))
    files, seen = {}, set()
    for year in [5, 6]:
        track = bytearray()
        offsets = {}
        padding = bytes(2 * RATE // 5)
        for item in prompts:
            if not item["file"].startswith(f"year{year}-"):
                continue
            question = item["question"]
            if question not in mapping or question.startswith("Pip stores") != (year == 5):
                raise ValueError(question)
            path = directory / item["file"]
            pcm = decode(path.read_bytes())
            digest = hashlib.sha256(pcm).digest()
            duration = len(pcm) // 48  # 24 mono samples per ms, two bytes per sample
            if digest in seen or not 2000 <= duration <= 16000 or max(memoryview(pcm).cast("h")) < 500:
                raise ValueError(f"Duplicate, quiet or unexpected duration in {path}")
            seen.add(digest)
            track.extend(padding)
            offsets[question] = [len(track)//48 - 80, duration + 160]
            track.extend(pcm)
        if len(offsets) != 20:
            raise ValueError(f"Expected 20 recordings for Year {year}")
        track.extend(padding)
        audio = ffmpeg(track, "-f", "s16le", "-ar", str(RATE), "-ac", "1", "-i", "pipe:0",
                       "-codec:a", "libmp3lame", "-b:a", "96k", "-f", "mp3")
        if abs(len(decode(audio)) - len(track)) > 48 * 75:
            raise ValueError("Unexpected MP3 encoder delay")
        pack = f"squirrel-y{year}-" + hashlib.sha256(audio).hexdigest()[:12]
        files[ROOT / f"assets/game-voice/clear-{pack}.mp3"] = audio
        for question, timing in offsets.items():
            mapping[question] = [pack, *timing]
    body = ",\n".join(json.dumps(k, ensure_ascii=False) + ":" + json.dumps(v, separators=(",", ":"))
                        for k, v in mapping.items())
    index = prefix + "window.acornNarration={" + body + "};\n"
    files[INDEX] = index.encode()
    version = hashlib.sha256(index.encode()).hexdigest()[:12]
    for name in ["play-and-learn.html", "feed-the-squirrel.html"]:
        page = ROOT / name
        html, count = re.subn(r'js/acorn-narration\.js\?v=[\w-]+',
                              "js/acorn-narration.js?v=" + version, page.read_text(encoding="utf8"))
        if count != 1:
            raise ValueError(f"Unexpected narration script reference on {name}")
        files[page] = html.encode()
    return files


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    output = build(args.directory)
    for path, data in output.items():
        print(path.relative_to(ROOT), len(data))
        if args.apply:
            path.write_bytes(data)
