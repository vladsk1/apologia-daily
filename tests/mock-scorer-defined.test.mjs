/**
 * mock-scorer-defined.test.mjs
 *
 * Every mastery page (ev-m-*.html) has an "Explain It Back" box graded by
 * /api/tutor. When that endpoint cannot be reached, the page falls back to an
 * offline scorer, renderMockScore(), in its inline script. On several pages
 * that scorer is also a DOCTRINAL GUARD: its regexes stop an answer that says
 * the Father was crucified, or that Jesus was "merely a man", from passing.
 *
 * In October 2026 the Bronze/Silver/Gold mastery rebuilds regenerated those
 * scorers and silently dropped the lines that defined the guard variables
 * (FENCE, badSent and patri() on ev-m-god-crucified; t0 and badHit on
 * ev-m-jesus-messiah-claim; G and PUN on ev-m-laws; G on ev-m-mathematics).
 * The checks still NAMED them, so the scorer threw a ReferenceError the moment
 * it ran: no score, the button stuck on "Scoring…", and the guard not live.
 * Backlog row PEW-15.
 *
 * tests/inline-script-syntax.test.mjs could not see it — the script PARSES;
 * the names are undefined only at run time. So this test does two things:
 *
 *  1. STATIC: lists every identifier renderMockScore reads but does not declare,
 *     and fails unless each one is declared at the top level of one of the
 *     page's inline scripts, in a local script the page loads, or is a browser
 *     global. This covers every branch, including ones short-circuited by &&.
 *  2. RUNTIME: runs the scorer (alone, with a stub DOM) on the page's own prose
 *     and on a short answer, and fails if it throws. The page's own prose trips
 *     most of the scorer's regexes, so the guarded branches are actually taken.
 *
 * No dependencies: tests/lib/js-free-names.mjs is a small tokenizer, not a parser.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';
import { tokenize, findFunction, freeNamesOf, topLevelNames } from './lib/js-free-names.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const BROWSER_GLOBALS = new Set((
  'document window self globalThis Math Number String JSON Array Object Date RegExp Error ' +
  'TypeError Boolean Symbol Set Map WeakMap Promise console setTimeout clearTimeout setInterval ' +
  'clearInterval requestAnimationFrame parseInt parseFloat isNaN isFinite encodeURIComponent ' +
  'decodeURIComponent localStorage sessionStorage fetch navigator location alert confirm'
).split(' '));

const INLINE = /<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/gi;
const EXTERNAL = /<script[^>]*\bsrc=["']([^"']+)["']/gi;

const pages = readdirSync(ROOT).filter((f) => /^ev-m-.*\.html$/.test(f)).sort();

function load(file) {
  const html = readFileSync(path.join(ROOT, file), 'utf8');
  const inline = [...html.matchAll(INLINE)]
    .filter((m) => !/type\s*=\s*["'][^"']*(json|module)/i.test(m[1] || ''))
    .map((m) => m[2]);
  const external = [...html.matchAll(EXTERNAL)].map((m) => m[1])
    .filter((s) => !/^(https?:)?\/\//.test(s))
    .map((s) => path.join(ROOT, s.split(/[?#]/)[0]))
    .filter((p) => existsSync(p));
  const host = inline.find((s) => /function\s+renderMockScore\s*\(/.test(s));
  return { html, inline, external, host };
}

/** The scorer's own source text, `function renderMockScore(...){...}`. */
function scorerSource(host) {
  const toks = tokenize(host);
  const fn = findFunction(toks, 'renderMockScore');
  const start = host.lastIndexOf('function', toks[fn.params[0] - 2].i);
  const close = toks[fn.body[1]];
  return host.slice(start, close.i + 1);
}

test('the scan finds the mastery pages, and every one has an offline scorer', () => {
  assert.ok(pages.length >= 80, `expected the mastery pages, found ${pages.length}`);
  const missing = pages.filter((f) => !load(f).host);
  assert.deepEqual(missing, [], 'pages with no renderMockScore in an inline script');
});

test('renderMockScore reads no identifier that the page never defines', () => {
  const problems = [];
  for (const file of pages) {
    const { inline, external, host } = load(file);
    if (!host) continue;
    const defined = new Set(BROWSER_GLOBALS);
    for (const s of inline) for (const n of topLevelNames(s)) defined.add(n);
    for (const p of external) for (const n of topLevelNames(readFileSync(p, 'utf8'))) defined.add(n);
    const free = freeNamesOf(host, 'renderMockScore');
    const undefinedNames = free.filter((n) => !defined.has(n));
    if (undefinedNames.length) problems.push(`${file}: ${undefinedNames.join(', ')}`);
  }
  assert.deepEqual(problems, [],
    'renderMockScore refers to names defined nowhere on the page (it will throw a ReferenceError ' +
    'when /api/tutor is unreachable). Restore the definitions; see PEW-15 in docs/content-backlog.md.');
});

/** A stub element: every property read returns something harmless. */
function stubElement() {
  return { innerHTML: '', textContent: '', style: {}, classList: { add() {}, remove() {}, toggle() {} },
    scrollIntoView() {}, setAttribute() {}, appendChild() {} };
}

function pageProse(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ');
}

test('renderMockScore runs without throwing, on the page prose and on a short answer', () => {
  const problems = [];
  for (const file of pages) {
    const { html, host } = load(file);
    if (!host) continue;
    const src = scorerSource(host);
    const inputs = [pageProse(html), 'Jesus rose from the dead.', ''];
    for (const input of inputs) {
      const els = {};
      const sandbox = {
        document: { getElementById: (id) => (els[id] ||= stubElement()) },
        state: { explainLevel: 1, explainScore: 0 },
        updateDial() {},
      };
      try {
        vm.runInNewContext(`${src}\nrenderMockScore(__input);`, { ...sandbox, __input: input }, { timeout: 5000 });
        if (!/\/10/.test(els.scoreNum?.innerHTML || '')) {
          problems.push(`${file}: ran but showed no score (input length ${input.length})`);
        }
      } catch (e) {
        problems.push(`${file}: ${e.name}: ${e.message} (input length ${input.length})`);
      }
    }
  }
  assert.deepEqual(problems, []);
});
