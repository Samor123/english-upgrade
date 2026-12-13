#!/usr/bin/env python3
"""Bump the shell VERSION and every cache-busting ?v= URL in lockstep.

Single-source rule: sw.js ``var VERSION`` is the source of truth. Every
icon URL carrying ``?v=`` (the PRECACHE list in sw.js, ``src`` values in
manifest.webmanifest, ``href`` values in index.html) must string-equal it.
This script is the only writer: it computes the next VERSION from the UTC
date and rewrites the VERSION literal plus each discovered ``?v=`` value,
nothing else.

Standard library only. Run from anywhere::

    python scripts/bump_version.py
    python scripts/bump_version.py --check

Date rule (UTC, format YYYY-MM-DD): the first bump of a UTC day is the
bare date. A bare date whose lineage is already taken (the current
``var VERSION`` or any current ``?v=`` equals it or starts with it plus
``.N``) advances to ``YYYY-MM-DD.N`` with N one past the highest taken
suffix, so the version always moves forward within the day. Rerunning when
the files already equal the computed VERSION writes nothing (exit 0,
print VERSION). ``--check`` verifies without writing (exit 0 when every
discovered ``?v=`` equals ``var VERSION``, nonzero otherwise).
"""

from __future__ import annotations

import os
import re
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SW_PATH = ROOT / "sw.js"
MANIFEST_PATH = ROOT / "manifest.webmanifest"
INDEX_PATH = ROOT / "index.html"

VERSION_RE = re.compile(r'var VERSION = "([^"]+)"')
PRECACHE_RE = re.compile(r"var PRECACHE = \[(.*?)\];", re.S)
SRC_RE = re.compile(r'"src"\s*:\s*"([^"]+)"')
HREF_RE = re.compile(r'href\s*=\s*"([^"]+)"')
ASSET_RE = re.compile(r'"\./([^"]*)"')

USAGE = "usage: python scripts/bump_version.py [--check]"


def read_text(path: Path) -> str:
    """Read raw bytes and decode as UTF-8, preserving line endings exactly."""
    return path.read_bytes().decode("utf-8")


def discover(sw_text: str, manifest_text: str, index_text: str) -> tuple[str, list[tuple[str, str]]]:
    """Return (current VERSION, [(location, ?v= value), ...]).

    Shared definition with scripts/validate.py: icon URLs are every value
    carrying ``?v=`` found in (a) the PRECACHE list in sw.js, (b) ``src``
    values in manifest.webmanifest, (c) ``href`` values in index.html.
    Value is the substring after ``?v=`` up to the closing quote.
    """
    versions = VERSION_RE.findall(sw_text)
    if len(versions) != 1:
        raise ValueError("sw.js must declare exactly one var VERSION")
    current = versions[0]
    found: list[tuple[str, str]] = []
    precache = PRECACHE_RE.search(sw_text)
    if precache is not None:
        for rel in ASSET_RE.findall(precache.group(1)):
            if "?v=" in rel:
                found.append(("sw.js PRECACHE " + rel.split("?", 1)[0], rel.split("?v=", 1)[1]))
    for src in SRC_RE.findall(manifest_text):
        if "?v=" in src:
            found.append(("manifest.webmanifest src " + src.split("?", 1)[0], src.split("?v=", 1)[1]))
    for href in HREF_RE.findall(index_text):
        if "?v=" in href:
            found.append(("index.html href " + href.split("?", 1)[0], href.split("?v=", 1)[1]))
    return current, found


def compute_new(today: str, current: str, values: list[str]) -> str:
    """Compute the next VERSION for ``today`` given existing versions."""
    existing = set([current] + values)
    lineage = [v for v in existing if v == today or v.startswith(today + ".")]
    if not lineage:
        return today
    highest = 0
    for v in lineage:
        if v == today:
            highest = max(highest, 0)
        else:
            suffix = v[len(today) + 1 :]
            if suffix.isdigit():
                highest = max(highest, int(suffix))
    candidate_n = highest + 1
    candidate = f"{today}.{candidate_n}"
    while candidate in existing:
        candidate_n += 1
        candidate = f"{today}.{candidate_n}"
    return candidate


def rewrite_sw(text: str, new: str) -> str:
    """Replace the VERSION literal and each PRECACHE ?v= value."""
    updated, count = VERSION_RE.subn(f'var VERSION = "{new}"', text, count=1)
    if count != 1:
        raise ValueError("sw.js VERSION replacement failed")
    match = PRECACHE_RE.search(updated)
    if match is None:
        raise ValueError("sw.js PRECACHE block not found")
    block = match.group(1)
    new_block = re.sub(r"(\?v=)[^\"]+", r"\g<1>" + new, block)
    return updated[: match.start(1)] + new_block + updated[match.end(1) :]


def rewrite_manifest(text: str, new: str) -> str:
    """Replace each manifest icon src ?v= value (src scope only)."""
    return re.sub(r'("src"\s*:\s*"[^"]*?\?v=)[^"]+', r"\g<1>" + new, text)


def rewrite_index(text: str, new: str) -> str:
    """Replace each index.html icon href ?v= value (href scope only)."""
    return re.sub(r'(href\s*=\s*"[^"]*?\?v=)[^"]+', r"\g<1>" + new, text)


def atomic_write(path: Path, text: str) -> None:
    """Write text atomically, preserving UTF-8 and original line endings."""
    data = text.encode("utf-8")
    fd, tmp = tempfile.mkstemp(dir=str(path.parent), prefix=path.name + ".tmp")
    try:
        with os.fdopen(fd, "wb") as handle:
            handle.write(data)
        os.replace(tmp, path)
    except BaseException:
        try:
            os.unlink(tmp)
        except OSError:
            pass
        raise


def main(argv: list[str]) -> int:
    check_only = False
    if len(argv) == 2 and argv[1] == "--check":
        check_only = True
    elif len(argv) != 1:
        print(USAGE, file=sys.stderr)
        return 2
    try:
        sw_text = read_text(SW_PATH)
        manifest_text = read_text(MANIFEST_PATH)
        index_text = read_text(INDEX_PATH)
        current, found = discover(sw_text, manifest_text, index_text)
    except (OSError, ValueError) as exc:
        print(f"bump_version: {exc}", file=sys.stderr)
        return 1
    if check_only:
        if not found:
            print("bump_version --check: no versioned icon URLs discovered", file=sys.stderr)
            return 1
        bad = [(loc, val) for loc, val in found if val != current]
        if bad:
            for loc, val in bad:
                print(f"bump_version --check: {loc} has ?v={val}, expected ?v={current}", file=sys.stderr)
            return 1
        print(current)
        return 0
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    new = compute_new(today, current, [val for _, val in found])
    if current == new and found and all(val == new for _, val in found):
        print(new)
        return 0
    try:
        new_sw = rewrite_sw(sw_text, new)
        new_manifest = rewrite_manifest(manifest_text, new)
        new_index = rewrite_index(index_text, new)
    except ValueError as exc:
        print(f"bump_version: {exc}", file=sys.stderr)
        return 1
    atomic_write(SW_PATH, new_sw)
    atomic_write(MANIFEST_PATH, new_manifest)
    atomic_write(INDEX_PATH, new_index)
    print(new)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
