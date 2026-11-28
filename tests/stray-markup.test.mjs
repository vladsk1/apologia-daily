/**
 * stray-markup.test.mjs — no served page shows a bare ">" left behind by a scripted cut.
 *
 * 2026-11-28 (PEW-6 batch 2): an exact-match edit whose OLD text ended at `</p` (without the `>`) removed
 * the paragraph but left its closing `>` on a line of its own — eight visible ">" characters on
 * ev-m-daniel70.html. 174/174 tests passed over it; three review lenses caught it by eye. Backlog PEW-18 item 4.
 *
 * Two checks:
 *  1. Outside <script>, <style> and comments, no text between two tags may contain a raw ">". Prose that
 *     needs the character writes &gt;.
 *  2. Anywhere in the file (inline scripts included — mastery pages build flashcards and model answers from
 *     JS strings), no line may consist of nothing but ">" — the exact shape a half-cut tag leaves.
 * At the time this test was written the whole site had zero hits on both, so it runs strict, with no baseline.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, globSync } from 'node:fs';

const files = globSync('{*.html,library/**/*.html,answers/**/*.html,fathers/*.html,demo/*.html}');

test('pages under test were found', () => {
  assert.ok(files.length > 300, `only ${files.length} pages found`);
});

test('no text node holds a bare ">" (a half-cut tag)', () => {
  const bad = [];
  for (const f of files) {
    const s = readFileSync(f, 'utf8')
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<!--[\s\S]*?-->/g, '');
    for (const m of s.matchAll(/>([^<]*)</g)) {
      if (m[1].includes('>')) { bad.push(`${f}: …${m[1].trim().slice(0, 60)}…`); break; }
    }
  }
  assert.deepEqual(bad, []);
});

test('no closing tag has lost its ">" (e.g. "</p" at a line end, or "</span</div>")', () => {
  // 2026-11-29 (PEW-6 batch 3): the opposite half-cut — a plan's NEW text ending "</p" without its ">" — left 23
  // truncated end tags; the next tag was swallowed as a bogus attribute (a heading lost, divs un-nested).
  const bad = [];
  for (const f of files) {
    const s = readFileSync(f, 'utf8').replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
    // Not caught here: a cut-off tag that is the very LAST thing in the file. All 12 ev-sN tab fragments have ended in
    // "</d" since their 2026-06-06 upload; a browser drops an unfinished tag at end-of-file, so it renders nothing.
    // Cleanup logged in backlog PEW-18. Anything mid-page is a real defect and fails.
    const m = s.match(/<\/[a-zA-Z][a-zA-Z0-9]*(?=[\s<]|$)(?!\s*$)/);
    if (m) bad.push(`${f}: …${s.slice(Math.max(0, m.index - 40), m.index + 12).replace(/\s+/g, ' ')}…`);
  }
  assert.deepEqual(bad, []);
});

test('no line anywhere (scripts included) is a lone ">"', () => {
  const bad = [];
  for (const f of files) {
    const lines = readFileSync(f, 'utf8').split('\n');
    // A multi-line tag legitimately closes on a ">" line after its last attribute (e.g. monitor.html's button).
    // A half-cut tag leaves ">" after a line that had already closed its tag — that is the case flagged here.
    for (let i = 0; i < lines.length; i++) {
      if (!/^\s*>\s*$/.test(lines[i])) continue;
      let j = i - 1; while (j >= 0 && !lines[j].trim()) j--;
      if (j < 0 || /[>;]\s*$/.test(lines[j])) { bad.push(`${f}:${i + 1}`); break; }
    }
  }
  assert.deepEqual(bad, []);
});
