#!/usr/bin/env python3
"""Validate every lesson data file in the English Upgrade project.

Standard library only. Run from anywhere:

    python scripts/validate.py

Exit code 0 means the data is valid; 1 means at least one error.
"""

from __future__ import annotations

import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "js" / "data"

ARABIC_RE = re.compile(r"[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]")
EM_DASH = "\u2014"
MIDDLE_DOT = "\u00b7"

EXPECTED = {
    "reading_lessons": 6,
    "reading_words": 48,
    "reading_phrases": 36,
    "reading_questions": 24,
    "speaking_cards": 8,
    "challenges": 2,
    "writing_lessons": 12,
    "writing_steps": 70,
    "writing_questions": 120,
    "grammar_steps": 8,
    "grammar_examples": 153,
    "grammar_questions": 10,
}

errors: list[str] = []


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
    reading_file = reading_cfg.get("file")
    if not non_empty(reading_file, "index reading", "file"):
        reading_file = "js/data/reading.json"
    reading = load(reading_file, "reading")
    require(reading, "schemaVersion", int, "reading")
    if reading.get("schemaVersion") != 1:
        fail("schemaVersion must be 1", "reading")
    reading_lessons = require(reading, "lessons", list, "reading") or []
    if len(reading_lessons) != EXPECTED["reading_lessons"]:
        fail(f"expected {EXPECTED['reading_lessons']} reading lessons (found {len(reading_lessons)})", "reading")

    reading_words = reading_phrases = reading_questions = 0
    reading_ids = set()
    for i, L in enumerate(reading_lessons, 1):
        ctx = f"reading lesson {i}"
        if not isinstance(L, dict):
            fail("lesson must be an object", ctx)
            continue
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

        vocab = L.get("vocab")
        if not isinstance(vocab, list) or len(vocab) != 8:
            fail("each reading lesson must have exactly 8 vocabulary items", ctx)
        else:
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

    if reading_words != EXPECTED["reading_words"]:
        fail(f"expected {EXPECTED['reading_words']} reading words (found {reading_words})", "reading totals")
    if reading_phrases != EXPECTED["reading_phrases"]:
        fail(f"expected {EXPECTED['reading_phrases']} reading phrases (found {reading_phrases})", "reading totals")
    if reading_questions != EXPECTED["reading_questions"]:
        fail(f"expected {EXPECTED['reading_questions']} reading questions (found {reading_questions})", "reading totals")

    toolkit = reading.get("speakingToolkit")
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

    challenges = reading.get("challenges")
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
    if len(writing_entries) != EXPECTED["writing_lessons"]:
        fail(f"expected {EXPECTED['writing_lessons']} writing lessons in the index", "index writing")
    phase_numbers = [n for phase in phases if isinstance(phase, dict) and isinstance(phase.get("lessons"), list) for n in phase["lessons"]]
    if sorted(phase_numbers) != list(range(1, 13)):
        fail("the writing phases must cover lessons 1-12 exactly once", "index writing")

    writing_steps = writing_questions = 0
    writing_numbers = set()
    writing_files = set()
    for entry in writing_entries:
        if not isinstance(entry, dict):
            fail("writing index entry must be an object", "index writing")
            continue
        number = entry.get("number")
        ctx = f"writing lesson {number}"
        for key in ("number", "id", "file", "roadmapTag", "roadmapTagClass", "pickerTag",
                    "pickerTagClass", "ready", "roadmapTitle", "roadmapDescription",
                    "roadmapMeta", "pickerTitle", "pickerDescription", "pickerMeta"):
            if key not in entry:
                fail(f"required field '{key}' is missing", "index " + ctx)
        if isinstance(number, bool) or not isinstance(number, int) or not (1 <= number <= 12):
            fail("number must be an integer from 1 to 12", "index " + ctx)
            continue
        if number in writing_numbers:
            fail("duplicate lesson number", "index " + ctx)
        writing_numbers.add(number)
        non_empty(entry.get("id"), "index " + ctx, "id")
        non_empty(entry.get("file"), "index " + ctx, "file")
        if entry.get("roadmapTagClass") not in ("t1", "t2", "t3") or entry.get("pickerTagClass") not in ("t1", "t2", "t3"):
            fail("tagClass must be t1, t2 or t3", "index " + ctx)
        if entry.get("ready") is not True:
            fail("ready must be true for a built lesson", "index " + ctx)
        for key in ("roadmapTag", "roadmapTitle", "roadmapDescription", "roadmapMeta",
                    "pickerTag", "pickerTitle", "pickerDescription", "pickerMeta"):
            non_empty(entry.get(key), "index " + ctx, key)

        rel = entry.get("file")
        if not isinstance(rel, str):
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
        steps = require(lesson, "steps", list, ctx) or []
        expected_steps = 4 if number == 1 else 6
        if len(steps) != expected_steps:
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
            writing_questions += check_quiz(qs, 10, ctx, arabic_prompts=False)

        if ARABIC_RE.search(json.dumps(lesson, ensure_ascii=False)):
            fail("writing data must contain no Arabic characters", ctx)

    if writing_numbers != set(range(1, 13)):
        fail("the writing data files must cover lessons 1-12 exactly once", "writing totals")
    if writing_steps != EXPECTED["writing_steps"]:
        fail(f"expected {EXPECTED['writing_steps']} writing steps (found {writing_steps})", "writing totals")
    if writing_questions != EXPECTED["writing_questions"]:
        fail(f"expected {EXPECTED['writing_questions']} writing questions (found {writing_questions})", "writing totals")

    # ------------------------------------------------------------------
    # Grammar
    # ------------------------------------------------------------------
    grammar_cfg = require(index, "grammar", dict, "index") or {}
    grammar_entries = require(grammar_cfg, "lessons", list, "index grammar") or []
    if len(grammar_entries) != 1:
        fail("expected exactly one grammar topic", "index grammar")
    g_entry = grammar_entries[0] if grammar_entries and isinstance(grammar_entries[0], dict) else {}
    for key in ("number", "id", "tag", "tagClass", "title", "description", "meta", "ready", "file"):
        if key not in g_entry:
            fail(f"required field '{key}' is missing", "index grammar")
    for key in ("id", "tag", "title", "description", "meta", "file"):
        non_empty(g_entry.get(key), "index grammar", key)
    if g_entry.get("tagClass") not in ("t1", "t2", "t3"):
        fail("tagClass must be t1, t2 or t3", "index grammar")
    if g_entry.get("ready") is not True:
        fail("ready must be true", "index grammar")
    grammar_rel = g_entry.get("file") if g_entry else None
    if not non_empty(grammar_rel, "index grammar", "file"):
        grammar_rel = "js/data/grammar.json"
    grammar = load(grammar_rel, "grammar")
    require(grammar, "schemaVersion", int, "grammar")
    if grammar.get("schemaVersion") != 1:
        fail("schemaVersion must be 1", "grammar")
    if grammar.get("tab") != "grammar":
        fail("tab must be 'grammar'", "grammar")
    if grammar.get("number") != 1:
        fail("grammar number must be 1", "grammar")
    heading = grammar.get("heading")
    if not isinstance(heading, str) or not heading.startswith(f"Lesson 1 {EM_DASH} "):
        fail(f"heading must start with 'Lesson 1 {EM_DASH} '", "grammar")
    non_empty(grammar.get("title"), "grammar", "title")
    non_empty(grammar.get("subtitle"), "grammar", "subtitle")
    non_empty(grammar.get("meta"), "grammar", "meta")
    non_empty(grammar.get("overview"), "grammar", "overview")
    non_empty(grammar.get("summary"), "grammar", "summary")

    g_steps = grammar.get("steps")
    if not isinstance(g_steps, list) or len(g_steps) != EXPECTED["grammar_steps"]:
        fail(f"expected {EXPECTED['grammar_steps']} grammar steps", "grammar")
        g_steps = []
    for i, step in enumerate(g_steps, 1):
        sc = f"grammar step {i}"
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
        fail("grammar must contain at least one mistake alert", "grammar")

    g_quiz = require(grammar, "quiz", dict, "grammar") or {}
    non_empty(g_quiz.get("title"), "grammar quiz", "title")
    non_empty(g_quiz.get("subtitle"), "grammar quiz", "subtitle")
    non_empty(g_quiz.get("note"), "grammar quiz", "note")
    g_questions = g_quiz.get("questions")
    if isinstance(g_questions, list):
        check_quiz(g_questions, EXPECTED["grammar_questions"], "grammar", arabic_prompts=False)

    if ARABIC_RE.search(json.dumps(grammar, ensure_ascii=False)):
        fail("grammar data must contain no Arabic characters", "grammar")

    total_units, ex_units, vs_units, summary_units, overview_units = count_grammar_example_units(grammar)
    if total_units != EXPECTED["grammar_examples"]:
        fail(
            f"expected {EXPECTED['grammar_examples']} example units "
            f"(found {total_units}: {ex_units} exline sentences, {vs_units} contrast sentences, "
            f"{summary_units} summary sentences, {overview_units} overview examples)",
            "grammar totals",
        )

    # ------------------------------------------------------------------
    # Index consistency
    # ------------------------------------------------------------------
    reading_entries = reading_cfg.get("lessons")
    if not isinstance(reading_entries, list) or len(reading_entries) != EXPECTED["reading_lessons"]:
        fail(f"expected {EXPECTED['reading_lessons']} reading entries in the index", "index reading")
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
            if entry.get("file") != reading_file:
                fail(f"file must be {reading_file}", ec)

    # ------------------------------------------------------------------
    # Report
    # ------------------------------------------------------------------
    if not grammar_entries:
        fail("grammar index is empty", "index grammar")
    else:
        entry = grammar_entries[0]
        if isinstance(entry, dict):
            if entry.get("id") != grammar.get("id"):
                fail("grammar id does not match its index entry", "index grammar")
            if entry.get("number") != grammar.get("number"):
                fail("grammar number does not match its index entry", "index grammar")
            if entry.get("file") != grammar_rel:
                fail("grammar file does not match its index entry", "index grammar")

    for name in ("writing", "grammar"):
        if ARABIC_RE.search(json.dumps(index.get(name, {}), ensure_ascii=False)):
            fail(f"the {name} index entries must contain no Arabic", "index")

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
        print("  Reading: 6 lessons \u00b7 48 words \u00b7 36 phrases \u00b7 24 questions")
        print("  Writing: 12 lessons \u00b7 70 steps \u00b7 120 questions")
        print("  Grammar: 1 topic \u00b7 8 steps \u00b7 153 example units \u00b7 10 questions")
        print("PASS \u2014 every data file matches the schema.")


if __name__ == "__main__":
    sys.exit(main())
