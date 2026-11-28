/*
 * pastor-gate.mjs — which pages must carry a `pastor` date in their content-review stamp.
 *
 * The READER-IN-THE-PEW RULE (CLAUDE.md) makes the `apologia-pastor` lens pipeline step 4b. Until
 * 2026-11-29 that was a convention only: tools/check-content-review.mjs required `argument` and
 * `orthodoxy` and nothing stopped a session skipping the pastor lens. Owner ruling 2026-11-29: GitHub
 * must enforce it for the Jesus tab and the pages behind it.
 *
 * SCOPE — the Jesus tab (English):
 *   - ev-s3.html (the 26 cards);
 *   - every ev-m-<card>.html mastery page, one per `id="arg-<card>"` card in ev-s3.html;
 *   - each mastery page's PAIRED ESSAY: the library essay its <link rel="canonical"> names; if the canonical
 *     points at the mastery page itself (seven do), library/<card>.html. (ev-m-isaiah53 → messianic-prophecy.)
 *   Secondary links from a card to another tab's essay (shema, minimalfacts) are NOT in scope.
 *   The MK/ES mirrors are not in scope (owner decision not yet taken).
 *
 * RULE: a page in scope whose LATEST lens date (any date-valued stamp key except `pastor`) is on or after
 * PASTOR_FROM must also carry `pastor` as an ISO date (YYYY-MM-DD) no earlier than its `argument` date.
 * "NOT YET", "pending" or `true` do not count. Pages last reviewed before PASTOR_FROM are not failed;
 * they come under the rule when next re-reviewed and re-dated. An edit that does not re-date the stamp
 * (nav sync, boilerplate) is not affected — it is not a re-review. Never add a pastor date for a pass
 * that did not run.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const PASTOR_FROM = '2026-11-29';
export const REPO_ROOT = fileURLToPath(new URL('..', import.meta.url));
const ISO = /^\d{4}-\d{2}-\d{2}$/;

export function jesusTabSet(root = REPO_ROOT) {
  const p = (f) => join(root, f);
  if (!existsSync(p('ev-s3.html'))) throw new Error(`pastor-gate: ev-s3.html not found under ${root} — refusing to run with an empty scope`);
  const set = new Set(['ev-s3.html']);
  const card = readFileSync(p('ev-s3.html'), 'utf8');
  for (const m of card.matchAll(/id="arg-([a-z0-9_-]+)"/g)) {
    const mastery = `ev-m-${m[1]}.html`;
    if (!existsSync(p(mastery))) continue;
    set.add(mastery);
    const c = readFileSync(p(mastery), 'utf8').match(/<link rel="canonical" href="https:\/\/apologiadaily\.com\/(library\/[a-z0-9_-]+\.html)"/);
    const essay = c && existsSync(p(c[1])) ? c[1] : existsSync(p(`library/${m[1]}.html`)) ? `library/${m[1]}.html` : null;
    if (essay) set.add(essay);
  }
  return set;
}

/* The one stamp parser shared by the CLI and the test. Returns the parsed object, null if absent; throws if unparseable. */
export function parseStamp(text) {
  const m = text.match(/content-review:\s*(\{[^}]*\})/);
  return m ? JSON.parse(m[1]) : null;
}

/* Returns null when fine, or a reason string when the stamp breaks the rule. `stamp` is the parsed object. */
export function pastorProblem(file, stamp, set) {
  if (!set.has(file) || !stamp) return null;
  const dates = Object.entries(stamp).filter(([k, v]) => k !== 'pastor' && k !== 'by' && typeof v === 'string' && /^\d{4}-/.test(v)).map(([, v]) => v);
  const latest = dates.sort().pop() || '';
  if (latest < PASTOR_FROM) return null;
  const why = `Jesus-tab page re-reviewed ${latest}`;
  if (!ISO.test(String(stamp.pastor || ''))) return `${why} with no pastor date (apologia-pastor, pipeline step 4b, is required from ${PASTOR_FROM}; "NOT YET" blocks deploy)`;
  if (stamp.argument && ISO.test(stamp.argument) && stamp.pastor < stamp.argument) return `${why}: pastor date ${stamp.pastor} is older than the argument date ${stamp.argument} — the pastor lens has not read this text`;
  return null;
}
