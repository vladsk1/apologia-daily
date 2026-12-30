// Content-pipeline invariants that protect the gates themselves.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, globSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { runOffline, CASES } from '../tools/test-crisis-routing.mjs';
import { isBoilerplateLine, dropDateModifiedOnlyPairs } from '../tools/check-stamp-integrity.mjs';
import { latestReviewDate, syncHtml } from '../tools/sync-date-modified.mjs';

// Every /answers/* opening must LEAD WITH THE ANSWER — the short-form rule.
// The lint is a curated regex net for known front-loaded-opening tells; it
// exits non-zero (throwing here) if any answer opens by conceding/steelmanning
// before answering. Complements the apologia-argument gate.
test('no answer opens with a front-loaded tell (leads with the answer)', () => {
  assert.doesNotThrow(
    () => execFileSync('node', ['tools/check-answer-openings.mjs'], { cwd: process.cwd(), stdio: 'pipe' }),
    'an /answers/* entry opens front-loaded — run: node tools/check-answer-openings.mjs',
  );
});

// No /answers/* entry may carry an un-reviewed OVER-CONCESSION / unearned symmetry
// toward a rival or heterodox view — in ANY paragraph or the meta subtitle, not
// just the opening. This is the gap that let the "Are Mormons/JWs Christians?"
// concessions ship (they led with the correct "no," so the openings lint passed).
// Complements the apologia-argument/-neutrality/-orthodoxy pull-quote test.
test('no answer carries an over-concession tell (whole answer + meta)', () => {
  assert.doesNotThrow(
    () => execFileSync('node', ['tools/check-answer-concessions.mjs'], { cwd: process.cwd(), stdio: 'pipe' }),
    'an /answers/* entry over-concedes — run: node tools/check-answer-concessions.mjs',
  );
});

// No served page may attribute wording to a source ("which he called …", "in
// his own words …", "as X put it …") with a long phrase left OUTSIDE quotation
// marks. This is the blind spot that let a certified Frederick Douglass
// misquotation ship on library/abolition.html (2026-09-07): the citations agent
// verifies QUOTED strings, so a quote-shaped phrase left unquoted was invisible
// to it. Forcing such wording into quotes is what makes it checkable. Baselined
// paraphrases are accepted on-record; a NEW unquoted attribution fails.
test('no new quote-shaped-but-unquoted attribution (Douglass-misquote guard)', () => {
  assert.doesNotThrow(
    () => execFileSync('node', ['tools/check-unquoted-attributions.mjs'], { cwd: process.cwd(), stdio: 'pipe' }),
    'a source is quoted-in-effect without quotation marks — run: node tools/check-unquoted-attributions.mjs',
  );
});

// Every indexable content page (library essays + answers flywheel) must be in
// sitemap.xml, and no sitemap URL may point at a deleted file. Catches the
// legacy.html class of bug — a live, self-canonical, certified essay that
// silently fell out of the sitemap with nothing to flag it. Retired pages are
// exempt automatically when they 301 in vercel.json.
test('every indexable library/answers page is in the sitemap (no orphans, no stale entries)', () => {
  assert.doesNotThrow(
    () => execFileSync('node', ['tools/check-sitemap-parity.mjs'], { cwd: process.cwd(), stdio: 'pipe' }),
    'a page is missing from or stale in sitemap.xml — run: node tools/check-sitemap-parity.mjs',
  );
});

// The deterministic crisis backstop must catch every unmistakable first-person
// crisis phrasing and stay silent on ordinary questions. This extracts the LIVE
// regex from lib/crisis.js (it moved there from api/ask.js on 2026-08-10, so all
// six free-text endpoints share one backstop) and asserts it against the labeled
// corpus, so a regression in the regex — or its accidental removal — fails CI.
// That each endpoint actually CALLS it is a separate guard, in
// tests/crisis-guard.test.mjs; the regex being right is worthless if nothing
// consults it, which was the state of tutor/debate/devotional/feedback/
// submit-question until then.
// The full end-to-end classifier path is exercised separately by
// `node tools/test-crisis-routing.mjs --live` (needs the deployed endpoint).
test('crisis backstop regex matches its labeled corpus (deterministic layer)', () => {
  const results = runOffline();
  const failed = results.filter((r) => !r.ok);
  assert.equal(
    failed.length, 0,
    `crisisBackstop misroutes ${failed.length} case(s): ${failed.map((r) => `"${r.msg}"`).join(', ')} — run: node tools/test-crisis-routing.mjs`,
  );
  // Guard against the corpus being gutted to trivially pass.
  assert.ok(CASES.filter((c) => c.backstop).length >= 6, 'crisis corpus lost its backstop-positive cases');
});

// Every content-review stamp must be valid JSON. A stamp with an unescaped inner
// double-quote silently breaks the gate's parser (the 2026-07-14 finding).
test('every content-review stamp parses as valid JSON', () => {
  const files = [
    ...globSync('library/**/*.html'),
    ...globSync('ev-s*.html'),
    'worldviews.html', 'what-we-believe.html', 'api/ask.js',
  ];
  for (const f of files) {
    let txt;
    try { txt = readFileSync(f, 'utf8'); } catch { continue; }
    const m = txt.match(/content-review:\s*(\{.*\})/);
    if (!m) continue; // unstamped is the content-review GATE's job, not this test's
    assert.doesNotThrow(() => JSON.parse(m[1]), `${f}: content-review stamp is not valid JSON`);
  }
});

// api/ask.js is the live AI's guardrail prompt. A future edit must not silently
// gut the non-negotiables. This is a presence check, not a semantic one.
test('api/ask.js retains its core orthodoxy guardrails', () => {
  const ask = readFileSync(new URL('../api/ask.js', import.meta.url), 'utf8').toLowerCase();
  const required = [
    'classical christian orthodoxy',
    'orthodoxy outranks charity',
    'final self-check',
    'salvation through christ alone',
    'begins to exist',        // the Kalam wording rule ("...that BEGINS to exist has a cause")
    'denominational neutrality',
    'build the case on believing scholarship',  // READER-IN-THE-PEW block (PEW-6, 2026-12-03)
    'a dissent is never left standing',
    'inspiration-safe',
    'the honesty floor',
  ];
  for (const s of required) assert.ok(ask.includes(s), `api/ask.js is missing a guardrail: "${s}"`);
});

// The argument-briefs retrieval layer (briefs/ -> lib/briefs-verified.js -> api/ask.js)
// must stay safe: only twice-gated briefs may reach the live module, and the build
// output must be in sync. This is the /sources-style trust boundary for briefs.
test('argument-briefs index is in sync (build is deterministic)', () => {
  assert.doesNotThrow(
    () => execFileSync('node', ['tools/build-briefs-index.mjs', '--check'], { cwd: process.cwd(), stdio: 'pipe' }),
    'briefs build is stale — run: node tools/build-briefs-index.mjs',
  );
});

test('lib/briefs-verified.js contains ONLY twice-gated briefs (no ungated leak to live)', async () => {
  const data = JSON.parse(readFileSync(new URL('../briefs/_data.json', import.meta.url), 'utf8'));
  const { VERIFIED_BRIEFS } = await import('../lib/briefs-verified.js');
  const gatedIds = new Set(
    data.filter((b) => b.reviewed && b.reviewed.argument && b.reviewed.orthodoxy).map((b) => b.id),
  );
  for (const b of VERIFIED_BRIEFS) {
    assert.ok(gatedIds.has(b.id), `ungated brief "${b.id}" leaked into the live module`);
  }
  // Every entry must carry the required fields + a reviewed object (stamped or not).
  for (const b of data) {
    for (const k of ['id', 'topic', 'tags', 'framing', 'from', 'reviewed']) {
      assert.ok(k in b, `brief "${b.id || '?'}" missing "${k}"`);
    }
    assert.ok(b.reviewed && typeof b.reviewed === 'object', `brief "${b.id}" reviewed must be an object`);
  }
});

// Retrieval tuning battery: on-topic questions must surface a brief, and clearly
// off-topic / intra-Christian-dispute questions must surface NONE (so the model
// just answers normally). Guards recall AND precision against a future STOP-word or
// threshold regression. Not exhaustive — a representative net.
test('brief retrieval fires on-topic and stays silent off-topic', async () => {
  const { retrieveBriefs } = await import('../lib/retrieve-briefs.js');
  const onTopic = [
    'Is Jesus God?',
    'Did Jesus ever actually claim to be God?',
    'Isnt the Trinity a logical contradiction?',
    'Does fine tuning prove the universe was designed?',
    'What caused the universe to exist?',
    'Was Jesus just copied from Mithras and Osiris?',
    'Did the disciples hallucinate seeing Jesus?',
    'How was the 1 Corinthians 15 creed dated so early?',
    'Why does God allow suffering?',
    'Where does morality come from without God?',
    'Can we trust the New Testament manuscripts?',
    'Do Muslims and Christians worship the same God?',
    'Are Mormons Christians?',
    'Wasnt Jesus just a good moral teacher?',
  ];
  const offTopic = [
    'what is the best pizza topping',
    'How do I stay motivated to exercise?',
    'Should I get baptized as an infant or adult?',  // intra-Christian dispute — no brief
    'who was Pontius Pilate',
    'Are Catholics Christians?',                      // intra-Christian — no brief (not Mormon/JW)
    'What do Christians believe about heaven?',
    'how do I forgive someone',
  ];
  for (const q of onTopic) {
    assert.ok(retrieveBriefs(q, 1).length === 1, `expected a brief for on-topic question: "${q}"`);
  }
  for (const q of offTopic) {
    assert.ok(retrieveBriefs(q, 1).length === 0, `expected NO brief for off-topic question: "${q}"`);
  }
});

// The briefs instruction block must keep the framing OPTIONAL and subordinate to the
// guardrails — a future edit must not turn it into a script the model must follow.
test('api/ask.js keeps the argument-brief block optional + guardrail-subordinate', () => {
  const ask = readFileSync(new URL('../api/ask.js', import.meta.url), 'utf8');
  const ask_l = ask.toLowerCase();
  assert.ok(ask.includes('buildBriefsBlock'), 'the briefs block builder is missing');
  assert.ok(ask.includes('retrieveBriefs'), 'brief retrieval is not wired');
  const required = [
    'optional',                       // the framing is optional background
    'ignore it',                      // the model may ignore it
    'never overrides a guardrail',    // guardrails win
    'not a quotable source',          // not to be quoted verbatim
  ];
  for (const s of required) assert.ok(ask_l.includes(s), `briefs block missing its safety instruction: "${s}"`);
});

// The stamp-integrity boilerplate classifier decides whether a changed diff line
// on a gated page is non-doctrinal (nav/SEO/script-include → ignore) or doctrinal
// prose (→ flag "edited after certification"). A regression here would either spam
// false flags (SEO edits) or, worse, silently pass a doctrinal edit. isBoilerplateLine
// takes a raw diff line (leading +/-). JSON-LD is deliberately NOT boilerplate: the
// FAQPage schema mirrors the essays' doctrinal FAQ answers.
test('stamp-integrity classifier: SEO/nav/script lines are boilerplate, doctrinal prose is not', () => {
  // boilerplate (must be ignored by the stamp check)
  const boilerplate = [
    '+  <title>Christian Answers to Islam | Apologia Daily</title>',
    '-<title>Old Title</title>',
    '+<meta name="description" content="x">',
    '+<link rel="canonical" href="https://apologiadaily.com/x">',
    '+<script src="/library/active-reading.js" defer></script>',
    '+  <script src="/library/orthonote.js" defer></script>',
    '+<li><a href="/x">Nav link</a></li>',
    // a link-only <p>: the "Read the quick answer ->" cross-link. Removing one when
    // an answer category was pulled flagged library/evil.html as a doctrinal edit.
    '-  <p class="art-shortanswer" style="font-size:.92rem"><a href="/answers/x.html" style="color:#1e4278">Short on time? Read the quick answer &rarr;</a></p>',
    '+   ',
    '+  <!-- content-review: {"argument":"2026-07-25","orthodoxy":"2026-07-25","by":"x"} -->',
    // BreadcrumbList is the ONE exempt schema type: page names and URLs, no
    // argument. Added 2026-08-29 after a single SEO commit flagged 76 essays on
    // nothing but this line. Every other @type stays flaggable — see below.
    '+<script type="application/ld+json">{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://apologiadaily.com/"}, {"@type": "ListItem", "position": 2, "name": "Evidence Library", "item": "https://apologiadaily.com/evidence-library.html"}, {"@type": "ListItem", "position": 3, "name": "How the Old Testament Foreshadows Jesus (Typology)"}]}</script>',
  ];
  for (const l of boilerplate) assert.equal(isBoilerplateLine(l), true, `should be boilerplate: ${l}`);

  // doctrinal prose + JSON-LD (must NOT be treated as boilerplate → still flaggable)
  const doctrinal = [
    '+<p>The Son is fully and eternally God, co-equal with the Father.</p>',
    '-<p>Jesus only appeared to die on the cross.</p>',
    '+<script type="application/ld+json">{"@type":"FAQPage","mainEntity":[{"text":"the Son is God"}]}</script>',
    '+<h2>Why the resurrection is the best explanation</h2>',
    // a <p> carrying prose AND a link must still trip the flag — the link-only
    // exemption above is deliberately tight.
    '+<p>The empty tomb is attested early; see <a href="/library/emptytomb.html">the deep dive</a>.</p>',
    // The breadcrumb exemption is keyed to the schema TYPE and must not become a
    // doorway for doctrine. A graph that bundles a breadcrumb WITH FAQPage still
    // trips the flag; so does prose that merely names the type.
    '+<script type="application/ld+json">{"@graph":[{"@type": "BreadcrumbList", "itemListElement":[{"@type":"ListItem","name":"Home"}]},{"@type":"FAQPage","mainEntity":[{"text":"the Son is God"}]}]}</script>',
    '+<script type="application/ld+json">{"@type": "Article", "articleBody": "Jesus is not God."}</script>',
    '+<p>Our BreadcrumbList "@type": "BreadcrumbList" trail is fine but the Son is a creature.</p>',
  ];
  for (const l of doctrinal) assert.equal(isBoilerplateLine(l), false, `should NOT be boilerplate: ${l}`);
});

/* The script-body half of the same classifier, added 2026-07-29.
 *
 * Before this, ANY changed line inside an inline <script> counted as doctrinal,
 * so one commit (0747dca97 — widening a fetch() call to pass the essay body to
 * the tutor) flagged 58 essays at once and the report became noise nobody read.
 *
 * The fix must not overshoot in the other direction. The most doctrinal strings
 * on the site live in script bodies: ARG_PREMISES is POSTed to /api/tutor as the
 * rubric a reader is GRADED against and printed into a share-card PNG; `cards`
 * is built for memorisation; the mock-scorer `checks` miss-text tells a reader
 * what to say. The 2026-07-29 re-gate found almost every surviving defect in
 * exactly those arrays. So this test pins BOTH directions: plumbing is ignored,
 * doctrine in the same <script> block is still flagged. */
test('stamp-integrity classifier: JS plumbing is boilerplate, doctrine inside a <script> is not', () => {
  const plumbing = [
    // the literal line from 0747dca97 that produced 58 false flags
    "+    var _ab=document.querySelector('.art-body')||document.querySelector('main.art');var _ex=_ab?(_ab.innerText||_ab.textContent||'').replace(/\\s+/g,' ').trim().slice(0,16000):'';var r=await fetch('/api/tutor',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,argument:AD_ARG,category:'Evidence Library',excerpt:_ex})});",
    "+  var fc = document.querySelector('.flashwrap') || document.getElementById('flash') || null;",
    "+  document.getElementById('flash').classList.remove('flipped');",
    "+    const ARG_ID = location.pathname.split('/').pop().replace('ev-m-','').replace('.html','');",
  ];
  for (const l of plumbing) assert.equal(isBoilerplateLine(l), true, `should be plumbing: ${l.slice(0, 70)}…`);

  const doctrineInScript = [
    // ARG_PREMISES — the grading rubric and the share-card text
    "+  'The Watchtower teaches Jesus is Michael - Jehovahs first creation - resting on the NWTs John 1:1.',",
    // a flashcard answer — the memorised layer
    "+  {q:'Run the worship test.', a:'Rev 22:9 - an angel REFUSES worship: worship God. Heb 1:6 - all Gods angels worship the SON.'},",
    // mock-scorer miss text — what the reader is coached to say
    "+    {ok:/(worship|thomas)/i.test(t), hit:'You ran the worship test', miss:'Run worship - angels refuse it, the Son receives it'},",
  ];
  for (const l of doctrineInScript) assert.equal(isBoilerplateLine(l), false, `should stay flaggable: ${l.slice(0, 70)}…`);
});

test("What's New feed is generated, in sync, and every link resolves", () => {
  // The feed was hand-maintained and went six weeks stale on five entries from
  // 2026-06-15 while ~100 answers and dozens of essays shipped — on a page linked
  // from the nav of every page. It is now generated from the content-review
  // stamps; these guard that it stays that way.
  const ROOT2 = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const page = readFileSync(path.join(ROOT2, 'whats-new.html'), 'utf8');

  const s = page.indexOf('/* whats-new:start */');
  const e = page.indexOf('/* whats-new:end */');
  assert.ok(s !== -1 && e !== -1 && e > s, 'generated markers missing from whats-new.html');
  const block = page.slice(s, e);

  const entries = [...block.matchAll(/date:\s*'(\d{4}-\d{2}-\d{2})'/g)].map((m) => m[1]);
  assert.ok(entries.length >= 8, `expected a populated feed, found ${entries.length} entries`);

  // Newest first — the page relies on this ordering for its "New" badges.
  const sorted = [...entries].sort().reverse();
  assert.deepEqual(entries, sorted, 'feed entries must be newest-first');

  // A changelog that links to a 404 is worse than no changelog.
  for (const [, href] of block.matchAll(/link:\s*'([^']+)'/g)) {
    assert.ok(existsSync(path.join(ROOT2, href)), `What's New links to a missing page: ${href}`);
  }

  // No batch re-gate may flood the feed with one afternoon's work.
  const perDate = entries.reduce((m, d) => m.set(d, (m.get(d) || 0) + 1), new Map());
  for (const [d, n] of perDate) {
    assert.ok(n <= 4, `${n} entries share ${d}; the per-date cap is 4`);
  }

  // The page must not promise a cadence it cannot keep.
  assert.ok(!/added to Apologia Daily regularly/i.test(page),
    'the page should not promise a publishing cadence');
});

test("What's New decodes HTML entities from source titles and descriptions", () => {
  // Shipped bug: source meta descriptions are HTML and contain &mdash;, &quot;
  // and friends. The generator copied them raw, and the page renders each entry
  // through escapeHtml(), which turned the leading & into &amp; -- so readers
  // saw the literal text "&mdash;" mid-sentence on a live page.
  const ROOT3 = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const page = readFileSync(path.join(ROOT3, 'whats-new.html'), 'utf8');
  const block = page.slice(page.indexOf('/* whats-new:start */'), page.indexOf('/* whats-new:end */'));

  const raw = block.match(/&[a-zA-Z]+;|&#x?[0-9a-fA-F]+;/g) || [];
  assert.deepEqual(raw, [],
    `generated feed contains undecoded HTML entities: ${[...new Set(raw)].join(', ')}`);

  // And the decoder itself still behaves, including the double-decode trap.
  const src = readFileSync(path.join(ROOT3, 'tools', 'build-whats-new.mjs'), 'utf8');
  const fn = src.match(/function decodeEntities\(str\) \{[\s\S]*?\n\}/);
  assert.ok(fn, 'decodeEntities() missing from build-whats-new.mjs');
  const decode = new Function(fn[0] + '; return decodeEntities;')();
  assert.equal(decode('a&mdash;b'), 'a\u2014b');
  assert.equal(decode('&#x2014;'), '\u2014');
  assert.equal(decode('Q&amp;A'), 'Q&A');
  assert.equal(decode('&amp;mdash;'), '&mdash;', '&amp; must decode last, or this double-decodes');
});

test('the "five review stages" claim matches the process it points to', () => {
  // Three places now assert "five": index.html's meta description, the homepage
  // trust strip, and editorial-standards.html's process list. Only the LIST is a
  // real source of truth -- it is the thing a reader clicks through to check.
  // The other two are hard-coded (every other figure in the strip is counted from
  // the repo by tools/update-trust-numbers.mjs, but a pipeline stage cannot be
  // counted mechanically). So if the published process is ever expanded or
  // trimmed, the marketing claim silently overstates or understates it -- exactly
  // the drift editorial-standards.html's own corrections log exists to catch.
  const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const standards = readFileSync(path.join(R, 'editorial-standards.html'), 'utf8');
  const home = readFileSync(path.join(R, 'index.html'), 'utf8');

  const list = standards.match(/<ol class="steps">([\s\S]*?)<\/ol>/);
  assert.ok(list, 'editorial-standards.html no longer has the <ol class="steps"> process list');
  const stages = (list[1].match(/<li[\s>]/g) || []).length;

  assert.equal(stages, 5,
    `editorial-standards.html now publishes ${stages} review stages, but the homepage ` +
    `meta description and trust strip both claim five. Update all three together.`);

  assert.match(home, /no essay is published until it clears five review stages/,
    'the homepage meta description should state the review-stage claim');
  // Match the FIGURE next to the label, not the label's exact wording — the label
  // is copy and will be reworded; the "5" is the claim and must not drift.
  assert.match(home, /<span class="stat-num">5<\/span>\s*<span class="stat-lbl">Review stages/,
    'the trust strip should carry the review-stage figure');
});

test('Trinity and deity pocket cards each carry a oneness anchor', () => {
  // WHY: the 2026-07-28 gate found the same defect three times — an anti-heresy
  // card leaning so hard against one error that it lands in its opposite. The
  // `modalism` card asserted personal distinction four times and never once said
  // "one God"; `ot_trinity` lost its only unity statement when a bullet was
  // retired, leaving four bullets that read as two YHWHs. Each was individually
  // defensible and collectively ditheist — and a pocket card is read ALONE, as an
  // exported image, with no essay around it.
  //
  // No phrase list catches that: the defect is an ABSENCE. This is the structural
  // version of the check, and it is cheap.
  const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const src = readFileSync(path.join(R, 'pocket-cards.html'), 'utf8');
  const i = src.indexOf('var ARGS = {');
  const j = src.indexOf('\n  };', i);
  assert.ok(i > -1 && j > i, 'pocket-cards.html ARGS block not found');
  const ARGS = new Function(src.slice(i, j + 5) + '; return ARGS;')();

  // Any of these settles that we are describing ONE God.
  const ONENESS = /one God|one divine|one essence|single God|the one God|not three gods|monotheis/i;

  const offenders = [];
  for (const cat of ['trinity', 'jesus']) {
    for (const card of ARGS[cat] || []) {
      const whole = [card.title, card.tagline, ...card.points, card.question].join(' ');
      // Only cards that actually press plurality need the anchor.
      const pressesPlurality = /three|persons|Father and (the )?Son|Spirit/i.test(whole);
      if (pressesPlurality && !ONENESS.test(whole)) offenders.push(card.id);
    }
  }

  assert.deepEqual(offenders, [],
    `these cards press personal distinction with no statement that God is one — ` +
    `read alone as a shared image they are indistinguishable from ditheism: ${offenders.join(', ')}`);
});

/* The retired-claims registry, added 2026-07-29.
 *
 * When a certified essay retires an argument, the argument does not only live in the
 * essay. One retired Islam argument was found alive on SEVEN surfaces that day — the
 * essay, its mastery page, that page's flashcard deck, a quiz in daily-mix.html where
 * it was the GRADED CORRECT ANSWER, two cards in worldviews.html, the active-reading
 * data and the daily-args feed. Every one was found because someone happened to look.
 *
 * This pins the two properties that make the registry worth having: the entries stay
 * well-formed (a claim with no `instead` is a flag a future session cannot act on),
 * and the matcher actually catches a retired string while respecting `allow`. */
test('retired-claims registry is well-formed and every entry says what to say instead', async () => {
  const raw = JSON.parse(
    readFileSync(new URL('../tools/retired-claims.json', import.meta.url), 'utf8'));
  assert.ok(Array.isArray(raw.claims) && raw.claims.length > 0, 'registry has no claims');

  const ids = new Set();
  for (const c of raw.claims) {
    for (const field of ['id', 'retired', 'what', 'why', 'instead']) {
      assert.ok(typeof c[field] === 'string' && c[field].trim(),
        `claim ${c.id || '(unnamed)'} is missing "${field}" — a flag nobody can act on`);
    }
    assert.ok(!ids.has(c.id), `duplicate claim id: ${c.id}`);
    ids.add(c.id);
    assert.ok(Array.isArray(c.patterns) && c.patterns.length,
      `claim ${c.id} has no patterns`);
    for (const p of c.patterns) {
      assert.doesNotThrow(() => new RegExp(p, 'gi'), `claim ${c.id}: bad regex ${p}`);
    }
    assert.ok(Array.isArray(c.allow), `claim ${c.id}: "allow" must be an array`);
  }
});

/* Executes the corpora recorded on claim-shaped entries.
 *
 * The `quranic-title-compounds` regex was mis-tuned FIVE times on 2026-07-29 — verb-anchored so it
 * could not see "affirms that Jesus is"; a forward-only negation guard that fired on our own
 * corrective; a gap class that stopped at an HTML tag; no "nowhere", so it flagged the correct
 * refutation "The Qur'an nowhere calls Jesus the Word of God"; and finally bare adjacency, which
 * fired on our own essay's orthodox "Christ, the eternal Word of God". Every one of those would
 * have been caught in a second by cases that were, by then, already written down beside the regex
 * in a prose note. A test case in a comment is not a test. This runs them.
 *
 * must_not_fire carries as much weight as must_fire: a net that flags our own refutations is a net
 * that gets ignored, which is how check-stamp-integrity reached 59 unread flags. */
test('retired-claims: every claim-shaped entry passes its recorded corpus, both directions', async () => {
  const raw = JSON.parse(
    readFileSync(new URL('../tools/retired-claims.json', import.meta.url), 'utf8'));

  const withCorpus = raw.claims.filter((c) => c.corpus);
  assert.ok(withCorpus.length > 0, 'no claim carries an executable corpus');

  for (const c of raw.claims) {
    assert.ok(c.netting === 'claim' || c.netting === 'phrase',
      `claim ${c.id}: "netting" must be "claim" or "phrase"`);
    // A claim-shaped net is the one that generalises, so it is the one that must be pinned.
    if (c.netting === 'claim') {
      assert.ok(c.corpus && Array.isArray(c.corpus.must_fire) && c.corpus.must_fire.length,
        `claim ${c.id} is netting:"claim" but carries no corpus.must_fire`);
      assert.ok(Array.isArray(c.corpus.must_not_fire) && c.corpus.must_not_fire.length,
        `claim ${c.id}: corpus needs must_not_fire — a net that flags our own refutations gets ignored`);
    }
  }

  for (const c of withCorpus) {
    const res = c.patterns.map((p) => new RegExp(p, 'i'));
    for (const t of c.corpus.must_fire) {
      assert.ok(res.some((r) => r.test(t)),
        `claim ${c.id}: pattern set MISSES a retired wording it must catch:\n    ${t}`);
    }
    for (const t of c.corpus.must_not_fire) {
      assert.ok(!res.some((r) => r.test(t)),
        `claim ${c.id}: pattern set FALSE-POSITIVES on text it must leave alone:\n    ${t}`);
    }
  }
});

test('retired-claims matcher catches a retired string and honours the allow list', async () => {
  const { findHits } = await import('../tools/check-retired-claims.mjs');
  // "never a strawman" is registered with an empty allow list.
  const corpus = {
    'fake-page.html': 'Each objection gets its strongest form first — never a strawman — then the reply.',
    'ok-page.html': 'Each objection is stated as you will actually meet it, then answered.',
  };
  const hits = findHits(Object.keys(corpus), (f) => corpus[f]);
  assert.ok(hits.some((h) => h.file === 'fake-page.html'),
    'matcher failed to catch a registered retired claim');
  assert.ok(!hits.some((h) => h.file === 'ok-page.html'),
    'matcher flagged clean text');
});

/* KEEN-14 (2026-11-18): the scan was English-only, and two retired "divine Son of Man of
 * Daniel 7" sentences survived on ev-s3.es.html after the English was fixed. The Spanish
 * mirrors write accents as HTML entities about half the time, so the matcher decodes them;
 * this pins both the decoding and the MK/ES nets, using the real retired sentences. */
test('retired-claims matcher catches retired claims on the MK/ES mirrors, entity-encoded or not', async () => {
  const { findHits, decodeEntities } = await import('../tools/check-retired-claims.mjs');
  assert.equal(decodeEntities('adoraci&oacute;n Jes&uacute;s &iquest;No? se&ntilde;or'),
    'adoración Jesús ¿No? señor');
  const corpus = {
    // ev-s3.es.html as it stood before 2026-11-17 — entity-encoded, exactly as served.
    'es-entities.html': 'el cargo de blasfemia se bas&oacute; en la afirmaci&oacute;n de Jes&uacute;s de ser el divino Hijo del Hombre de Daniel 7.',
    // ev-s3.mk.html as it stood before 2026-09-26.
    'mk.html': 'обвинението за хула се засновало на тврдењето на Исус дека е божествениот Син Човечки од Даниел 7.',
    // The certified replacements must stay silent. (es-ok updated 2026-11-18, WIG-15 (a): the earlier
    // 'el homenaje que se debe a un soberano' gloss was itself retired as pelach-merely-royal-homage;
    // this is the certified titles.html gloss that replaced it on ev-s3.es.html.)
    'es-ok.html': 'el servicio de todos los pueblos (el arameo pelach de Daniel &mdash; un verbo de servicio religioso que Daniel usa tanto de servir a dioses falsos como al Dios verdadero, as&iacute; que establece homenaje c&uacute;ltico sin zanjar qui&eacute;n lo recibe)',
    'mk-ok.html': 'Исус го споделува божествениот престол (3:21, 22:1-3), го прима обожавањето на секое создание (5:13)',
  };
  const hits = findHits(Object.keys(corpus), (f) => corpus[f]);
  for (const f of ['es-entities.html', 'mk.html']) {
    assert.ok(hits.some((h) => h.file === f && h.claim.id === 'daniel7-figure-is-divine'),
      `retired Daniel 7 claim not caught on ${f}`);
  }
  for (const f of ['es-ok.html', 'mk-ok.html']) {
    assert.ok(!hits.some((h) => h.file === f), `certified mirror text flagged on ${f}`);
  }
});

/* BAR-43 (2026-11-22): the no-group-hallucination guard was English-only, while the same flat claim
 * ("they do not occur in groups") had been live on ev-s2.mk/es and ev-s3.es until Batch D. Pins the MK/ES
 * nets with the real retired sentences (ES entity-encoded, as served) and the certified replacements. */
test('retired-claims matcher catches the flat no-group-hallucination claim on MK/ES mirrors', async () => {
  const { findHits } = await import('../tools/check-retired-claims.mjs');
  const corpus = {
    'mk.html': 'Клиничките халуцинации се приватни доживувања — колку што клиничката психологија има документирано, тие не се случуваат во групи.',
    'es-entities.html': 'las alucinaciones cl&iacute;nicas son experiencias privadas que no pueden ser compartidas simult&aacute;neamente por cientos de personas.',
    'mk-ok.html': 'халуцинациите се, по правило, приватни и индивидуални, а колективна халуцинација од видот што хипотезата за визии ѝ е потребна тука нема утврдена клиничка основа.',
    'es-ok.html': 'Contra el primer camino: hay experiencias extáticas compartidas documentadas, pero en ellas las personas no ven numéricamente el mismo objeto; no tiene base cl&iacute;nica establecida.',
  };
  const hits = findHits(Object.keys(corpus), (f) => corpus[f]);
  for (const f of ['mk.html', 'es-entities.html']) {
    assert.ok(hits.some((h) => h.file === f && h.claim.id === 'no-group-hallucination-cases'),
      `retired no-group-hallucination claim not caught on ${f}`);
  }
  for (const f of ['mk-ok.html', 'es-ok.html']) {
    assert.ok(!hits.some((h) => h.file === f), `certified mirror text flagged on ${f}`);
  }
});

// ── footnote apparatus ────────────────────────────────────────────────────────
// Pins the two false-positive sources that made the first version of
// check-footnote-integrity.mjs report 29 of 84 files broken when only 2 were,
// plus the real bug it was written to catch. See the tool's header for the story.

test('footnote checker catches a half-finished renumber (self-citing note)', async () => {
  const { auditFile } = await import('../tools/check-footnote-integrity.mjs');
  const html = `<p>a<sup>1</sup> b<sup>2</sup></p>
    <h2>Footnotes</h2><ol>
    <li>First.</li>
    <li>See Whittingham (note 2) for the survey.</li>
    </ol>`;
  const r = auditFile('t.html', html);
  assert.ok(r.problems.some((p) => /cites ITSELF/.test(p)),
    'a note pointing at itself must be caught — this is the exact bug of 2026-08-07');
});

test('footnote checker resolves dangling cross-references', async () => {
  const { auditFile } = await import('../tools/check-footnote-integrity.mjs');
  const html = `<p>a<sup>1</sup></p><h2>Footnotes</h2><ol><li>See note 9.</li></ol>`;
  const r = auditFile('t.html', html);
  assert.ok(r.problems.some((p) => /does not exist/.test(p)),
    'a pointer to a non-existent note must be caught');
});

test('footnote checker does NOT treat exponents as markers', async () => {
  const { auditFile } = await import('../tools/check-footnote-integrity.mjs');
  // 10^123 is mathematics, not a citation. library/finetuning.html is full of these.
  const html = `<p>one part in 10<sup>123</sup>, and 10<sup>500</sup> vacua.<sup>1</sup></p>
    <h2>Footnotes</h2><ol><li>Penrose.</li></ol>`;
  const r = auditFile('t.html', html);
  assert.deepEqual(r.problems, [],
    'exponents must not be counted as footnote markers');
});

test('footnote checker allows legitimate reuse of a marker', async () => {
  const { auditFile } = await import('../tools/check-footnote-integrity.mjs');
  // Citing the same source twice reuses its marker — ordinary scholarly practice,
  // live on library/relations.html (notes 1, 6) and library/trinity_mormons.html (7).
  const html = `<p>a<sup>1</sup> b<sup>2</sup> c<sup>1</sup></p>
    <h2>Footnotes</h2><ol><li>One.</li><li>Two.</li></ol>`;
  const r = auditFile('t.html', html);
  assert.deepEqual(r.problems, [],
    'reusing a footnote marker is legitimate and must not be flagged');
});

test('footnote checker finds the list by position, not by the word "Footnotes"', async () => {
  const { auditFile } = await import('../tools/check-footnote-integrity.mjs');
  // The content-review stamp's `by` note often contains the word "footnotes" —
  // splitting the document on that word cuts at the stamp and reports 0 markers.
  const html = `<!-- content-review: {"by":"added footnotes 17/23-25, renumbered clean"} -->
    <p>a<sup>1</sup></p><h2>Footnotes</h2><ol><li>One.</li></ol>`;
  const r = auditFile('t.html', html);
  assert.deepEqual(r.problems, [],
    'the word "footnotes" inside the stamp must not truncate the body scan');
});

// ---------------------------------------------------------------------------
// Mirror parity (tools/check-mirror-parity.mjs)
//
// Added 2026-08-11 after four gate rounds on ev-s3.html card 06 fixed a
// falsifiable claim about `pros`, an unfenced Philo/syncretism passage and a
// say-aloud line — while every one of those defects stayed live, verbatim, in
// ev-s3.mk.html. No existing guard could see it: the retired-claims scan matches
// English regexes, and stamp-integrity compares a file only to its own stamp.
// ---------------------------------------------------------------------------

test('mirror parity flags an English source changed without its mirror', async () => {
  const { findDivergences } = await import('../tools/check-mirror-parity.mjs');
  // The exact round-3 failure: ev-s3.html fixed, ev-s3.mk.html left carrying it.
  const d = findDivergences({ changedFiles: ['ev-s3.html'], existsCheck: () => true });
  assert.ok(d.some((x) => x.mirror === 'ev-s3.mk.html'),
    'a changed ev-sN.html with an unchanged .mk mirror must be flagged');
});

test('mirror parity stays silent when both sides move together', async () => {
  const { findDivergences } = await import('../tools/check-mirror-parity.mjs');
  const d = findDivergences({
    changedFiles: ['ev-s3.html', 'ev-s3.mk.html', 'ev-s3.es.html'],
    existsCheck: () => true,
  });
  assert.deepEqual(d, [], 'a source and its mirrors changing together is correct, not a defect');
});

test('mirror parity never treats a mirror as a source', async () => {
  const { findDivergences, isMirror } = await import('../tools/check-mirror-parity.mjs');
  // Editing a translation alone is legitimate (a translation fix), and must not
  // demand that the English "mirror of the mirror" change too.
  assert.equal(isMirror('library/mk/kalam.html'), true);
  assert.equal(isMirror('ev-s3.mk.html'), true);
  assert.equal(isMirror('ev-s3.html'), false);
  const d = findDivergences({ changedFiles: ['library/mk/kalam.html'], existsCheck: () => true });
  assert.deepEqual(d, [], 'a mirror edited on its own must not be flagged');
});

test('mirror parity does not demand a mirror that does not exist', async () => {
  const { findDivergences } = await import('../tools/check-mirror-parity.mjs');
  // Most library essays have no translation yet; the guard must not nag about them.
  const d = findDivergences({ changedFiles: ['ev-s3.html'], existsCheck: () => false });
  assert.deepEqual(d, [], 'pages with no mirror on disk are not divergences');
});

test('mirror parity module can be imported without exiting the process', async () => {
  // A sibling tool once ran process.exit(0) on import and silently collapsed this
  // suite from 90 tests to 76, all green. The CLI body must stay guarded.
  const m = await import('../tools/check-mirror-parity.mjs');
  assert.equal(typeof m.findDivergences, 'function');
  assert.equal(typeof m.mirrorsOf, 'function');
});

// JSON-LD dateModified must never be older than the page's latest review date —
// the freshness signal search engines and AI answer engines read. On 2026-09-23,
// 109 of 113 stamped pages had drifted (e.g. manuscript.html reviewed 2026-08-29,
// schema still 2026-06-28). Fix: node tools/sync-date-modified.mjs
test('dateModified is on or after each page\'s latest review date', () => {
  assert.doesNotThrow(
    () => execFileSync('node', ['tools/sync-date-modified.mjs', '--check'], { cwd: process.cwd(), stdio: 'pipe' }),
    'a stamped page has a stale dateModified — run: node tools/sync-date-modified.mjs',
  );
});

test('sync-date-modified: latest lens date wins, later dates are kept', () => {
  assert.equal(latestReviewDate({ argument: '2026-07-01', orthodoxy: '2026-08-29', citations: '2026-08-02 (note)', by: '2027-01-01' }), '2026-08-29',
    'the `by` note must not count as a review date');
  const html = '{"datePublished":"2026-06-28","dateModified":"2026-06-28"} {"dateModified": "2026-09-30"}';
  const { html: out, stale } = syncHtml(html, '2026-08-29');
  assert.equal(stale.length, 1);
  assert.match(out, /"datePublished":"2026-06-28","dateModified":"2026-08-29"/);
  assert.match(out, /"dateModified": "2026-09-30"/, 'a dateModified later than the review is left alone');
});

// The stamp-integrity exemption for date syncs must be a PAIR rule: a line whose
// ONLY change is the dateModified value is cancelled, but the same JSON-LD line
// with its description rewritten must still be flagged.
test('stamp-integrity ignores dateModified-only changes and nothing else', () => {
  const before = '-<script type="application/ld+json">{"@type":"Article","description":"Old words","dateModified":"2026-06-28"}</script>';
  const after = '+<script type="application/ld+json">{"@type":"Article","description":"Old words","dateModified":"2026-08-29"}</script>';
  assert.deepEqual(dropDateModifiedOnlyPairs([before, after]), []);
  const rewritten = '+<script type="application/ld+json">{"@type":"Article","description":"New words","dateModified":"2026-08-29"}</script>';
  assert.equal(dropDateModifiedOnlyPairs([before, rewritten]).length, 2);
  assert.equal(dropDateModifiedOnlyPairs(['+<p>prose "dateModified":"2026-01-01"</p>']).length, 1);
});

// Every research-library mining note (docs/{book,video,article}-research/*.md, minus
// README/INDEX/MINING-BRIEF) that is not grandfathered must carry a FILLED five-surface
// cross-check block (six surface boxes since ev-m was added 2026-09-24). This is the
// machine backstop for the checklist the READMEs require — added after a 2026-09-24 run
// did the cross-check on the essays only and shipped.
test('research notes carry a filled five-surface cross-check block (non-grandfathered)', () => {
  assert.doesNotThrow(
    () => execFileSync('node', ['tools/check-crosscheck-block.mjs'], { cwd: process.cwd(), stdio: 'pipe' }),
    'a research note is missing/incomplete its five-surface cross-check block — run: node tools/check-crosscheck-block.mjs',
  );
});

// Prove the guard is not vacuous: with the whole corpus grandfathered, the live check is
// always green, so the matcher itself must be pinned. violationReason() must PASS a filled
// block and CATCH each way a note can fake or skip it (missing block, unchecked box,
// unfilled placeholder, missing surface line). Six surface boxes required (ev-s tab card
// AND ev-m mastery page are distinct surfaces).
test('cross-check block matcher catches every incomplete-block failure mode', async () => {
  const { violationReason } = await import('../tools/check-crosscheck-block.mjs');
  const filled = [
    '## Five-surface cross-check — 2026-09-24 (run by session)',
    '- [x] library/foo.html essay — read in full; corroboration',
    '- [x] /answers/bar — no matching answer',
    '- [x] ev-s3.html card — corroboration',
    '- [x] ev-m-foo.html mastery page — corroboration',
    '- [x] /briefs — none',
    '- [x] /sources — none / out of scope',
    '- Mandatory-fix findings: none',
    '## Next',
  ].join('\n');
  assert.equal(violationReason(filled), null, 'a properly filled block must pass');
  assert.match(violationReason('# note\n\nprose only\n'), /no "Five-surface cross-check" block/);
  assert.match(violationReason(filled.replace('- [x] /briefs — none', '- [ ] /briefs')), /UNCHECKED box/);
  assert.match(violationReason(filled.replace('read in full; corroboration', '<which essay(s), read in full>')), /placeholder/);
  assert.match(violationReason(filled.replace('- [x] /sources — none / out of scope', '- [x] misc — n/a')), /does not mention surface/);
  // Dropping the ev-m line must be caught (the surface added 2026-09-24).
  assert.match(violationReason(filled.replace('- [x] ev-m-foo.html mastery page — corroboration\n', '')), /does not mention surface|6 surface boxes/);
});

// B3: the Scripture-reference resolver catches a fabricated/typo'd chapter and
// leaves valid citations (incl. single-chapter verse refs and a Father's letter)
// alone — so the tool itself can't silently rot into a no-op or a wolf-crier.
test('scripture-ref resolver flags out-of-range chapters, not valid citations', async () => {
  const { findBadRefs } = await import('../tools/check-scripture-refs.mjs');
  const bad = (t) => findBadRefs(['f'], () => t).map((h) => h.ref);
  assert.deepEqual(bad('see Daniel 15:2 for this'), ['Daniel 15:2']); // Daniel has 12
  assert.equal(bad('Hebrews 14:1').length, 1);                        // Hebrews has 13
  assert.equal(bad('2 Peter 4:1').length, 1);                         // 2 Peter has 3
  // Valid references must NOT fire: in-range, a single-chapter book as ch1,
  // and Ignatius "to the Ephesians" (guarded), 2 Baruch (extra-canonical, 87 ch).
  assert.deepEqual(bad('Daniel 9:2; 1 Corinthians 15:3; Revelation 22:1; Jude 1:9'), []);
  assert.deepEqual(bad('Ignatius, to the Ephesians 9:1'), []);
  assert.deepEqual(bad('2 Baruch 71:3'), []);
});

test('required-fences guard: catches a dropped fence, passes a present one, and the live registry has 0 gaps', async () => {
  const { findGaps } = await import('../tools/check-required-fences.mjs');
  const rule = { id: 'r', what: 'w', instead: 'i',
                 files: ['a', 'b'], require: ['human nature', 'patripassian'] };
  // File that keeps a required fence -> no gap; file that drops all of them -> one gap.
  const store = { a: 'the Son suffered in his human nature', b: 'God the Son was executed.' };
  const gaps = findGaps([rule], (f) => store[f] ?? null);
  assert.deepEqual(gaps.map((g) => `${g.file}:${g.kind}`), ['b:missing-fence']);
  // A listed file that does not exist is reported, not silently skipped.
  const missing = findGaps([rule], (f) => (f === 'a' ? store.a : null));
  assert.ok(missing.some((g) => g.file === 'b' && g.kind === 'missing-file'));
  // The real registry over the real tree must be gap-free (the seed rules are validated).
  const { readFileSync } = await import('node:fs');
  const { fileURLToPath } = await import('node:url');
  const { dirname, join } = await import('node:path');
  const root = join(dirname(fileURLToPath(import.meta.url)), '..');
  const rules = JSON.parse(readFileSync(join(root, 'tools/required-fences.json'), 'utf8')).rules;
  const liveGaps = findGaps(rules, (rel) => {
    try { return readFileSync(join(root, rel), 'utf8'); } catch { return null; }
  });
  assert.deepEqual(liveGaps, [], `required-fences registry has gaps: ${JSON.stringify(liveGaps)}`);
});

test("clarifier notes reach the live AI lifted out of the sentence and labelled", () => {
  const paras = JSON.parse(readFileSync(new URL("../essay-index.json", import.meta.url), "utf8"));
  const glued = paras.filter((p) => /Is saying|Not saying|＊/.test(p.text));
  assert.deepEqual(glued.map((p) => p.slug + "#" + p.anchor), [], "clarifier box glued into essay prose");
  const notes = paras.reduce((n, p) => n + p.text.split("[Clarifying note on the words").length - 1, 0);
  assert.ok(notes > 0, "no labelled clarifier notes found");
});
