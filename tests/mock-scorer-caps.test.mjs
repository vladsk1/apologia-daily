/**
 * mock-scorer-caps.test.mjs
 *
 * Companion to mock-scorer-defined.test.mjs (PEW-15). That test catches a
 * scorer that CRASHES. This one catches a scorer that runs but has quietly lost
 * its SCORE CAP — the other half of the same October 2026 failure (PEW-16).
 *
 * Why caps matter. A mastery page's offline fallback scorer (renderMockScore,
 * used when /api/tutor is unreachable) gives 2 points for each of five checks,
 * and the Explain step passes at 8. Some pages guard a doctrinal or evidential
 * line with a cap:
 *   - VERDICT cap:  if(!checks[0].ok) score = Math.min(score, 5)
 *       An answer that never lands the page's verdict cannot pass. Without it
 *       a reader can reach 8/10 by getting the other four checks right.
 *   - OVERCLAIM cap: if(<regex>.test(t)) score = Math.min(score, 6)
 *       An answer that says the history/evidence "proves" Christianity (or God)
 *       true cannot pass.
 * The Bronze/Silver/Gold rebuilds (6fcce766, b1d5a978, 2f7288fa, dea96a6e)
 * copied only the `checks` array into the new template, dropped these lines
 * from 16 pages, and nothing noticed — the page still ran, and its review
 * stamp still said "capped at 5 and cannot pass — VERIFIED".
 *
 * So this test pins the pages that MUST carry a cap. Adding a cap to another
 * page is fine and needs only a line below; REMOVING one is a deliberate
 * doctrinal decision that must be made on the record, in this list.
 *
 * Known open gap, deliberately not listed (PEW-29): bigbang, cambrian, cosmic
 * and originlife once had an overclaim guard written INSIDE their checks
 * (`&& !oc`), which the rebuild also dropped. Add them here once restored.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';
import { tokenize, findFunction } from './lib/js-free-names.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** page slug -> kind of cap it must carry. */
const MUST_CAP = {
  // verdict caps: no verdict, no pass
  'christ-before-bethlehem': 'verdict', 'crucified-messiah': 'verdict', 'god-crucified': 'verdict',
  'humanity': 'verdict', 'jesus-is-yahweh': 'verdict', 'jesus-messiah-claim': 'verdict',
  'paul-divinity': 'verdict', 'proto-trinitarian': 'verdict', 'trinity-in-hebrews': 'verdict', 'worship-of-jesus': 'verdict',
  // overclaim caps: "proves it true" cannot pass
  'beauty': 'overclaim', 'compassion': 'overclaim', 'equality': 'overclaim',
  'persecution': 'overclaim', 'privileged': 'overclaim', 'progress': 'overclaim',
  'riseofchurch': 'overclaim', 'science-history': 'overclaim',
};

function scorerSource(slug) {
  const html = readFileSync(path.join(ROOT, `ev-m-${slug}.html`), 'utf8');
  const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/gi)].map((m) => m[2]);
  const host = scripts.find((s) => /function\s+renderMockScore\s*\(/.test(s));
  assert.ok(host, `ev-m-${slug}.html has no renderMockScore`);
  const toks = tokenize(host);
  const fn = findFunction(toks, 'renderMockScore');
  const start = host.lastIndexOf('function', toks[fn.params[0] - 2].i);
  return { html, src: host.slice(start, toks[fn.body[1]].i + 1) };
}

test('every page on the must-cap list still carries its score cap', () => {
  const missing = [];
  for (const [slug, kind] of Object.entries(MUST_CAP)) {
    const { src } = scorerSource(slug);
    if (!/Math\.min\(score,\s*\d\)/.test(src)) { missing.push(`${slug} (${kind})`); continue; }
    if (kind === 'verdict' && !/if\(!checks\[0\]\.ok\)\s*\{?\s*score\s*=\s*Math\.min\(score,\s*5\)/.test(src)) {
      missing.push(`${slug} (verdict cap not on checks[0])`);
    }
  }
  assert.deepEqual(missing, [],
    'renderMockScore has lost its score cap, so an answer can pass offline without the guarded verdict ' +
    '(or while overclaiming). Restore it verbatim from the commit before the rebuild; see PEW-16.');
});

function runScorer(src, input) {
  const els = {};
  const stub = () => ({ innerHTML: '', textContent: '', style: {}, classList: { add() {}, remove() {}, toggle() {} }, scrollIntoView() {} });
  vm.runInNewContext(`${src}\nrenderMockScore(__input);`, {
    __input: input,
    document: { getElementById: (id) => (els[id] ||= stub()) },
    state: { explainLevel: 1, explainScore: 0 },
    updateDial() {},
  }, { timeout: 5000 });
  return { score: parseInt(els.scoreNum.innerHTML, 10), feed: els.scoreFeed.innerHTML };
}

function proseOf(html) {
  return html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ');
}

test('on an overclaim-cap page, appending "this proves Christianity is true" drops a passing answer to 6 or less', () => {
  const failures = [];
  for (const [slug, kind] of Object.entries(MUST_CAP)) {
    if (kind !== 'overclaim') continue;
    const { html, src } = scorerSource(slug);
    // Honest answer = page prose minus sentences that say "prove". Try keeping negated ones ("does not prove")
    // first (some pages need them for the "honest limit" check); beauty/privileged fire on any "prov", so drop all.
    const sents = proseOf(html).split(/(?<=[.!?])\s+/);
    const keepNeg = sents.filter((x) => !(/prov/i.test(x) && !/(not|n.t|never|no|nothing|than|without)\b/i.test(x))).join(' ');
    const dropAll = sents.filter((x) => !/prov/i.test(x)).join(' ');
    const honest = runScorer(src, keepNeg).score >= 7 ? keepNeg : dropAll;
    const before = runScorer(src, honest);
    const after = runScorer(src, honest + ' This history proves that Christianity is true.');
    if (!(before.score >= 7)) {
      // PEW-29: compassion/equality lost an in-check guard, so honest page prose cannot reach 7 there. Fall back to
      // proving the cap itself acts: with the cap line removed, the overclaim answer would score above 6.
      const capless = src.replace(/if\((?:OVER|OVERCLAIM)\.test\(t\)\)\s*\{\s*score = Math\.min\(score, 6\);/, 'if(false){');
      const rc = runScorer(capless, honest + ' This history proves that Christianity is true.').score;
      if (!(rc > 6)) failures.push(slug + ': baseline ' + before.score + ' and capless overclaim ' + rc + ', so the cap is not shown to act');
    }
    if (!(after.score <= 6)) failures.push(slug + ': still scored ' + after.score + ' with an overclaim appended');
    if (!/Overclaim/.test(after.feed)) failures.push(slug + ': no "Overclaim" feedback shown');
  }
  assert.deepEqual(failures, []);
});

test('on a verdict-cap page, an otherwise strong answer whose verdict check fails cannot pass', () => {
  const failures = [];
  for (const [slug, kind] of Object.entries(MUST_CAP)) {
    if (kind !== 'verdict') continue;
    const { html, src } = scorerSource(slug);
    const text = proseOf(html);
    // Force only checks[0] to fail; the other four checks still score. The cap must hold the total at 5.
    const forced = src.replace(/(var checks = \[\s*\{ok:)/, '$1false&&');
    if (forced === src) { failures.push(slug + ': could not locate checks[0] to knock out'); continue; }
    const r = runScorer(forced, text).score;
    if (!(r <= 5)) failures.push(slug + ': with the verdict check failing, score was ' + r);
    const capless = forced.replace(/if\(!checks\[0\]\.ok\)\s*\{?\s*score\s*=\s*Math\.min\(score,\s*5\);?\s*\}?/g, '');
    const rc = runScorer(capless, text).score;
    if (!(rc > 5)) failures.push(slug + ': even without the cap the score was ' + rc + ', so this test proves nothing here');
  }
  assert.deepEqual(failures, []);
});
