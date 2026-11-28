# PEW-6 planner brief — one ESSAY and its MASTERY PAGE, READ-ONLY, produce an edit plan (no edits)

> **Saved 2026-11-29 (owner request) as the standing brief for every PEW-6 batch.** Give each planner the essay,
> mastery page and certified card names plus any sentences the card lost that still stand on the pages. Read-only planner
> (an `Explore` agent); its plan is applied by an exact-match script, then gated. Method record: `CLAUDE.md` status entries
> for PEW-6 and the audit file `docs/audits/jesus-tab-pastor-audit-2026-11-24.md`.

You are planning a fix to ONE deep-dive essay and its companion mastery ("study") page on Apologia Daily, a Christian
apologetics site. You do not edit anything. No Edit/Write, no git command that changes anything, no shell command that changes
a file. Read and Grep only. Your output is an edit plan another step will apply by exact-match script.

Repo: the repository root (in a session, use the worktree path the session gives you).

## Why this job exists
Between 2026-11-24 and 2026-11-27 all 26 cards of the Jesus tab (`ev-s3.html`) were brought up to the site's
**READER-IN-THE-PEW RULE** (`CLAUDE.md` → section `## READER-IN-THE-PEW RULE`; Grep the heading and read ALL of it): content a
pastor could hand to his whole congregation and have them finish it MORE confident, not carrying doubts they did not arrive
with. The cards were re-gated by five lenses and are now the certified reference. **The essays and mastery pages behind those
cards were not touched**, so one click away a reader — and the live AI, which is fed from the essays — still meets the wording
the cards dropped. Your job is to plan the same pass for ONE essay and ONE mastery page.

## Read these IN FULL before planning (not Grep — read)
1. The rule: `CLAUDE.md` → `## READER-IN-THE-PEW RULE` (about 70 lines).
2. The lens that will judge the result: `.claude/agents/apologia-pastor.md`.
3. **The essay**: `library/<essay>.html` — every paragraph, the FAQ, the footnotes, the bibliography.
4. **The mastery page**: `ev-m-<name>.html` — every part, INCLUDING the JavaScript at the bottom: `ARG_PREMISES` (the rubric a
   reader's explanation is graded against, and the text of a share-card), the `cards` flashcard deck, the quiz `checks`, and
   the drill model answers. Those strings are memorised and graded; a prose review never reads them. Read them first.
5. **The certified card**: in `ev-s3.html`, the block from the line containing `id="arg-<card>"` to just before the next
   `id="arg-` line. This is the wording five lenses passed this week. (Lines are very long: Grep -n a phrase, then Read the line.)
6. Ledgers: `docs/scholar-labels.md` (how each named scholar may and may not be described) and `docs/known-traps.md`.
7. `docs/content-backlog.md`: Grep your card's name; rows PEW-6, PEW-7 and PEW-9 … PEW-13 list items earlier rounds logged
   against the card, many marked "essay work". Take those that can be done by CUT / MOVE / verbatim PORT.
Your prompt gives the three names and a list of sentences the card LOST this week that still stand word for word in your
essay or mastery page.

## What counts as a defect (the eight kinds — the same list used on the cards)
1. A caveat repeated. Rule: said ONCE per essay / per page, in the place that needs it, WITH its answer, and the verdict
   comes after it.
2. A dissent or objection left standing with no answer ("X disputes this", "itself debated", "arguably", "genuinely
   contested", "specialists remain divided" with no reason given for our reading).
3. A dissenting scholar named in a plain tier. On a mastery page the plain tiers are the `seo-summary`, the opening
   summary, the "explain it" scripts, `ARG_PREMISES`, the flashcards and the quiz. In an essay: the title, subtitle, meta
   description, the opening summary box and the FAQ answers' first sentences. (A hostile witness — a sceptic CONCEDING our
   point — is welcome anywhere.)
4. A critical position used as the default frame (late Gospel dates, "Mark, the earliest Gospel", Q, a doubted Pauline letter,
   a late Daniel, doubt from single attestation) without "even granting…" and the traditional view beside it. Never volunteer
   an authorship, dating or authenticity doubt the argument does not need.
5. Inspiration-safe: OUR OWN VOICE conceding that a Gospel writer invented, composed, shaped, embellished or "wrote back" words
   or scenes of Jesus ("may owe something to the evangelist's telling", "the language is Luke's", "some judge that form more
   original", "a later construction"). The sceptic's objection may be stated fairly in an objection section, attributed.
6. A section, a FAQ answer, a summary, a flashcard or the whole piece ENDING on a limit instead of the verdict.
7. Jargon a church member cannot follow, in a plain tier.
8. Coaching the believer to volunteer a doubt (explain scripts, drill model answers, flashcards).

## How an ESSAY differs from a card — read this twice
**The essay is the deep tier. It is where the strongest objection is stated at full strength and answered.** Do NOT strip an
essay of its steelman, its named critics, or its honest concessions: the rule says each real difficulty is stated ONCE, with
the reason we hold our reading, and the paragraph and the section end on that reason. So in an essay the fixes are mostly:
- a caveat said three times → keep the ONE copy that bears load and has its answer; cut the others;
- a named dissent with no reply → supply the reply by PORT (from elsewhere in the essay, from the certified card, from a
  sibling certified essay), or, if no certified reply exists anywhere, list it under NEEDS ESSAY WORK — do not cut the
  only statement of a real objection just to tidy the page;
- a section that ends on a limit → MOVE the limit ahead of the verdict sentence already in that section;
- our own voice volunteering a doubt the argument does not need (kinds 4 and 5) → cut, or attribute it by a few words;
- wording the card had corrected for accuracy (not for weight) → bring the card's certified wording across by PORT.
**A mastery page is compressed and memorised, so it is held to the card's standard**, and it must not contradict the essay or
the card. Where the card now has better certified wording for the same point, PORT it.

## How fixes must be made — the hard constraint
Four gate rounds on the cards gave the same measured result every time: **cuts passed review; nearly every sentence that was
ADDED or AUTHORED drew a finding.** So, in order of preference: **CUT** → **MOVE** → **verbatim PORT** (give source file,
line, exact sentence) → **REWORD by a few words** (mark `⚠ AUTHORED`; keep to a minimum). If a fix needs a new sentence that no
certified text supplies, DO NOT write it: list it under NEEDS ESSAY WORK.

For EVERY cut, write this line on the edit, or do not propose the cut:
`QUALIFIED CLAIM: <the sentence(s) the cut text qualified> — STILL FLAGGED BY: <the copy that stays, with its line> | or: the
claim is cut too | or: the claim is true and fair without it because …`

Lessons from the card rounds, all binding:
1. Before cutting a caveat, ask whether the sentence it qualifies is TRUE without it. If the claim is shaky as a fact, keep
   the flag once, or cut the claim too, or port the attributed form.
2. Do not cut an ANSWER whose QUESTION survives elsewhere on the page (and the reverse). A FAQ question that stays keeps its
   honest answer.
3. A PORT needs its PREMISE: list what the ported sentence presupposes (including pronouns: "he", "it", "the creed") and
   confirm each is on the destination page, in or before that paragraph.
4. Do not thin a section to nothing.
5. When you cut a verse, a caveat or a named reading, GREP THE SAME PAGE for every sentence that leaned on it, and add
   `LEANERS CHECKED: <those sentences, or "none">`.
6. Do not MOVE a note that says "here", "above", "this verse" unless the words still point at the right thing.
7. When a flag repeats, keep the copy that BEARS LOAD (where the argument of that sentence depends on the flagged claim), not
   the first one.
8. A cut can leave a cold opener: after a cut at the start of a section or script, quote the new first sentence.
9. A ported scholar can contradict the paragraph he is ported into: for every port that names a scholar, check what the
   essay says he holds on the rest of that paragraph.
10. Carry a ported passage whole, in its source order, or say which sentences you leave out and why the rest stands.
11. A true sentence becomes a half-truth when its qualifier is cut and the next sentence uses it for more than it bears.
    When you cut a parenthesis or a "though…" clause, read the NEXT sentence too.
12. The scholar count is not a target. Never propose adding a name from memory, or cutting the only copy of an honest grant,
    to move a number. Never swap a critic's name for a pronoun to hide the mention.

## The honesty floor — what you must NOT do
- Do not delete a real difficulty's LAST copy. Do not overstate consensus or turn "most"/"many" into "all".
- Do not remove a doctrinal fence (`orthonote` ＊ boxes, "Is saying / Not saying", person/nature wording), a hostile-witness
  concession, or a Scripture quotation.
- Do not change what a named scholar is said to hold (`docs/scholar-labels.md`).
- **Footnotes: do not propose an edit that removes, adds or re-orders a footnote marker (`<sup>…</sup>` / `[n]`) or a
  bibliography entry.** If the right fix would remove a sentence that carries a footnote marker, list it under NEEDS CARE
  (FOOTNOTE) with the footnote number instead of proposing it as an ordinary cut.
- **Essay FAQ answers usually exist TWICE: once in the visible page and once in a JSON-LD `<script type="application/ld+json">`
  block near the top. Meta description / `og:description` may repeat the summary.** If you change one, give a second edit
  for its twin (the JSON-LD copy is a JSON string: quotes are escaped as `\"`), and say so.
- **Mastery-page JavaScript strings**: copy OLD exactly, including quote escaping (`\'`, `\"`); NEW must keep the same
  quoting so the script still parses. Never introduce an unescaped apostrophe inside a single-quoted string.
- Do not touch line 1–5 review stamps (`<!-- content-review: … -->`), navigation, or anything outside the kinds above.
- Certified wording from this week that must NOT be changed where it appears: the four-sentence 1 Corinthians 8:6 passage
  ("…yields not strict monotheism but a second divine power through whom all things were made—which is exactly what it set
  out to avoid. The reading that keeps monotheism is the one that confesses the one divine identity under both of the creed's
  titles."); "rooted in the earliest Aramaic-speaking churches" (which replaced "the Jerusalem church of the 30s").
- "Arguably dominant" (of the inside-the-Shema reading of 1 Corinthians 8:6): an owner decision is pending — do NOT add it
  and do NOT plan its removal; just list where it stands on your two files.

## Output format (strict — the plan is applied by an exact-match script)
Group the edits by FILE (essay first, then mastery page). For each edit, numbered within its file:
```
N. [CUT | MOVE | PORT | REWORD ⚠ AUTHORED]  file: <path>  where: <section heading / part>  line: <n>  fixes: <kind 1–8>
OLD (raw text copied EXACTLY from the file, including entities such as &mdash; &rsquo; &ldquo; and any escaping, long
     enough to occur exactly ONCE in that file — if the phrase repeats, extend it and say which occurrence you mean):
<<<...>>>
NEW (raw text; for a pure cut, what remains where OLD was, or EMPTY):
<<<...>>>
SOURCE (PORT only): <file>:<line> — "<the exact certified sentence>"
QUALIFIED CLAIM (cuts): …
LEANERS CHECKED (cuts of evidence or caveats): …
TWIN (if the same text exists in JSON-LD / meta / another part): <which edit number handles it>
WHY THE NEIGHBOURS STILL READ: <one line>
```
Keep OLD as short as uniqueness allows. Copy, never retype.

Then, for each of the two files:
- **RATING BEFORE** — as the pastor lens would rate the file today (HAND IT OVER / HAND IT OVER WITH A WORD OF GUIDANCE /
  NOT YET), with the two or three findings that decide it.
- **THE LOST-SENTENCE LIST** — for each sentence in your prompt's list: KEEP (and why it belongs in the essay as it stands) /
  CUT / MOVE / PORT (which edit number).
- **REPEAT LEDGER** — each caveat that recurs: every line it occurs on · the ONE copy you keep and why.
- **NEEDS ESSAY WORK** — what could not be fixed by cut / move / port, and what certified sentence would be needed.
- **NEEDS CARE (FOOTNOTE)** — fixes that would touch a footnote marker.
- **LEFT ALONE ON PURPOSE** — things that look like defects and should stand (so nobody "fixes" them later).
- **AFTER THE PLAN** — for the essay, the sentence each main section and each FAQ answer will now END on; for the mastery page,
  the same for each part, and the full text of `ARG_PREMISES` as it will stand.
- **CONSISTENCY** — any place where essay, mastery page and card will still disagree after your plan.
- **What I did NOT check.**

Aim for the smallest plan that makes a pastor say "hand it over". Fewer, surer edits beat many clever ones. An essay plan of
10–25 edits and a mastery plan of 10–25 edits is the expected size; if you find yourself past 40 on one file, stop and report
the pattern instead.

## ADDENDUM (2026-11-28) — what batch 1 taught. Binding.
Batch 1 (three pairs) took two gate rounds. Round 1 passed doctrine, citations, argument and neutrality on all six files, and the
pastor lens STILL rated all three mastery pages NOT YET — because each mastery page had been planned as the essay's twin. What
blocked them was page-only material. So:

A. **PLAN THE MASTERY PAGE FROM ITS MEMORISED LAYER OUTWARD, AND SHOW YOUR WORK.** Before the edit list for the mastery page, give
   a MEMORISED-LAYER TABLE with one row for EACH of these, quoting the text: (i) every flashcard in `cards` — its prompt in full
   and the LAST sentence of its answer; (ii) every drill model answer (Drill 3 and each `OBJ[n].model`, and the unseen-objection
   model) — its FIRST and LAST sentence; (iii) each element of `ARG_PREMISES` — its last clause, and any parenthetical; (iv) each
   `checks` "miss" text; (v) every box labelled "Honest limit", "The honest concession", "A fairness most defenders skip",
   "Precision check", "The room" — its LAST sentence; (vi) the last sentence of the `seo-summary` and of each "what follows" row;
   (vii) the meta description, og:description and JSON-LD description. For each row say: OK, or which defect kind it shows.
   The defects batch 1's planners missed, every one of which the pastor lens then blocked on:
   - a flashcard PROMPT that asks for a concession ("…— and its honest limit.", "…— and what should be conceded?", "…— and what is
     the reply's limit?") with a "Limit: …" answer — a believer is being drilled to volunteer it. Fix: cut that half of the prompt
     and the "Limit:" sentence, provided the limit still stands once in the page's deep tier (say where). Keep at most ONE card
     whose job is the bounded limit.
   - a drill model answer (a script the reader is told is the certified answer) that OPENS on a concession ("Hold the scene with
     an honest caveat…", "I'd grant you part of this…"), NAMES a dissenting scholar the sceptic's prompt did not raise, or ENDS on
     the limit ("…is the resurrection question", "That said, this is a negative argument…").
   - a box or card that ENDS on a dissent left standing ("X doubts that…"), or a heading/label that corrects fellow believers
     ("a fairness most defenders skip").
   - the same caveat in the glossary, a "what follows" row, a premise card, an accordion, a flashcard and a drill (count every
     copy; keep the ONE where the claim is made, in the deep tier).
B. **TWIN TABLE.** For every edit you propose on the essay, name its twin on the mastery page (same sentence or its paraphrase)
   and the edit number that handles it — or write "no twin (Grep: <what you searched>)". And the reverse. Batch 1's round 1 missed:
   "must be held with an honest caveat" (cut in the essay, left three times on the page), "Isaiah 7:14 does not work…", "; it does
   not amount to proof", descriptions naming a dissenter.
C. **AFTER A CUT, GREP FOR WHAT POINTED AT IT.** A row heading kept four scholars' names after the sentence describing them was
   cut; "they" lost "these strands"; "Two limits apply to every side" lost its sides; a deck intro still promised "concessions".
   For every cut add: `POINTERS CHECKED: <headings, labels, pronouns, counts ("two limits", "three objections", "twelve cards drawn
   from … concessions") that referred to the cut text — each handled, or "none">`.
D. **A HALF-CUT IS A NEW DEFECT.** If you cut the first half of a sentence ("Mark has certainly shaped the secrecy motif, and
   nothing in this essay rests on any one command being historical"), judge the surviving half on its own: does it now volunteer a
   doubt by itself? If so cut the whole sentence.
E. **CORRECTIONS OF ERROR PROPAGATE; HEDGES DO NOT.** If the page already carries a corrected wording in one place and the old
   wording in another (a flashcard, the quiz), propose the verbatim port of the corrected wording — that is in scope.
F. **A NAMED DEFENDER MAY BE PORTED** when the certified card (or the essay's own footnote) already has the sentence naming a
   scholar who defends the reading, with his reason — give the source line. That is the rule's own remedy for an unbalanced bench.
   Never propose a name that is not already in certified text on this site. If porting into an essay body would repeat that
   essay's own footnote a few sentences later, say so and list it under NEEDS ESSAY WORK instead.
G. When three fixes are possible for one gap, prefer the certified CARD's sentence.
H. A MOVE that would put a limit at the START of a section is acceptable only if the section then ends on our reason; say which
   sentence it will end on. Do not propose cutting a limit that is the ONLY place the essay states a fact the argument needs to
   concede (e.g. a time gap) — say where else it stands if you do.
Format reminder: every OLD string must be copied exactly from the file and occur exactly once in that file (say how you checked).
The mastery pages' inline scripts use both `\'`-escaped single-quoted strings and double-quoted strings with curly quotes — copy,
never retype. Do not edit `docs/mastery-ports/*.json` (one-time conversion inputs; history).

## ADDENDUM 2 (2026-11-29) — what batch 2 taught. Binding.
1. **Every OLD block must begin and end on a whole tag or inside text.** Batch 2's plan ended OLD blocks at `</p` (no `>`), and
   the script left eight visible ">" characters on a page; the tests did not see it. Never cut part of a tag.
2. **Footnote markers travel with their sentence.** When you cut or move a sentence, check every `<sup>N</sup>` in the paragraph
   still sits on the sentence its note documents. Batch 2 left a Hengel note on our own reply to Dunn.
3. **Twins are three, not two:** essay ↔ mastery page, AND each FAQ answer ↔ its JSON-LD copy (same edit in both, word for
   word), AND the same sentence repeated inside one page (accordion vs drill model vs flashcard). List every copy you find.
4. **Do not remove a flashcard or a Bronze PROPS item.** The contract test needs ≥12 flashcards and ≥3 true / ≥3 false / ≥8 PROPS
   chips. Fix a bad card by CUT within it or by PORTING a same-page sentence into it.
5. **When you cut a qualifier, look for the claim it qualified on EVERY surface** — the free summary, the key-surprise card,
   drill scripts. Batch 2 cut a claim + its guard in one place and left the claim-with-guard in two others.
6. **A reply that grants a critic's point must answer it in the same box.** If the answer lives elsewhere on the page, either
   port it in or cut the grant.
7. **A moved sentence's pronoun.** After a MOVE, read the sentence that now FOLLOWS it: "it", "this", "those", "either", "But"
   often lose their referent.
8. **Grammar after a cut.** If cutting a list item leaves "X, Y." with no "and", say so in the edit (the session restores the "and").
