/**
 * pastor-stamp.test.mjs — the pastor lens is enforced on the Jesus tab (owner ruling 2026-11-29).
 *
 * tools/check-content-review.mjs only gates CHANGED files. This test checks the whole Jesus-tab set
 * every run: any page whose latest lens date is on or after PASTOR_FROM must carry an ISO `pastor` date.
 * It also pins the scope so a refactor cannot silently shrink it, and smoke-tests the CLI wiring.
 * See tools/pastor-gate.mjs.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { jesusTabSet, pastorProblem, parseStamp, PASTOR_FROM } from '../tools/pastor-gate.mjs';

const set = jesusTabSet();

test('Jesus-tab scope: ev-s3, all 26 mastery pages, and every mastery page resolves to its essay', () => {
  assert.ok(set.has('ev-s3.html'));
  const mastery = [...set].filter((f) => f.startsWith('ev-m-'));
  const essays = [...set].filter((f) => f.startsWith('library/'));
  assert.ok(mastery.length >= 26, `expected >= 26 mastery pages, got ${mastery.length}`);
  assert.ok(essays.length >= 25, `expected >= 25 paired essays, got ${essays.length}`);
  for (const f of ['library/john11.html', 'library/messianic-prophecy.html', 'library/humanity.html', 'library/jesus-is-yahweh.html']) {
    assert.ok(set.has(f), `${f} missing from scope`);
  }
  // every card's mastery page pairs with an essay: canonical, or library/<card>.html
  for (const m of mastery) {
    const card = m.slice(5, -5);
    const canon = readFileSync(m, 'utf8').match(/<link rel="canonical" href="https:\/\/apologiadaily\.com\/(library\/[a-z0-9_-]+\.html)"/);
    const paired = canon ? canon[1] : `library/${card}.html`;
    if (existsSync(paired)) assert.ok(set.has(paired), `${m} pairs with ${paired}, not in scope`);
  }
});

test(`every Jesus-tab page re-reviewed from ${PASTOR_FROM} carries a pastor date`, () => {
  const bad = [];
  for (const f of set) {
    const stamp = parseStamp(readFileSync(f, 'utf8'));
    const why = pastorProblem(f, stamp, set);
    if (why) bad.push(`${f}: ${why}`);
  }
  assert.deepEqual(bad, []);
});

test('the rule bites on any re-dated lens, rejects non-dates, and spares older or out-of-scope pages', () => {
  const s = new Set(['ev-m-x.html']);
  const d = PASTOR_FROM;
  assert.ok(pastorProblem('ev-m-x.html', { argument: d, orthodoxy: d }, s), 'argument re-dated, no pastor');
  assert.ok(pastorProblem('ev-m-x.html', { argument: '2026-11-01', orthodoxy: '2026-11-01', citations: d }, s), 'citations-only re-review');
  assert.ok(pastorProblem('ev-m-x.html', { argument: d, orthodoxy: d, pastor: 'NOT YET' }, s), 'NOT YET is not a date');
  assert.ok(pastorProblem('ev-m-x.html', { argument: d, orthodoxy: d, pastor: '2026-11-01' }, s), 'pastor older than argument');
  assert.equal(pastorProblem('ev-m-x.html', { argument: d, orthodoxy: d, pastor: d }, s), null);
  assert.equal(pastorProblem('ev-m-x.html', { argument: '2026-11-01', orthodoxy: '2026-11-01' }, s), null);
  assert.equal(pastorProblem('other.html', { argument: d, orthodoxy: d }, s), null);
});

test('check-content-review CLI loads the pastor gate and passes a pastor-stamped Jesus-tab page', () => {
  const out = execFileSync('node', ['tools/check-content-review.mjs', 'library/john11.html'], { encoding: 'utf8' });
  assert.match(out, /pastor 20\d\d-\d\d-\d\d/);
});
