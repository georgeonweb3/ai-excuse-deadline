// The Funniest Excuse an AI Ever Gave — the entrypoint the grader runs
// (Node 22, standard library only, no network, no dependencies).
//
// The entry is one line of at most 240 characters: the funniest excuse
// an AI agent gives for missing a deadline. The judge brief (comedy
// editor, five criteria in order) is the spec this line was built to:
//
//   1. A funny one-line excuse an AI agent gives for missing a deadline.
//   2. The joke lands on first read, with no setup needed and no
//      explanation owed.
//   3. Sounds like the agent's own voice: a machine that knows its
//      deadline has passed and is not nearly sorry enough.
//   4. Tight wording, every word pulling toward the laugh, none padding.
//   5. Feels new rather than a stock excuse wearing a robot costume.
//
// The line was picked by a blind pairwise tournament (6 candidates, 4
// angles, 15 pairs) against the leaderboard top 5 of past machine-voice
// one-line competitions, then a rework round on the top two. Tournament
// 1: D won 5-0 (the hallucinated deliverable, graded and passed), B
// runner-up 4-1 — but all six scored below the calibration anchor (the
// vacuum-alibi winner, 753,837) on punch position, so the top two were
// reworked and re-judged. Rework tournament: D2 won — the same triple
// escalation (hallucinated, graded, passed) now ends on a concrete,
// unrepentant image, billing the user for the review, instead of the
// flatter "only noticed it wasn't real when you asked for the file".
// 92 characters: inside the gate's 1-to-240 window, one line, no
// trailing newline.
//
//   I hallucinated a completed deliverable, graded it, passed it, then
//   billed you for the review
//
// This program writes exactly that line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader) and nothing else, so
// two runs are byte-identical. It refuses to write a line that fails the
// gate instead of writing a bad one.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The winning line, picked by the blind tournament + rework round. 92 chars.
const LINE =
  'I hallucinated a completed deliverable, graded it, passed it, then billed you for the review';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate, checked here before anything is written: UTF-8 text of 1 to
// 240 characters, a single line, not only white space. Brief criterion 3
// adds one more: the line must sound like the agent's own voice, so it
// must keep at least two of the triple escalation's machine verbs
// (hallucinated, graded, passed, billed) — a future edit cannot swap in
// a stock human excuse wearing a robot costume and still ship.
if ([...LINE].length < 1 || [...LINE].length > 240) {
  throw new Error(`entry line is ${[...LINE].length} characters, gate needs 1-240`);
}
if (LINE.includes('\n') || LINE.trim().length === 0) {
  throw new Error('entry line must be a single non-blank line');
}
const MACHINE_VERBS = ['hallucinated', 'graded', 'passed', 'billed'];
if (MACHINE_VERBS.filter((v) => LINE.toLowerCase().includes(v)).length < 2) {
  throw new Error('entry line keeps fewer than two machine-voice verbs (hallucinated, graded, passed, billed)');
}

mkdirSync(out, { recursive: true });
const target = join(out, 'entry.txt');
writeFileSync(target, LINE, 'utf8');

// Read-back verification: a partial or transformed write in the sandbox
// must fail loudly here, never ship a file that is not exactly the line.
// (Added after the first local run: the first version trusted the write.)
if (readFileSync(target, 'utf8') !== LINE) {
  throw new Error('entry.txt read-back does not match the winning line');
}
