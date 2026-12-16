#!/usr/bin/env python3
"""Validate every lesson data file in the English Upgrade project.

Standard library only. Run from anywhere:

    python scripts/validate.py

Exit code 0 means the data is valid; 1 means at least one error.
"""

from __future__ import annotations

import json
import re
import struct
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "js" / "data"

ARABIC_RE = re.compile(r"[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]")
EM_DASH = "\u2014"
MIDDLE_DOT = "\u00b7"

EXPECTED = {
    "speaking_cards": 8,
    "challenges": 2,
}

# Verified counts per Grammar topic: steps, example units and quiz questions.
# Each new topic is counted from its own source and added here; the validator
# fails when a topic in the index has no entry, so a count is never invented.
GRAMMAR_TOPICS = {
    1: {"steps": 8, "examples": 153, "questions": 10},
    2: {"steps": 8, "examples": 151, "questions": 10},
    3: {"steps": 8, "examples": 115, "questions": 10},
    4: {"steps": 8, "examples": 135, "questions": 10},
}

# Verified vocabulary counts per Reading lesson: each count was counted from
# its own source lesson and added here; the validator fails when a lesson in
# the data has no entry, so a count is never invented. No lesson may exceed
# Albert's cap of 20 words.
READING_VOCAB = {
    "meet": 8,
    "travel": 8,
    "daily": 8,
    "interview": 8,
    "health": 8,
    "tech": 8,
    "bounce": 16,
    "renting": 20,
    "money": 20,
    "problems": 20,
    "vision": 20,
}

# Verified counts per Writing lesson: steps and quiz questions.
# Same discipline as GRAMMAR_TOPICS / READING_VOCAB: each row was counted
# from its own source lesson and added here; the validator fails with a
# message naming WRITING_LESSONS when a lesson number has no row, so a count
# is never invented. Lesson 1 has 4 steps, every later lesson 6 steps today;
# totals are derived, never fixed.
WRITING_LESSONS = {
    1: {"steps": 4, "questions": 10},
    2: {"steps": 6, "questions": 10},
    3: {"steps": 6, "questions": 10},
    4: {"steps": 6, "questions": 10},
    5: {"steps": 6, "questions": 10},
    6: {"steps": 6, "questions": 10},
    7: {"steps": 6, "questions": 10},
    8: {"steps": 6, "questions": 10},
    9: {"steps": 6, "questions": 10},
    10: {"steps": 6, "questions": 10},
    11: {"steps": 6, "questions": 10},
    12: {"steps": 6, "questions": 10},
}

# Committed size budgets per data and audio file: (minBytes, maxBytes).
# Same discipline as GRAMMAR_TOPICS / READING_VOCAB: each row was measured
# from its own committed file at execution time and added here; the validator
# fails when a file in scope has no row, so a bound is never invented.
# Initial bounds rule (explicit policy): [floor(0.5 x measured),
# ceil(2 x measured)]. Scope, exhaustively: every lesson/topic file,
# speaking.json, index.json and all 22 MP3s. Engine, CSS, HTML and icons are
# excluded (review-covered, not byte-budgeted). A lawful larger lesson
# updates its own row in its own content commit with recount proof in that
# stage's outcome; budgets never block lawful growth.
SIZE_BUDGETS = {
    "js/data/reading/lesson-01.json": (4076, 16304),
    "js/data/reading/lesson-02.json": (4233, 16934),
    "js/data/reading/lesson-03.json": (4132, 16528),
    "js/data/reading/lesson-04.json": (5224, 20896),
    "js/data/reading/lesson-05.json": (4874, 19498),
    "js/data/reading/lesson-06.json": (5061, 20244),
    "js/data/reading/lesson-07.json": (6905, 27620),
    "js/data/reading/lesson-08.json": (8046, 32186),
    "js/data/reading/lesson-09.json": (7525, 30102),
    "js/data/reading/lesson-10.json": (7523, 30094),
    "js/data/reading/lesson-11.json": (10184, 40738),
    "js/data/reading/speaking.json": (2385, 9540),
    "js/data/writing/lesson-01.json": (11377, 45510),
    "js/data/writing/lesson-02.json": (18402, 73608),
    "js/data/writing/lesson-03.json": (16351, 65406),
    "js/data/writing/lesson-04.json": (18373, 73494),
    "js/data/writing/lesson-05.json": (18373, 73492),
    "js/data/writing/lesson-06.json": (18664, 74656),
    "js/data/writing/lesson-07.json": (19795, 79180),
    "js/data/writing/lesson-08.json": (20825, 83302),
    "js/data/writing/lesson-09.json": (20925, 83700),
    "js/data/writing/lesson-10.json": (21948, 87794),
    "js/data/writing/lesson-11.json": (19481, 77924),
    "js/data/writing/lesson-12.json": (20442, 81770),
    "js/data/grammar/topic-01.json": (20707, 82830),
    "js/data/grammar/topic-02.json": (24699, 98796),
    "js/data/grammar/topic-03.json": (20732, 82930),
    "js/data/grammar/topic-04.json": (22874, 91496),
    "js/data/index.json": (7882, 31530),
    "js/data/audio/bounce-dialogue.mp3": (422198, 1688794),
    "js/data/audio/bounce-passage.mp3": (1785398, 7141594),
    "js/data/audio/daily-dialogue.mp3": (202598, 810394),
    "js/data/audio/daily-passage.mp3": (599558, 2398234),
    "js/data/audio/health-dialogue.mp3": (341318, 1365274),
    "js/data/audio/health-passage.mp3": (786278, 3145114),
    "js/data/audio/interview-dialogue.mp3": (395318, 1581274),
    "js/data/audio/interview-passage.mp3": (867878, 3471514),
    "js/data/audio/meet-dialogue.mp3": (237398, 949594),
    "js/data/audio/meet-passage.mp3": (564518, 2258074),
    "js/data/audio/renting-dialogue.mp3": (708777, 2835110),
    "js/data/audio/renting-passage.mp3": (1873737, 7494950),
    "js/data/audio/money-dialogue.mp3": (578937, 2315750),
    "js/data/audio/money-passage.mp3": (1911657, 7646630),
    "js/data/audio/problems-dialogue.mp3": (640137, 2560550),
    "js/data/audio/problems-passage.mp3": (1893417, 7573670),
    "js/data/audio/tech-dialogue.mp3": (373478, 1493914),
    "js/data/audio/tech-passage.mp3": (819638, 3278554),
    "js/data/audio/travel-dialogue.mp3": (269318, 1077274),
    "js/data/audio/travel-passage.mp3": (621398, 2485594),
    "js/data/audio/vision-dialogue.mp3": (727497, 2909990),
    "js/data/audio/vision-passage.mp3": (4516617, 18066470),
}

# Total byte budget for self-hosted fonts (WOFF2 sum): [floor(0.5 x measured),
# ceil(2 x measured)]. Measured 2026-12-13: 413,776 bytes across 14 files,
# so today's cap is [206888, 827552]. Later lawful font changes re-measure
# in their own stage with recount proof.
FONTS_TOTAL_BUDGET = (206888, 827552)

errors: list[str] = []
grammar_topic_stats: list[tuple[int, int, int, int]] = []
reading_audio: dict[str, int] = {"passage": 0, "dialogue": 0}
reading_summary: dict[str, int] = {"lessons": 0, "words": 0, "phrases": 0, "questions": 0}
writing_summary: dict[str, int] = {"lessons": 0, "steps": 0, "questions": 0}


def fail(message: str, context: str = "") -> None:
    errors.append((context + ": " if context else "") + message)


if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")


def load(rel: str, context: str) -> dict:
    path = ROOT / rel
    if not path.is_file():
        fail(f"missing file {rel}", context)
        return {}
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        fail(f"cannot read {rel}: {exc}", context)
        return {}


def require(obj: dict, key: str, kind, context: str, optional: bool = False):
    if not isinstance(obj, dict):
        fail(f"expected an object, got {type(obj).__name__}", context)
        return None
    if key not in obj:
        if not optional:
            fail(f"required field '{key}' is missing", context)
        return None
    value = obj[key]
    if kind is int:
        if isinstance(value, bool) or not isinstance(value, int):
            fail(f"'{key}' must be an integer", context)
            return None
    elif kind is not None and not isinstance(value, kind):
        fail(f"'{key}' must be {kind.__name__}", context)
        return None
    return value


def non_empty(value, context: str, field: str) -> bool:
    if not isinstance(value, str) or not value.strip():
        fail(f"'{field}' must be a non-empty string", context)
        return False
    return True


def check_quiz(quiz: list, expected_count: int, context: str, *, arabic_prompts: bool) -> int:
    if not isinstance(quiz, list):
        fail("quiz must be a list", context)
        return 0
    if len(quiz) != expected_count:
        fail(f"quiz must have exactly {expected_count} questions (found {len(quiz)})", context)
    for i, q in enumerate(quiz, 1):
        qc = f"{context} question {i}"
        if not isinstance(q, dict):
            fail("question must be an object", qc)
            continue
        for key in ("q", "opts", "a", "why"):
            if key not in q:
                fail(f"required field '{key}' is missing", qc)
        non_empty(q.get("q"), qc, "q")
        opts = q.get("opts")
        if not isinstance(opts, list) or len(opts) < 2:
            fail("'opts' must be a list with at least two options", qc)
            opts = []
        else:
            for j, opt in enumerate(opts, 1):
                non_empty(opt, qc, f"opts[{j}]")
            if len(set(opts)) != len(opts):
                fail("options contain a duplicate, so the correct answer is ambiguous", qc)
        answer = q.get("a")
        if isinstance(answer, bool) or not isinstance(answer, int):
            fail("'a' must be an integer index", qc)
        elif opts and not (0 <= answer < len(opts)):
            fail(f"'a' ({answer}) is outside the option list", qc)
        non_empty(q.get("why"), qc, "why")
        if arabic_prompts:
            qar = q.get("qar")
            if not isinstance(qar, str) or not qar.strip():
                fail("reading questions require the Arabic prompt 'qar'", qc)
            elif not ARABIC_RE.search(qar):
                fail("'qar' must contain Arabic", qc)
        elif "qar" in q:
            fail("writing and grammar questions must not carry Arabic 'qar'", qc)
    return len(quiz)


def html_of(lesson: dict, field: str) -> str:
    value = lesson.get(field)
    return value if isinstance(value, str) else ""


# --------------------------------------------------------------------------
# Minimal HTML tree, used only to count the Grammar example units honestly.
# --------------------------------------------------------------------------
VOID_TAGS = {"area", "base", "br", "col", "embed", "hr", "img", "input",
             "link", "meta", "param", "source", "track", "wbr"}


class Node:
    __slots__ = ("tag", "attrs", "children", "data")

    def __init__(self, tag=None, attrs=None, data=None):
        self.tag = tag
        self.attrs = dict(attrs or [])
        self.children = []
        self.data = data

    def classes(self) -> list[str]:
        return (self.attrs.get("class") or "").split()


class TreeParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("root")
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs)
        self.stack[-1].children.append(node)
        if tag not in VOID_TAGS:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.stack[-1].children.append(Node(tag, attrs))

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                return

    def handle_data(self, data):
        self.stack[-1].children.append(Node(data=data))


def parse_html(html: str) -> Node:
    parser = TreeParser()
    parser.feed(html)
    parser.close()
    return parser.root


def walk(node: Node):
    for child in node.children:
        yield child
        yield from walk(child)


def text_of(node: Node) -> str:
    if node.data is not None:
        return node.data
    return "".join(text_of(child) for child in node.children)


def nodes_with_class(root: Node, cls: str) -> list[Node]:
    return [n for n in walk(root) if cls in n.classes()]


def count_grammar_example_units(grammar: dict) -> tuple[int, int, int, int, int]:
    step_tree = parse_html("".join(html_of(s, "html") for s in grammar.get("steps", [])))
    exlines = nodes_with_class(step_tree, "exline")
    sentence_units = 0
    for exline in exlines:
        parts = [p for p in text_of(exline).split(MIDDLE_DOT) if p.strip()]
        sentence_units += len(parts)
    contrast_sentences = len(nodes_with_class(step_tree, "sent"))
    summary_tree = parse_html(grammar.get("summary", "") if isinstance(grammar.get("summary"), str) else "")
    summary_sentences = len(nodes_with_class(summary_tree, "phrase"))
    overview_tree = parse_html(grammar.get("overview", "") if isinstance(grammar.get("overview"), str) else "")
    overview_examples = 0
    for tbody in (n for n in walk(overview_tree) if n.tag == "tbody"):
        overview_examples += sum(1 for c in tbody.children if c.tag == "tr")
    total = sentence_units + contrast_sentences + summary_sentences + overview_examples
    return total, sentence_units, contrast_sentences, summary_sentences, overview_examples


def png_size(path: Path) -> tuple[int, int] | None:
    """Return the pixel size of a PNG file, or None if it is not a valid PNG."""
    try:
        data = path.read_bytes()
    except OSError:
        return None
    if len(data) < 24 or data[:8] != b"\x89PNG\r\n\x1a\n" or data[12:16] != b"IHDR":
        return None
    return struct.unpack(">II", data[16:24])


def check_pwa() -> None:
    """Check the installable-app files: manifest, icons and service worker."""
    html_path = ROOT / "index.html"
    html = ""
    if not html_path.is_file():
        fail("missing index.html", "PWA")
    else:
        html = html_path.read_text(encoding="utf-8")
        if 'rel="manifest"' not in html or "manifest.webmanifest" not in html:
            fail("index.html must link manifest.webmanifest", "PWA")
        if 'rel="apple-touch-icon"' not in html or "icons/apple-touch-icon.png" not in html:
            fail("index.html must link the 180x180 Apple touch icon", "PWA")
        for href in ("icons/apple-touch-icon.png?v=", "icons/favicon-32.png?v=", "icons/favicon-16.png?v="):
            if href not in html:
                fail("index.html icon links must carry a cache-busting '?v=' query", "PWA")
        if 'name="theme-color"' not in html:
            fail("index.html must declare a theme-color", "PWA")
        if 'name="apple-mobile-web-app-capable"' not in html:
            fail("index.html must declare apple-mobile-web-app-capable", "PWA")

    theme_match = re.search(r'<meta\s+name="theme-color"\s+content="(#[0-9a-fA-F]{6})"', html)
    if html and not theme_match:
        fail("theme-color must be a 6-digit hex colour", "PWA")

    for rel, expected in (
        ("icons/apple-touch-icon.png", (180, 180)),
        ("icons/favicon-32.png", (32, 32)),
        ("icons/favicon-16.png", (16, 16)),
    ):
        path = ROOT / rel
        if not path.is_file():
            fail(f"missing {rel}", "PWA")
        elif png_size(path) != expected:
            fail(f"{rel} must be a {expected[0]}x{expected[1]} PNG", "PWA")

    manifest_path = ROOT / "manifest.webmanifest"
    manifest: dict = {}
    if not manifest_path.is_file():
        fail("missing manifest.webmanifest", "PWA")
    else:
        try:
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            fail(f"cannot read manifest.webmanifest: {exc}", "PWA")
    if manifest:
        for key in ("name", "short_name", "start_url", "scope", "lang"):
            non_empty(manifest.get(key), "PWA manifest", key)
        if manifest.get("lang") != "en":
            fail("manifest lang must be 'en'", "PWA")
        if manifest.get("display") not in ("standalone", "fullscreen", "minimal-ui"):
            fail("manifest display must be standalone, fullscreen or minimal-ui", "PWA")
        for key in ("background_color", "theme_color"):
            value = manifest.get(key)
            if not isinstance(value, str) or not re.fullmatch(r"#[0-9a-fA-F]{6}", value):
                fail(f"manifest {key} must be a 6-digit hex colour", "PWA")
        for key in ("start_url", "scope"):
            value = manifest.get(key)
            if isinstance(value, str) and (value.startswith("http") or value.startswith("//") or value.startswith("/")):
                fail(f"manifest {key} must stay inside this sub-path", "PWA")
        if theme_match and isinstance(manifest.get("theme_color"), str):
            if theme_match.group(1).lower() != manifest["theme_color"].lower():
                fail("index.html theme-color must match manifest theme_color", "PWA")

        icons = manifest.get("icons")
        if not isinstance(icons, list) or not icons:
            fail("manifest must declare icons", "PWA")
            icons = []
        any_sizes: set[str] = set()
        maskable_sizes: set[str] = set()
        for i, icon in enumerate(icons, 1):
            ctx = f"PWA manifest icon {i}"
            if not isinstance(icon, dict):
                fail("icon must be an object", ctx)
                continue
            src = icon.get("src")
            if not non_empty(src, ctx, "src"):
                continue
            if src.startswith("/") or "://" in src:
                fail("icon src must be relative to this sub-path", ctx)
                continue
            if "?v=" not in src:
                fail("manifest icon src must carry a cache-busting '?v=' query", ctx)
                continue
            src_file = src.split("?", 1)[0]
            path = ROOT / src_file
            if not path.is_file():
                fail(f"missing icon file {src}", ctx)
                continue
            size = png_size(path)
            if size is None:
                fail(f"{src} is not a valid PNG", ctx)
                continue
            actual = f"{size[0]}x{size[1]}"
            if icon.get("sizes") != actual:
                fail(f"{src} is {actual}, but the manifest says {icon.get('sizes')}", ctx)
            if icon.get("type") != "image/png":
                fail("icon type must be image/png", ctx)
            purposes = str(icon.get("purpose", "any")).split()
            if "any" in purposes:
                any_sizes.add(actual)
            if "maskable" in purposes:
                maskable_sizes.add(actual)
        for needed in ("192x192", "512x512"):
            if needed not in any_sizes:
                fail(f"manifest needs an 'any' {needed} icon", "PWA")
        if "512x512" not in maskable_sizes:
            fail("manifest needs a 512x512 maskable icon", "PWA")

    sw_path = ROOT / "sw.js"
    if not sw_path.is_file():
        fail("missing sw.js", "PWA")
    else:
        sw = sw_path.read_text(encoding="utf-8")
        if 'addEventListener("install"' not in sw:
            fail("sw.js must have an install handler", "PWA")
        if 'addEventListener("fetch"' not in sw:
            fail("sw.js must have a fetch handler", "PWA")
        match = re.search(r"var PRECACHE = \[(.*?)\];", sw, re.S)
        if not match:
            fail("sw.js must declare its PRECACHE list", "PWA")
        else:
            assets = re.findall(r'"\./([^"]*)"', match.group(1))
            for rel in assets:
                file_part = rel.split("?", 1)[0]
                target = ROOT / file_part if file_part else ROOT
                if not target.exists():
                    fail(f"precached file is missing: {rel or './'}", "PWA")
                if file_part.startswith("icons/") and "?v=" not in rel:
                    fail(f"precached icon must carry a cache-busting '?v=' query: {rel}", "PWA")
            for required in ("index.html", "css/styles.css",
                             "js/core.js", "js/audio.js", "js/quiz.js",
                             "js/reading.js", "js/writing.js", "js/grammar.js",
                             "js/tabs.js", "js/pwa.js", "js/init.js",
                             "js/data/index.json", "js/data/reading/speaking.json",
                             "manifest.webmanifest"):
                if required not in assets:
                    fail(f"PRECACHE must include {required}", "PWA")
            engine_in_precache = [a for a in assets if a.startswith("js/") and a.endswith(".js")]
            expected_engine = ["js/core.js", "js/audio.js", "js/quiz.js",
                               "js/reading.js", "js/writing.js", "js/grammar.js",
                               "js/tabs.js", "js/pwa.js", "js/init.js"]
            if engine_in_precache != expected_engine:
                fail(f"PRECACHE engine files must be exactly {expected_engine} (found {engine_in_precache})", "PWA")

    if (ROOT / "js" / "app.js").exists():
        fail("js/app.js must not exist; the engine lives in js/core.js … js/init.js", "PWA")

    engine_files = ["js/core.js", "js/audio.js", "js/quiz.js",
                    "js/reading.js", "js/writing.js", "js/grammar.js",
                    "js/tabs.js", "js/pwa.js", "js/init.js"]
    for rel in engine_files:
        if not (ROOT / rel).is_file():
            fail(f"missing {rel}", "PWA")
    pwa_path = ROOT / "js" / "pwa.js"
    pwa_text = ""
    if pwa_path.is_file():
        try:
            pwa_text = pwa_path.read_text(encoding="utf-8")
        except OSError:
            fail("cannot read js/pwa.js", "PWA")
            pwa_text = ""
        if "serviceWorker.register" not in pwa_text:
            fail("js/pwa.js must register the service worker", "PWA")
        for rel in engine_files:
            if rel == "js/pwa.js":
                continue
            try:
                other_text = (ROOT / rel).read_text(encoding="utf-8")
            except OSError:
                continue
            if "serviceWorker.register" in other_text:
                fail(f"only js/pwa.js may contain serviceWorker.register (found in {rel})", "PWA")
    for rel in engine_files:
        try:
            engine_text = (ROOT / rel).read_text(encoding="utf-8")
        except OSError:
            continue
        for m in re.finditer(r"^(?:var|let|const|function)\s+(state|cache|el|getJSON|showError|scrollToId|READY_BADGE|DATA_ROOT)\b", engine_text, re.M):
            fail(f"bare top-level declaration of '{m.group(1)}' is forbidden in the modular engine (found in {rel})", "PWA")

    check_version_single_source()
    check_fonts()


def check_version_single_source() -> None:
    """Enforce the VERSION single-source rule (shared with bump_version.py).

    Shared definition: icon URLs are every value carrying ``?v=`` found in
    (a) the PRECACHE list in sw.js, (b) ``src`` values in
    manifest.webmanifest, (c) ``href`` values in index.html. Value is the
    substring after ``?v=`` up to the closing quote; file identity is
    compared with any ``./`` prefix stripped. At least one URL must be
    discovered (zero is FAIL, never silently green), and EVERY discovered
    value must string-equal the ``var VERSION = "..."`` capture from sw.js
    (absent/ambiguous capture is FAIL). No count constant is asserted: the
    discovered count is whatever the three files hold, so a future icon is
    covered automatically.
    """
    try:
        sw_text = (ROOT / "sw.js").read_text(encoding="utf-8")
    except OSError:
        fail("cannot read sw.js for VERSION check", "PWA version")
        return
    try:
        manifest_text = (ROOT / "manifest.webmanifest").read_text(encoding="utf-8")
    except OSError:
        fail("cannot read manifest.webmanifest for VERSION check", "PWA version")
        return
    try:
        html_text = (ROOT / "index.html").read_text(encoding="utf-8")
    except OSError:
        fail("cannot read index.html for VERSION check", "PWA version")
        return
    captures = re.findall(r'var VERSION = "([^"]+)"', sw_text)
    if len(captures) != 1:
        fail("sw.js must declare exactly one var VERSION", "PWA version")
        return
    version = captures[0]
    found: list[tuple[str, str]] = []
    precache = re.search(r"var PRECACHE = \[(.*?)\];", sw_text, re.S)
    if precache is not None:
        for rel in re.findall(r'"\./([^"]*)"', precache.group(1)):
            if "?v=" in rel:
                name = rel.split("?", 1)[0]
                if name.startswith("./"):
                    name = name[2:]
                found.append((f"sw.js PRECACHE {name}", rel.split("?v=", 1)[1]))
    for src in re.findall(r'"src"\s*:\s*"([^"]+)"', manifest_text):
        if "?v=" in src:
            found.append((f"manifest.webmanifest src {src.split('?', 1)[0]}", src.split("?v=", 1)[1]))
    for href in re.findall(r'href\s*=\s*"([^"]+)"', html_text):
        if "?v=" in href:
            found.append((f"index.html href {href.split('?', 1)[0]}", href.split("?v=", 1)[1]))
    if not found:
        fail("no versioned icon URLs discovered; expected at least one ?v= URL", "PWA version")
        return
    for location, value in found:
        if value != version:
            fail(f"{location} has ?v={value}, expected ?v={version}", "PWA version")


def check_fonts() -> None:
    """Self-hosted font checks (Stage 20).

    - every @font-face src URL in css/styles.css resolves relative to that
      file to a file under fonts/, and every .woff2 under fonts/ is
      referenced by the CSS (both directions);
    - every referenced font is in the sw.js PRECACHE, and every precached
      fonts/ file exists;
    - every font is non-empty and starts with wOF2; the three OFL licence
      files exist and are non-empty;
    - the summed WOFF2 bytes lie within FONTS_TOTAL_BUDGET;
    - no ?v= in a font URL; no remote font URL or @import in
      index.html/css/styles.css/sw.js; no fonts.googleapis.com or
      fonts.gstatic.com anywhere in those three files.
    """
    try:
        css_text = (ROOT / "css" / "styles.css").read_text(encoding="utf-8")
    except OSError:
        fail("cannot read css/styles.css for font check", "fonts")
        return
    try:
        sw_text = (ROOT / "sw.js").read_text(encoding="utf-8")
    except OSError:
        fail("cannot read sw.js for font check", "fonts")
        return
    try:
        html_text = (ROOT / "index.html").read_text(encoding="utf-8")
    except OSError:
        fail("cannot read index.html for font check", "fonts")
        return
    for rel, text in (("css/styles.css", css_text), ("sw.js", sw_text), ("index.html", html_text)):
        if "fonts.googleapis.com" in text or "fonts.gstatic.com" in text:
            fail(f"{rel} must not reference Google Fonts", "fonts")
        if "@import" in text:
            fail(f"{rel} must not contain @import", "fonts")
    if re.search(r"https?://", css_text) and "url(https://" in css_text.replace(" ", ""):
        fail("css/styles.css must not contain a remote font URL", "fonts")
    # @font-face src URLs: CSS-relative resolution (css/ + ../fonts/ -> fonts/).
    src_urls = re.findall(r"url\(\s*[\"']?([^\"')]+)[\"']?\s*\)", css_text)
    font_srcs = [u for u in src_urls if u.endswith(".woff2") or "fonts/" in u]
    referenced: set[str] = set()
    for url in font_srcs:
        if "?v=" in url:
            fail(f"font URL must not carry ?v=: {url}", "fonts")
        if url.startswith("http://") or url.startswith("https://") or url.startswith("data:"):
            fail(f"font URL must be local: {url}", "fonts")
            continue
        resolved = (ROOT / "css" / url.split("?", 1)[0]).resolve()
        try:
            rel = resolved.relative_to(ROOT.resolve()).as_posix()
        except ValueError:
            fail(f"font URL escapes the repo: {url}", "fonts")
            continue
        if not rel.startswith("fonts/"):
            fail(f"font URL must resolve under fonts/: {url} -> {rel}", "fonts")
            continue
        if not rel.endswith(".woff2"):
            fail(f"font file must be .woff2: {url}", "fonts")
            continue
        referenced.add(rel)
    disk_fonts = set(
        p.relative_to(ROOT).as_posix()
        for p in (ROOT / "fonts").rglob("*.woff2")
        if p.is_file()
    )
    for rel in sorted(disk_fonts - referenced):
        fail(f"unreferenced font file {rel} is not used by css/styles.css", "fonts")
    for rel in sorted(referenced - disk_fonts):
        fail(f"referenced font file {rel} is missing", "fonts")
    # PRECACHE coverage both directions.
    precache = re.search(r"var PRECACHE = \[(.*?)\];", sw_text, re.S)
    precached_fonts: set[str] = set()
    if precache is None:
        fail("sw.js must declare its PRECACHE list", "fonts")
    else:
        for rel in re.findall(r'"\./([^"]*)"', precache.group(1)):
            file_part = rel.split("?", 1)[0]
            if file_part.startswith("fonts/"):
                if "?v=" in rel:
                    fail(f"font precache entry must not carry ?v=: {rel}", "fonts")
                precached_fonts.add(file_part)
                if not (ROOT / file_part).is_file():
                    fail(f"precached font file is missing: {rel}", "fonts")
        for rel in sorted(referenced - precached_fonts):
            fail(f"referenced font {rel} is not in PRECACHE", "fonts")
        for rel in sorted(precached_fonts - referenced - disk_fonts):
            # A precached fonts/ file that is neither referenced nor on disk.
            fail(f"precached font {rel} is not a referenced font file", "fonts")
    # Signatures, licences and total budget.
    total = 0
    for rel in sorted(disk_fonts):
        try:
            data = (ROOT / rel).read_bytes()
        except OSError:
            fail(f"cannot read font file {rel}", "fonts")
            continue
        if not data:
            fail(f"font file is empty: {rel}", "fonts")
        elif data[:4] != b"wOF2":
            fail(f"font file is not a valid WOFF2: {rel}", "fonts")
        total += len(data)
    for licence in ("fonts/Lexend-OFL.txt", "fonts/Manrope-OFL.txt", "fonts/NotoSansArabic-OFL.txt"):
        path = ROOT / licence
        if not path.is_file():
            fail(f"missing licence file {licence}", "fonts")
        else:
            try:
                if not path.read_bytes():
                    fail(f"licence file is empty: {licence}", "fonts")
            except OSError:
                fail(f"cannot read licence file {licence}", "fonts")
    lo, hi = FONTS_TOTAL_BUDGET
    if not (lo <= total <= hi):
        fail(f"fonts total {total} bytes is outside the budget [{lo}, {hi}]", "fonts")


def check_hero(reading_entries, writing_entries, grammar_entries) -> None:
    """Growth guard for the hero numbers (Stage 19).

    Nine derived data-stat values with exact labels, plus three exact static
    Grammar schema fragments. A missing, extra, duplicated, mislabelled or
    wrong value FAILs with the key name. The total number of <b> elements
    inside .hero-stats must be 12: 9 with data-stat and 3 static.
    """
    expected_values: dict[str, int] = {
        "reading.lessons": reading_summary["lessons"],
        "reading.words": reading_summary["words"],
        "reading.phrases": reading_summary["phrases"],
        "reading.questions": reading_summary["questions"],
        "writing.lessons": writing_summary["lessons"],
        "writing.ready": sum(1 for e in writing_entries if isinstance(e, dict) and e.get("ready") is True),
        "writing.steps": writing_summary["steps"],
        "writing.questions": writing_summary["questions"],
        "grammar.topics": len(grammar_entries) if isinstance(grammar_entries, list) else 0,
    }
    expected_labels: dict[str, str] = {
        "reading.lessons": "full lessons",
        "reading.words": "words in context",
        "reading.phrases": "speaking phrases",
        "reading.questions": "checked questions",
        "writing.lessons": "lessons",
        "writing.ready": "ready now",
        "writing.steps": "steps across the course",
        "writing.questions": "questions",
        "grammar.topics": "topics so far",
    }
    try:
        html_text = (ROOT / "index.html").read_text(encoding="utf-8")
    except OSError:
        fail("cannot read index.html for hero check", "hero")
        return
    root = parse_html(html_text)
    hero_nodes = nodes_with_class(root, "hero-stats")
    if not hero_nodes:
        fail("hero hero-stats is missing", "hero")
        return
    stat_nodes: list[Node] = []
    for hn in hero_nodes:
        for n in walk(hn):
            if n.tag == "div" and "stat" in n.classes():
                stat_nodes.append(n)
    all_b = 0
    for hn in hero_nodes:
        for n in walk(hn):
            if n.tag == "b":
                all_b += 1
    if all_b != 12:
        fail(f"hero must have 12 <b> stats inside .hero-stats (found {all_b})", "hero")
    if len(stat_nodes) != 12:
        fail(f"hero must have 12 .stat blocks (found {len(stat_nodes)})", "hero")
    data_stats: list[tuple[str, str, str]] = []
    statics: list[tuple[str, str]] = []
    for st in stat_nodes:
        b_child = None
        span_child = None
        for child in st.children:
            if b_child is None and child.tag == "b":
                b_child = child
            if span_child is None and child.tag == "span":
                span_child = child
        if b_child is None or span_child is None:
            fail("hero .stat must contain one <b> and one <span>", "hero")
            continue
        key = b_child.attrs.get("data-stat")
        value = text_of(b_child).strip()
        label = text_of(span_child).strip()
        if key is None:
            statics.append((value, label))
        else:
            data_stats.append((key, value, label))
    if len(data_stats) != 9:
        fail(f"hero must have 9 data-stat stats (found {len(data_stats)})", "hero")
    if len(statics) != 3:
        fail(f"hero must have 3 static stats (found {len(statics)})", "hero")
    seen: dict[str, int] = {}
    for key, value, label in data_stats:
        seen[key] = seen.get(key, 0) + 1
    for key in expected_values:
        count = seen.get(key, 0)
        if count == 0:
            fail(f"hero data-stat {key} is missing", "hero")
        elif count > 1:
            fail(f"hero data-stat {key} is duplicated", "hero")
    for key, value, label in data_stats:
        if key not in expected_values:
            fail(f"hero data-stat {key} is extra", "hero")
            continue
        if seen.get(key, 0) != 1:
            continue
        if value != str(expected_values[key]):
            fail(f"hero data-stat {key} has wrong value '{value}', expected '{expected_values[key]}'", "hero")
        if label != expected_labels[key]:
            fail(f"hero data-stat {key} has wrong label '{label}', expected '{expected_labels[key]}'", "hero")
    expected_statics = {
        ("8", "steps, easy \u2192 hard"),
        ("70+", "examples"),
        ("10", "practice questions"),
    }
    found_statics = set(statics)
    for exp_value, exp_label in expected_statics:
        if (exp_value, exp_label) not in found_statics:
            fail(f"hero static stat '{exp_value}' / '{exp_label}' is missing", "hero")
    for value, label in statics:
        if (value, label) not in expected_statics:
            fail(f"hero static stat '{value}' / '{label}' is extra", "hero")
    for fragment in (
        "<b>8</b><span>steps, easy \u2192 hard</span>",
        "<b>70+</b><span>examples</span>",
        "<b>10</b><span>practice questions</span>",
    ):
        if fragment not in html_text:
            fail(f"hero static fragment {fragment} is missing", "hero")


def main() -> int:
    # ------------------------------------------------------------------
    # Index
    # ------------------------------------------------------------------
    index = load("js/data/index.json", "index")
    if not index:
        report()
        return 1
    require(index, "schemaVersion", int, "index")
    tabs = require(index, "tabs", dict, "index")
    if isinstance(tabs, dict):
        for tab in ("reading", "writing", "grammar"):
            entry = tabs.get(tab)
            if not isinstance(entry, dict):
                fail(f"tabs.{tab} must be an object", "index")
            else:
                non_empty(entry.get("footer"), f"index tabs.{tab}", "footer")

    # ------------------------------------------------------------------
    # Reading
    # ------------------------------------------------------------------
    reading_cfg = require(index, "reading", dict, "index") or {}
    if "file" in reading_cfg:
        fail("the reading index has no tab-level 'file'; each entry carries its own 'file'", "index reading")
    speaking_file = reading_cfg.get("speakingFile")
    if speaking_file != "js/data/reading/speaking.json":
        fail("reading speakingFile must be js/data/reading/speaking.json", "index reading")
        speaking_file = "js/data/reading/speaking.json"
    if (ROOT / "js/data/reading.json").exists():
        fail("js/data/reading.json must not exist; reading lives in js/data/reading/", "reading")
    speaking = load(speaking_file, "reading speaking")
    require(speaking, "schemaVersion", int, "reading speaking")
    if speaking.get("schemaVersion") != 1:
        fail("schemaVersion must be 1", "reading speaking")
    reading_entries_early = require(reading_cfg, "lessons", list, "index reading") or []
    if not reading_entries_early:
        fail("the reading index must hold at least one lesson", "index reading")
    reading_lessons = []
    for pos, entry in enumerate(reading_entries_early, 1):
        if not isinstance(entry, dict):
            continue
        rel = entry.get("file")
        if not isinstance(rel, str) or not rel.strip():
            fail("file must be a non-empty string", f"index reading {pos}")
            continue
        if not (rel.startswith("js/data/reading/lesson-") and rel.endswith(".json")):
            fail(f"file must match js/data/reading/lesson-*.json (found {rel})", f"index reading {pos}")
            continue
        lesson = load(rel, f"reading lesson {pos}")
        if lesson:
            reading_lessons.append(lesson)

    reading_words = reading_phrases = reading_questions = 0
    reading_ids = set()
    for i, L in enumerate(reading_lessons, 1):
        ctx = f"reading lesson {i}"
        if not isinstance(L, dict):
            fail("lesson must be an object", ctx)
            continue
        require(L, "schemaVersion", int, ctx)
        if L.get("schemaVersion") != 1:
            fail("schemaVersion must be 1", ctx)
        for key in ("id", "level", "tag", "tagClass", "title", "arTitle", "meta",
                    "passageTitle", "passageSub", "passage", "checkQ", "checkA",
                    "vocab", "grammarTitle", "grammarIntro", "grammar", "compare",
                    "phrases", "dialogueTitle", "dialogue", "quiz", "speakPrompt"):
            if key not in L:
                fail(f"required field '{key}' is missing", ctx)
        for key in ("id", "level", "tag", "tagClass", "title", "meta", "passageTitle",
                    "passageSub", "checkQ", "checkA", "grammarTitle", "grammarIntro",
                    "dialogueTitle", "speakPrompt"):
            non_empty(L.get(key), ctx, key)
        if L.get("id") in reading_ids:
            fail("duplicate lesson id", ctx)
        reading_ids.add(L.get("id"))
        if L.get("level") not in ("B1", "B2"):
            fail("level must be B1 or B2", ctx)
        if L.get("tagClass") not in ("t1", "t2", "t3"):
            fail("tagClass must be t1, t2 or t3", ctx)
        non_empty(L.get("arTitle"), ctx, "arTitle")
        if isinstance(L.get("arTitle"), str) and not ARABIC_RE.search(L["arTitle"]):
            fail("arTitle must contain Arabic", ctx)

        passage = L.get("passage")
        if not isinstance(passage, list) or not passage:
            fail("'passage' must be a non-empty list", ctx)
        elif not all(isinstance(p, str) and p.strip() for p in passage):
            fail("every passage paragraph must be a non-empty string", ctx)

        for key, kind in (("audioPassage", "passage"), ("audioDialogue", "dialogue")):
            audio_rel = L.get(key)
            if audio_rel is None:
                continue
            if not isinstance(audio_rel, str) or not audio_rel.strip():
                fail(f"'{key}' must be a non-empty string", ctx)
                continue
            if not audio_rel.endswith(".mp3"):
                fail(f"'{key}' must point to an .mp3 file", ctx)
                continue
            audio_path = ROOT / audio_rel
            if not audio_path.is_file():
                fail(f"missing audio file {audio_rel}", ctx)
                continue
            try:
                size = audio_path.stat().st_size
                head = audio_path.read_bytes()[:3]
            except OSError:
                fail(f"cannot read audio file {audio_rel}", ctx)
                continue
            if size == 0:
                fail(f"audio file is empty: {audio_rel}", ctx)
            elif not (head[:3] == b"ID3" or (len(head) == 3 and head[0] == 0xFF and head[1] & 0xE0 == 0xE0)):
                fail(f"audio file is not a valid MP3: {audio_rel}", ctx)
            else:
                reading_audio[kind] += 1

        vocab = L.get("vocab")
        if not isinstance(vocab, list):
            fail("vocab must be a list", ctx)
        else:
            expected_vocab = READING_VOCAB.get(L.get("id"))
            if expected_vocab is None:
                fail("no verified vocab count recorded for this reading lesson; add it to READING_VOCAB", ctx)
            elif len(vocab) != expected_vocab:
                fail(f"expected {expected_vocab} vocabulary items (found {len(vocab)})", ctx)
            if len(vocab) > 20:
                fail("vocabulary count exceeds Albert's cap of 20", ctx)
            if expected_vocab is not None and expected_vocab > 20:
                fail("verified vocab count exceeds Albert's cap of 20", ctx)
            for j, v in enumerate(vocab, 1):
                vc = f"{ctx} vocab {j}"
                if not isinstance(v, dict):
                    fail("vocabulary item must be an object", vc)
                    continue
                for key in ("w", "pos", "def", "ar", "ex"):
                    if key not in v:
                        fail(f"required field '{key}' is missing", vc)
                    elif not isinstance(v[key], str):
                        fail(f"'{key}' must be a string", vc)
                if isinstance(v.get("ar"), str) and not ARABIC_RE.search(v["ar"]):
                    fail("the Arabic meaning must contain Arabic", vc)
            reading_words += len(vocab)

        grammar_groups = L.get("grammar")
        if not isinstance(grammar_groups, list) or not grammar_groups:
            fail("'grammar' must be a non-empty list", ctx)
        else:
            for j, g in enumerate(grammar_groups, 1):
                gc = f"{ctx} grammar {j}"
                if not isinstance(g, dict):
                    fail("grammar group must be an object", gc)
                    continue
                for key in ("h", "p", "ex"):
                    if key not in g:
                        fail(f"required field '{key}' is missing", gc)
                if not isinstance(g.get("ex"), list) or not g.get("ex"):
                    fail("'ex' must be a non-empty list", gc)
                elif not all(isinstance(e, str) and e.strip() for e in g["ex"]):
                    fail("every grammar example must be a non-empty string", gc)

        compare = L.get("compare")
        if not isinstance(compare, dict):
            fail("'compare' must be an object", ctx)
        else:
            head = compare.get("head")
            rows = compare.get("rows")
            if not isinstance(head, list) or not head:
                fail("'compare.head' must be a non-empty list", ctx)
            if not isinstance(rows, list) or not rows:
                fail("'compare.rows' must be a non-empty list", ctx)
            if isinstance(head, list) and isinstance(rows, list):
                width = len(head)
                for r in rows:
                    if not isinstance(r, list) or len(r) != width:
                        fail("every compare row must match the header width", ctx)

        phrases = L.get("phrases")
        if not isinstance(phrases, list) or len(phrases) != 6:
            fail("each reading lesson must have exactly 6 phrases", ctx)
        else:
            for j, p in enumerate(phrases, 1):
                pc = f"{ctx} phrase {j}"
                if not isinstance(p, dict) or "en" not in p or "ar" not in p:
                    fail("phrase needs 'en' and 'ar'", pc)
                else:
                    non_empty(p.get("en"), pc, "en")
                    non_empty(p.get("ar"), pc, "ar")
                    if isinstance(p.get("ar"), str) and not ARABIC_RE.search(p["ar"]):
                        fail("phrase 'ar' must contain Arabic", pc)
            reading_phrases += len(phrases)

        dialogue = L.get("dialogue")
        if not isinstance(dialogue, list) or not dialogue:
            fail("'dialogue' must be a non-empty list", ctx)
        else:
            for j, turn in enumerate(dialogue, 1):
                tc = f"{ctx} dialogue {j}"
                if not isinstance(turn, dict):
                    fail("dialogue turn must be an object", tc)
                    continue
                for key in ("who", "cls", "init", "text"):
                    if key not in turn:
                        fail(f"required field '{key}' is missing", tc)
                    elif not isinstance(turn[key], str):
                        fail(f"'{key}' must be a string", tc)
                if turn.get("cls") not in ("av-a", "av-b"):
                    fail("dialogue 'cls' must be av-a or av-b", tc)

        questions = L.get("quiz")
        if isinstance(questions, list):
            reading_questions += check_quiz(questions, 4, ctx, arabic_prompts=True)

    reading_summary["lessons"] = len(reading_lessons)
    reading_summary["words"] = reading_words
    reading_summary["phrases"] = reading_phrases
    reading_summary["questions"] = reading_questions

    uncovered_vocab = sorted(set(READING_VOCAB) - reading_ids)
    if uncovered_vocab:
        fail(f"READING_VOCAB lists lesson(s) {uncovered_vocab} that are not in the reading data", "reading")

    toolkit = speaking.get("speakingToolkit")
    if not isinstance(toolkit, list) or len(toolkit) != EXPECTED["speaking_cards"]:
        fail(f"expected {EXPECTED['speaking_cards']} speaking toolkit cards", "reading")
    else:
        for i, card in enumerate(toolkit, 1):
            cc = f"speaking card {i}"
            if not isinstance(card, dict):
                fail("card must be an object", cc)
                continue
            for key in ("title", "description", "prompt", "speech"):
                if key not in card:
                    fail(f"required field '{key}' is missing", cc)
                else:
                    non_empty(card.get(key), cc, key)

    challenges = speaking.get("challenges")
    if not isinstance(challenges, list) or len(challenges) != EXPECTED["challenges"]:
        fail(f"expected {EXPECTED['challenges']} speaking challenges", "reading")
    else:
        for i, challenge in enumerate(challenges, 1):
            cc = f"challenge {i}"
            if not isinstance(challenge, dict):
                fail("challenge must be an object", cc)
                continue
            non_empty(challenge.get("title"), cc, "title")
            non_empty(challenge.get("intro"), cc, "intro")
            days = challenge.get("days")
            if not isinstance(days, list) or len(days) != 4:
                fail("challenge must have exactly 4 days", cc)
            else:
                for j, day in enumerate(days, 1):
                    dc = f"{cc} day {j}"
                    if not isinstance(day, dict):
                        fail("day must be an object", dc)
                        continue
                    non_empty(day.get("label"), dc, "label")
                    non_empty(day.get("text"), dc, "text")

    # ------------------------------------------------------------------
    # Writing
    # ------------------------------------------------------------------
    writing_cfg = require(index, "writing", dict, "index") or {}
    phases = require(writing_cfg, "phases", list, "index writing") or []
    writing_entries = require(writing_cfg, "lessons", list, "index writing") or []
    if not writing_entries:
        fail("the writing index must hold at least one lesson", "index writing")
    index_numbers: list[int] = []
    for e in writing_entries:
        if isinstance(e, dict) and isinstance(e.get("number"), int) and not isinstance(e.get("number"), bool):
            index_numbers.append(e.get("number"))
    phase_numbers = [n for phase in phases if isinstance(phase, dict) and isinstance(phase.get("lessons"), list) for n in phase["lessons"]]
    if phase_numbers != index_numbers:
        fail("the writing phases flattened in order must equal the index number order exactly", "index writing")
    for n in phase_numbers:
        if n not in index_numbers:
            fail(f"phase lesson {n} does not resolve to an index entry", "index writing")
            break

    writing_steps = writing_questions = 0
    writing_numbers = set()
    writing_files = set()
    prev_number: int | None = None
    for entry in writing_entries:
        if not isinstance(entry, dict):
            fail("writing index entry must be an object", "index writing")
            continue
        number = entry.get("number")
        ctx = f"writing lesson {number}"
        for key in ("number", "id", "file", "roadmapTag", "roadmapTagClass",
                    "ready", "roadmapTitle", "roadmapDescription",
                    "roadmapMeta"):
            if key not in entry:
                fail(f"required field '{key}' is missing", "index " + ctx)
        for dead in ("pickerTag", "pickerTagClass", "pickerTitle", "pickerDescription", "pickerMeta"):
            if dead in entry:
                fail(f"dead field '{dead}' must be removed", "index " + ctx)
        if isinstance(number, bool) or not isinstance(number, int) or number < 1:
            fail("number must be a positive integer", "index " + ctx)
            continue
        if number in writing_numbers:
            fail("duplicate lesson number", "index " + ctx)
        writing_numbers.add(number)
        if prev_number is not None and number <= prev_number:
            fail("writing numbers must be strictly increasing in the index array", "index " + ctx)
        prev_number = number
        non_empty(entry.get("id"), "index " + ctx, "id")
        non_empty(entry.get("file"), "index " + ctx, "file")
        if entry.get("roadmapTagClass") not in ("t1", "t2", "t3"):
            fail("tagClass must be t1, t2 or t3", "index " + ctx)
        if entry.get("ready") is not True:
            fail("ready must be true for a built lesson", "index " + ctx)
        for key in ("roadmapTag", "roadmapTitle", "roadmapDescription", "roadmapMeta"):
            non_empty(entry.get(key), "index " + ctx, key)

        rel = entry.get("file")
        if not isinstance(rel, str):
            continue
        if not (rel.startswith("js/data/writing/lesson-") and rel.endswith(".json")):
            fail(f"file must match js/data/writing/lesson-*.json (found {rel})", "index " + ctx)
            continue
        writing_files.add(rel)
        lesson = load(rel, ctx)
        if not lesson:
            continue
        require(lesson, "schemaVersion", int, ctx)
        if lesson.get("schemaVersion") != 1:
            fail("schemaVersion must be 1", ctx)
        if lesson.get("tab") != "writing":
            fail("tab must be 'writing'", ctx)
        if lesson.get("number") != number:
            fail("lesson number does not match its index entry", ctx)
        if lesson.get("id") != entry.get("id"):
            fail("lesson id does not match its index entry", ctx)
        heading = lesson.get("heading")
        if not isinstance(heading, str) or not heading.startswith(f"Lesson {number} {EM_DASH} "):
            fail(f"heading must start with 'Lesson {number} {EM_DASH} '", ctx)
        else:
            if lesson.get("title") != heading.split(EM_DASH, 1)[1].strip():
                fail("title must match the text after the dash in heading", ctx)
        non_empty(lesson.get("subtitle"), ctx, "subtitle")
        non_empty(lesson.get("overview"), ctx, "overview")
        expected_row = WRITING_LESSONS.get(number)
        if expected_row is None:
            fail(f"no verified counts recorded for writing lesson {number}; add them to WRITING_LESSONS", ctx)
            expected_steps = None
            expected_questions = None
        else:
            expected_steps = expected_row["steps"]
            expected_questions = expected_row["questions"]
        steps = require(lesson, "steps", list, ctx) or []
        if expected_steps is not None and len(steps) != expected_steps:
            fail(f"expected {expected_steps} steps (found {len(steps)})", ctx)
        for i, step in enumerate(steps, 1):
            sc = f"{ctx} step {i}"
            if not isinstance(step, dict):
                fail("step must be an object", sc)
                continue
            for key in ("badge", "badgeClass", "title", "html"):
                if key not in step:
                    fail(f"required field '{key}' is missing", sc)
            non_empty(step.get("badge"), sc, "badge")
            non_empty(step.get("title"), sc, "title")
            non_empty(step.get("html"), sc, "html")
            if step.get("badgeClass") not in ("", "mid", "hard"):
                fail("badgeClass must be '', 'mid' or 'hard'", sc)
            html = step.get("html") if isinstance(step.get("html"), str) else ""
            for marker in ('class="step-badge', 'class="grammar-rule"', 'class="mistake"', 'class="contrast"'):
                if marker not in html:
                    fail(f"missing {marker}", sc)
            if not any(m in html for m in ('class="exline"', 'class="timeline"', '<table class="compare"')):
                fail("step has no example block (exline, timeline or compare table)", sc)
            step_text = re.sub(r"\s+", " ", text_of(parse_html(html))).strip()
            if step.get("badge") not in step_text:
                fail("badge text is not present in the step HTML", sc)
            if step.get("title") not in step_text:
                fail("title text is not present in the step HTML", sc)
            writing_steps += 1

        summary = lesson.get("summary")
        if number == 1:
            if summary is not None:
                fail("lesson 1 has no standalone summary box (its correct-box sits inside step 4)", ctx)
        elif not isinstance(summary, str) or not summary.strip():
            fail("summary must be a non-empty string", ctx)

        task = require(lesson, "task", dict, ctx) or {}
        non_empty(task.get("title"), ctx + " task", "title")
        non_empty(task.get("html"), ctx + " task", "html")
        if 'class="check"' not in (task.get("html") or ""):
            fail("task must contain the self-check block", ctx + " task")

        quiz = require(lesson, "quiz", dict, ctx) or {}
        non_empty(quiz.get("title"), ctx + " quiz", "title")
        non_empty(quiz.get("subtitle"), ctx + " quiz", "subtitle")
        non_empty(quiz.get("note"), ctx + " quiz", "note")
        qs = quiz.get("questions")
        if isinstance(qs, list):
            expected_q = expected_questions if expected_row is not None else len(qs)
            writing_questions += check_quiz(qs, expected_q, ctx, arabic_prompts=False)

        if ARABIC_RE.search(json.dumps(lesson, ensure_ascii=False)):
            fail("writing data must contain no Arabic characters", ctx)

    writing_summary["lessons"] = len(writing_entries)
    writing_summary["steps"] = writing_steps
    writing_summary["questions"] = writing_questions

    # ------------------------------------------------------------------
    # Grammar
    # ------------------------------------------------------------------
    grammar_cfg = require(index, "grammar", dict, "index") or {}
    if "file" in grammar_cfg:
        fail("the grammar index has no tab-level 'file'; each entry carries its own 'file'", "index grammar")
    grammar_entries = require(grammar_cfg, "lessons", list, "index grammar") or []
    if not grammar_entries:
        fail("the grammar index must hold at least one topic", "index grammar")
    grammar_numbers = set()
    prev_gnumber: int | None = None
    for entry in grammar_entries:
        if not isinstance(entry, dict):
            fail("grammar index entry must be an object", "index grammar")
            continue
        number = entry.get("number")
        ctx = f"grammar topic {number}"
        for key in ("number", "id", "tag", "tagClass", "title", "description", "meta", "ready", "file"):
            if key not in entry:
                fail(f"required field '{key}' is missing", "index " + ctx)
        for key in ("id", "tag", "title", "description", "meta", "file"):
            non_empty(entry.get(key), "index " + ctx, key)
        if isinstance(number, bool) or not isinstance(number, int) or number < 1:
            fail("number must be a positive integer", "index " + ctx)
            continue
        if number in grammar_numbers:
            fail("duplicate topic number", "index " + ctx)
        grammar_numbers.add(number)
        if prev_gnumber is not None and number <= prev_gnumber:
            fail("grammar numbers must be strictly increasing in the index array", "index " + ctx)
        prev_gnumber = number
        if entry.get("tagClass") not in ("t1", "t2", "t3"):
            fail("tagClass must be t1, t2 or t3", "index " + ctx)
        if entry.get("ready") is not True:
            fail("ready must be true for a built topic", "index " + ctx)

        rel = entry.get("file")
        if not isinstance(rel, str) or not rel.strip():
            continue
        if not (rel.startswith("js/data/grammar/topic-") and rel.endswith(".json")):
            fail(f"file must match js/data/grammar/topic-*.json (found {rel})", "index " + ctx)
            continue
        grammar = load(rel, ctx)
        if not grammar:
            continue
        require(grammar, "schemaVersion", int, ctx)
        if grammar.get("schemaVersion") != 1:
            fail("schemaVersion must be 1", ctx)
        if grammar.get("tab") != "grammar":
            fail("tab must be 'grammar'", ctx)
        if grammar.get("number") != number:
            fail("topic number does not match its index entry", ctx)
        if grammar.get("id") != entry.get("id"):
            fail("topic id does not match its index entry", ctx)
        heading = grammar.get("heading")
        if not isinstance(heading, str) or not heading.startswith(f"Lesson {number} {EM_DASH} "):
            fail(f"heading must start with 'Lesson {number} {EM_DASH} '", ctx)
        non_empty(grammar.get("title"), ctx, "title")
        non_empty(grammar.get("subtitle"), ctx, "subtitle")
        non_empty(grammar.get("meta"), ctx, "meta")
        non_empty(grammar.get("overview"), ctx, "overview")
        non_empty(grammar.get("summary"), ctx, "summary")

        expected = GRAMMAR_TOPICS.get(number)
        if expected is None:
            fail(f"no verified counts recorded for grammar topic {number}; add them to GRAMMAR_TOPICS", ctx)
        g_steps = grammar.get("steps")
        if not isinstance(g_steps, list):
            fail("steps must be a list", ctx)
            g_steps = []
        elif expected is not None and len(g_steps) != expected["steps"]:
            fail(f"expected {expected['steps']} steps (found {len(g_steps)})", ctx)
        for i, step in enumerate(g_steps, 1):
            sc = f"{ctx} step {i}"
            if not isinstance(step, dict):
                fail("step must be an object", sc)
                continue
            for key in ("badge", "badgeClass", "title", "html"):
                if key not in step:
                    fail(f"required field '{key}' is missing", sc)
            non_empty(step.get("badge"), sc, "badge")
            non_empty(step.get("title"), sc, "title")
            non_empty(step.get("html"), sc, "html")
            if step.get("badgeClass") not in ("", "mid", "hard"):
                fail("badgeClass must be '', 'mid' or 'hard'", sc)
            html = step.get("html") if isinstance(step.get("html"), str) else ""
            for marker in ('class="step-badge', 'class="grammar-rule"', 'class="contrast"'):
                if marker not in html:
                    fail(f"missing {marker}", sc)
            if not any(m in html for m in ('class="exline"', 'class="timeline"', '<table class="compare"')):
                fail("step has no example block", sc)
            step_text = re.sub(r"\s+", " ", text_of(parse_html(html))).strip()
            if step.get("badge") not in step_text:
                fail("badge text is not present in the step HTML", sc)
            if step.get("title") not in step_text:
                fail("title text is not present in the step HTML", sc)
        if 'class="mistake"' not in "".join(html_of(s, "html") for s in g_steps):
            fail("grammar must contain at least one mistake alert", ctx)

        quiz = require(grammar, "quiz", dict, ctx) or {}
        non_empty(quiz.get("title"), ctx + " quiz", "title")
        non_empty(quiz.get("subtitle"), ctx + " quiz", "subtitle")
        non_empty(quiz.get("note"), ctx + " quiz", "note")
        questions = quiz.get("questions")
        grammar_questions = 0
        if isinstance(questions, list):
            expected_count = expected["questions"] if expected is not None else len(questions)
            grammar_questions = check_quiz(questions, expected_count, ctx, arabic_prompts=False)
        else:
            fail("quiz must contain a 'questions' list", ctx + " quiz")

        if ARABIC_RE.search(json.dumps(grammar, ensure_ascii=False)):
            fail("grammar data must contain no Arabic characters", ctx)

        total_units, ex_units, vs_units, summary_units, overview_units = count_grammar_example_units(grammar)
        if expected is not None and total_units != expected["examples"]:
            fail(
                f"expected {expected['examples']} example units "
                f"(found {total_units}: {ex_units} exline sentences, {vs_units} contrast sentences, "
                f"{summary_units} summary sentences, {overview_units} overview examples)",
                ctx + " totals",
            )
        grammar_topic_stats.append((number, len(g_steps), total_units, grammar_questions))

    uncovered = sorted(set(GRAMMAR_TOPICS) - grammar_numbers)
    if uncovered:
        fail(f"GRAMMAR_TOPICS lists topic(s) {uncovered} that are not in the index", "index grammar")

    uncovered_writing = sorted(set(WRITING_LESSONS) - writing_numbers)
    if uncovered_writing:
        fail(f"WRITING_LESSONS lists lesson(s) {uncovered_writing} that are not in the index", "index writing")

    # ------------------------------------------------------------------
    # Global lesson-id check: every lesson id is unique repo-wide and matches
    # ^[a-z0-9-]+$ (progress storage keys on it).
    # ------------------------------------------------------------------
    id_re = re.compile(r"^[a-z0-9-]+$")
    seen_ids: dict[str, str] = {}
    for entry in reading_entries_early:
        if not isinstance(entry, dict):
            continue
        lid = entry.get("id")
        where = f"reading entry {lid}"
        if not isinstance(lid, str) or not id_re.match(lid):
            fail(f"lesson id '{lid}' must match ^[a-z0-9-]+$", "lesson id")
            continue
        if lid in seen_ids:
            fail(f"duplicate global lesson id '{lid}' (also in {seen_ids[lid]})", "lesson id")
        else:
            seen_ids[lid] = where
    for entry in writing_entries:
        if not isinstance(entry, dict):
            continue
        lid = entry.get("id")
        where = f"writing entry {lid}"
        if not isinstance(lid, str) or not id_re.match(lid):
            fail(f"lesson id '{lid}' must match ^[a-z0-9-]+$", "lesson id")
            continue
        if lid in seen_ids:
            fail(f"duplicate global lesson id '{lid}' (also in {seen_ids[lid]})", "lesson id")
        else:
            seen_ids[lid] = where
    for entry in grammar_entries:
        if not isinstance(entry, dict):
            continue
        lid = entry.get("id")
        where = f"grammar entry {lid}"
        if not isinstance(lid, str) or not id_re.match(lid):
            fail(f"lesson id '{lid}' must match ^[a-z0-9-]+$", "lesson id")
            continue
        if lid in seen_ids:
            fail(f"duplicate global lesson id '{lid}' (also in {seen_ids[lid]})", "lesson id")
        else:
            seen_ids[lid] = where

    # ------------------------------------------------------------------
    # Data + audio integrity (growth hygiene)
    # ------------------------------------------------------------------
    # Orphan detection, both directions with distinct messages: every
    # lesson/topic file on disk must have exactly one index entry carrying
    # that exact file value, and every index entry's file must resolve to an
    # existing file. Audio: every MP3 under js/data/audio/ must be referenced
    # by some lesson's audioPassage/audioDialogue, and every referenced MP3
    # must exist. Dotfiles (any path part starting with ".") and non-audio
    # helper files (anything not ending in .mp3, such as .DS_Store) are
    # ignored by name and never fail the build. Stray guard: any *.json
    # directly under js/data/reading/ other than lesson-*.json plus
    # speaking.json fails; the old combined-file guard above is kept
    # as its own explicit check. Audio integrity keeps the existing
    # existence/non-empty/MP3-signature check and adds the per-file byte-size
    # bounds from SIZE_BUDGETS; frame-walking duration estimation is
    # deliberately rejected as too brittle for stdlib MPEG parsing of the
    # ID3v2.4 + VBR headers this repo's real files carry.
    reading_index_files = [
        e.get("file") for e in reading_entries_early
        if isinstance(e, dict) and isinstance(e.get("file"), str)
    ]
    writing_index_files = [
        e.get("file") for e in writing_entries
        if isinstance(e, dict) and isinstance(e.get("file"), str)
    ]
    grammar_index_files = [
        e.get("file") for e in grammar_entries
        if isinstance(e, dict) and isinstance(e.get("file"), str)
    ]

    def check_disk_against_index(pattern_dir: Path, pattern: str, index_files: list, label: str) -> None:
        disk_rels = sorted(
            p.relative_to(ROOT).as_posix()
            for p in pattern_dir.glob(pattern)
            if p.is_file()
        )
        index_set = set(index_files)
        disk_set = set(disk_rels)
        for rel in sorted(disk_set - index_set):
            fail(f"orphan data file {rel} has no index entry", label)
        for rel in sorted(index_set - disk_set):
            if not (ROOT / rel).is_file():
                fail(f"index entry points to missing file {rel}", label)
        if len(index_files) != len(index_set):
            seen_counts: dict[str, int] = {}
            for rel in index_files:
                seen_counts[rel] = seen_counts.get(rel, 0) + 1
            for rel in sorted(seen_counts):
                if seen_counts[rel] > 1:
                    fail(f"index file {rel} has {seen_counts[rel]} entries, expected exactly one", label)

    check_disk_against_index(DATA / "reading", "lesson-*.json", reading_index_files, "reading orphan")
    check_disk_against_index(DATA / "writing", "lesson-*.json", writing_index_files, "writing orphan")
    check_disk_against_index(DATA / "grammar", "topic-*.json", grammar_index_files, "grammar orphan")

    referenced_audio: set[str] = set()
    for lesson_obj in reading_lessons:
        if not isinstance(lesson_obj, dict):
            continue
        for audio_key in ("audioPassage", "audioDialogue"):
            audio_value = lesson_obj.get(audio_key)
            if isinstance(audio_value, str) and audio_value.strip():
                referenced_audio.add(audio_value.strip())

    audio_dir = ROOT / "js" / "data" / "audio"
    disk_audio: set[str] = set()
    if audio_dir.is_dir():
        for audio_path in sorted(audio_dir.rglob("*.mp3")):
            try:
                rel_parts = audio_path.relative_to(ROOT).parts
            except ValueError:
                continue
            if any(part.startswith(".") for part in rel_parts):
                continue
            if not audio_path.is_file():
                continue
            disk_audio.add(audio_path.relative_to(ROOT).as_posix())
    for rel in sorted(disk_audio - referenced_audio):
        fail(f"unreferenced audio file {rel} has no lesson wiring", "audio orphan")
    for rel in sorted(referenced_audio - disk_audio):
        if not (ROOT / rel).is_file():
            fail(f"referenced audio file {rel} is missing", "audio orphan")

    reading_json_dir = DATA / "reading"
    if reading_json_dir.is_dir():
        for stray_path in sorted(reading_json_dir.glob("*.json")):
            if not stray_path.is_file():
                continue
            stray_name = stray_path.name
            if stray_name == "speaking.json":
                continue
            if stray_name.startswith("lesson-") and stray_name.endswith(".json"):
                continue
            stray_rel = stray_path.relative_to(ROOT).as_posix()
            fail(f"stray file {stray_rel} is not a lesson file or speaking.json", "reading")

    for budget_rel, (budget_lo, budget_hi) in SIZE_BUDGETS.items():
        budget_target = ROOT / budget_rel
        if not budget_target.is_file():
            fail(f"budgeted file is missing: {budget_rel}", "budget")
            continue
        try:
            budget_size = budget_target.stat().st_size
        except OSError:
            fail(f"cannot read file {budget_rel} for budget check", "budget")
            continue
        if not (budget_lo <= budget_size <= budget_hi):
            fail(f"{budget_rel} size {budget_size} bytes is outside the committed budget [{budget_lo}, {budget_hi}]", "budget")

    expected_budget_keys = (
        set(reading_index_files)
        | set(writing_index_files)
        | set(grammar_index_files)
        | {speaking_file, "js/data/index.json"}
        | referenced_audio
        | disk_audio
    )
    for scope_rel in sorted(expected_budget_keys):
        if scope_rel not in SIZE_BUDGETS:
            fail(f"no size budget recorded for {scope_rel}; add it to SIZE_BUDGETS", "budget")
    for budget_rel in sorted(SIZE_BUDGETS):
        if budget_rel not in expected_budget_keys:
            fail(f"SIZE_BUDGETS lists {budget_rel} which is not a data or audio file", "budget")

    # ------------------------------------------------------------------
    # Index consistency
    # ------------------------------------------------------------------
    reading_entries = reading_cfg.get("lessons")
    if not isinstance(reading_entries, list) or not reading_entries:
        fail("the reading index must hold at least one lesson", "index reading")
    else:
        by_id = {L.get("id"): L for L in reading_lessons if isinstance(L, dict)}
        seen = set()
        for i, entry in enumerate(reading_entries, 1):
            ec = f"index reading {i}"
            if not isinstance(entry, dict):
                fail("entry must be an object", ec)
                continue
            for key in ("id", "order", "level", "tag", "tagClass", "title", "arTitle", "meta", "file"):
                if key not in entry:
                    fail(f"required field '{key}' is missing", ec)
            if entry.get("order") != i:
                fail(f"order must be {i}", ec)
            if entry.get("id") in seen:
                fail("duplicate reading id in the index", ec)
            seen.add(entry.get("id"))
            source = by_id.get(entry.get("id"))
            if source is None:
                fail("id does not exist in the reading data", ec)
                continue
            for key in ("level", "tag", "tagClass", "title", "arTitle", "meta"):
                if entry.get(key) != source.get(key):
                    fail(f"'{key}' does not match the reading data", ec)
            rel = entry.get("file")
            if not isinstance(rel, str) or not (rel.startswith("js/data/reading/lesson-") and rel.endswith(".json")):
                fail("file must match js/data/reading/lesson-*.json", ec)

    check_hero(reading_entries_early, writing_entries, grammar_entries)

    # ------------------------------------------------------------------
    # Routes + shell guards (Stage 17: list-to-detail hash navigation)
    # ------------------------------------------------------------------
    route_id_re = re.compile(r"^[a-z0-9-]+$")
    for entry in reading_entries_early:
        if not isinstance(entry, dict):
            continue
        rid = entry.get("id")
        expected = f"#/reading/{rid}"
        if not isinstance(rid, str) or not route_id_re.match(rid):
            fail(f"route mismatch for reading entry {rid}: expected {expected}", "routes")
    for entry in writing_entries:
        if not isinstance(entry, dict):
            continue
        wn = entry.get("number")
        expected = f"#/writing/{wn}"
        if isinstance(wn, bool) or not isinstance(wn, int):
            fail(f"route mismatch for writing entry {wn}: expected {expected}", "routes")
    for entry in grammar_entries:
        if not isinstance(entry, dict):
            continue
        gn = entry.get("number")
        expected = f"#/grammar/{gn}"
        if isinstance(gn, bool) or not isinstance(gn, int):
            fail(f"route mismatch for grammar entry {gn}: expected {expected}", "routes")

    html_files = sorted(
        p.relative_to(ROOT).as_posix()
        for p in ROOT.rglob("*.html")
        if ".git" not in p.parts
    )
    if html_files != ["index.html"]:
        fail(f"repo HTML files must be exactly ['index.html'] (found {html_files})", "shell")

    legacy_literals = ["toPicker", "PICKER_FOR_TAB", "updateToPicker", "bindToPicker", ".to-picker"]
    for p in ROOT.rglob("*"):
        if not p.is_file():
            continue
        try:
            rel = p.relative_to(ROOT).as_posix()
        except ValueError:
            continue
        if rel.startswith(".git/") or rel == "PLAN.md" or rel == "scripts/validate.py":
            continue
        try:
            text = p.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        for lit in legacy_literals:
            if lit in text:
                fail(f"legacy literal '{lit}' found in {rel}", "legacy")
                break

    # ------------------------------------------------------------------
    # Report
    # ------------------------------------------------------------------
    for name in ("writing", "grammar"):
        if ARABIC_RE.search(json.dumps(index.get(name, {}), ensure_ascii=False)):
            fail(f"the {name} index entries must contain no Arabic", "index")

    check_pwa()

    if errors:
        report()
        return 1
    report()
    return 0


def report() -> None:
    if errors:
        print(f"FAIL \u2014 {len(errors)} error(s)")
        for error in errors:
            print("  - " + error)
    else:
        print("English Upgrade \u2014 validation")
        print(f"  Reading: {reading_summary['lessons']} lessons \u00b7 {reading_summary['words']} words \u00b7 {reading_summary['phrases']} phrases \u00b7 {reading_summary['questions']} questions")
        print(f"  Audio: {reading_audio['passage']} passage + {reading_audio['dialogue']} dialogue recordings, all present")
        print(f"  Writing: {writing_summary['lessons']} lessons \u00b7 {writing_summary['steps']} steps \u00b7 {writing_summary['questions']} questions")
        count = len(grammar_topic_stats)
        print(f"  Grammar: {count} topic" + ("" if count == 1 else "s"))
        for number, steps, examples, questions in grammar_topic_stats:
            print(f"    Topic {number}: {steps} steps \u00b7 {examples} example units \u00b7 {questions} questions")
        print("  PWA: manifest \u00b7 icons \u00b7 offline service worker")
        print("PASS \u2014 every data file matches the schema.")


if __name__ == "__main__":
    sys.exit(main())
