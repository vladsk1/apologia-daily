# God's Existence tab — pastor's-eye audit, 2026-12-22

**What this is.** The owner asked for the God's Existence tab (`ev-s1.html`, 13 cards) to get the same read the Jesus, Resurrection,
Biblical Reliability and Trinity tabs got (the four earlier `docs/audits/*-tab-pastor-audit-*.md` files): a pastor deciding whether to
hand each card to his congregation. Rule applied: `CLAUDE.md` → **READER-IN-THE-PEW RULE**. This file is the work queue for the
`GPEW-*` rows in `docs/content-backlog.md`.

**How it was done.** Four independent read-only reviewers (Explore agents, `apologia-pastor` lens, Opus 5.5 — the owner has excluded
Fable), 3–4 cards each, read every tier of every card. `ev-s1.html` md5 `8af7675ebc462215e1f4036ca4557e53` before and after (unchanged).
Line numbers are the reviewers' and approximate — Grep the phrase before editing. Every proposed fix is a CUT, MOVE or verbatim PORT
unless marked AUTHORED. The tab's argument-specific guardrails (Kalam "begins to exist"; fine-tuning data conceded / design inferred,
the Stenger row, the Hossenfelder symmetry disclosure; evil: mystery first, Plantinga a defense; morality: never "atheists can't be
moral"; the "not yet the Triune God" scope sentences) are fences: no reviewer proposed cutting them.
**Not checked:** the paired essays cover to cover (targeted greps only — every "not in the essay" must be confirmed before acting),
any primary source, the `ev-m-*` study pages, pocket cards, and the MK/ES mirrors.

**Headline.** No doctrinal error on any card. Four cards are NOT YET, all fixable by cuts and moves: a caveat or a named dissenter in a
free tier (`ontological`'s "feels like a trick" opener and The Case, Plainly; `beauty`'s free answer ending "the jury is genuinely out";
`evil`'s free "internal critique" deferral and Wielenberg in the free box; `properly-basic`'s free FAQ naming Martin, DeRose and Rowe and
ending "a contested reply, not a knock-down one"). Across the tab the familiar shape recurs: verdict boxes that put the limit after the
verdict (against the 2026-11-04 owner ruling), "honest" used as a label, the same caveat three to seven times. There is also a real
accuracy layer: several cards carry material their essays do not (the whole Gödel section on `ontological`, the Pascal and anthropology
sections on `desire`, Dyson on `finetuning`, the Albert quote and date on `kalam`, Churchland and Nagel on `reason`, Brentano/Searle on
`consciousness`, the Aquinas "straw" story on `religious`, Scruton on `beauty`, the social-contract and moral-progress material on `moral`).
Under port-or-don't-claim these are CUT unless a certified source is found.

## Measured on the day (before any fix)

| Measure | Figure | How measured |
|---|---|---|
| Cards rated HAND IT OVER / WITH A WORD OF GUIDANCE / NOT YET | 0 / 9 / 4 | reviewers' ratings |
| Named defence v named dissent (+ hostile witness) | 133 v 46 (+6) | `node tools/check-scholar-balance.mjs ev-s1.html` |
| Units flagged by the counter | 4 (finetuning PLAIN-TIER DISSENT + BENCH + REFRAIN, leibniz BENCH, thomistic BENCH, ontological HEDGE-DENSITY) | same |

**Where the counter was wrong.** `tools/scholar-balance.json` maps a bare "Collins" to John J. Collins, so Robin Collins, the
fine-tuning card's main defender, is counted as six dissent, and the McGrews (objectors on that card) as defence: **the fine-tuning
BENCH flag is false**. The leibniz and thomistic BENCH flags are also registry misses (Pruss, Gale, Feser, Oderberg uncounted;
Dawkins/Hitchens/Dennett counted as dissent on thomistic, where they are the "easy objection" answered at once; Plantinga counted as a
thomistic defender where he appears as a theist doubting simplicity). It misses most of the real bench on every card (Anselm, Gaunilo,
Kant, Alston, Persinger, Adams, Wielenberg, Street, Moreland, Nagel, Jackson, Guth, Krauss, Beversluis, Holyer, Conee, Feldman, Martin,
DeRose…) and scores Hick as dissent on `evil`, where he is a theist offering the soul-making reply. It does not see a refrain when the
wording varies ("never claimed it does" ×7 on ontological counts as 0). The PLAIN-TIER DISSENT flag (Stenger in The Case, Plainly) is real.

## Ratings

| Card | Rating | Main reason |
|---|---|---|
| `arg-kalam` | WITH GUIDANCE | BGV "corroboration not proof" + Guth's dissent in The Case, Plainly; Morriston ×5; two Deep Dive sections end on the caveat; Albert quote/date not in any essay |
| `arg-finetuning` | WITH GUIDANCE | Stenger named in The Case, Plainly; "contested… invitation, not a hammer" ×3; Dyson and "10^60" not in the essay; counter's BENCH false |
| `arg-leibniz` | WITH GUIDANCE (nearest to hand it over) | research verdict puts the limit after the verdict; Oppy repeat; O'Connor and Aquinas material not in the essay |
| `arg-moral` | WITH GUIDANCE | scope paragraph ×3 word for word; second limit box; Wielenberg answered by an anonymous "theist"; social-contract/moral-progress material not in the essay |
| `arg-consciousness` | WITH GUIDANCE (borderline) | "not a proof / knockdown / hammer" ~10× incl. The Case, Plainly; Jackson concession ×2, unanswered; verdict ends on the limit; Brentano/Searle not in the essay |
| `arg-thomistic` | WITH GUIDANCE | verdict names Oppy unanswered and ends on the limit; Kenny with no defender; Plantinga doubt on simplicity not in the essay or needed |
| `arg-reason` | WITH GUIDANCE | Fitelson/Sober left unanswered; "defeater-style" ×4; Haldane's retraction raised in The Case, Plainly unanswered; Churchland and Nagel not in the essay |
| `arg-ontological` | NOT YET (cuts only) | "feels like a trick", "genuinely debated… among Christian philosophers", "felt too quick" in the free tier and The Case, Plainly; coached limit in the explain script; Gödel section not in the essay |
| `arg-religious` | WITH GUIDANCE | "not a public proof" ×3 in the free tier, ~8× in the card; an editor's-note sentence; Aquinas "straw" and the mystics list not in the essay |
| `arg-beauty` | NOT YET (cuts only) | free FAQ ends "the jury is genuinely out"; desire-essay caveat carried into this card; verdict never lands; Scruton's late beliefs not in the essay |
| `arg-evil` | NOT YET (cuts only) | free tier twice defers the "internal critique" caveat and names Wielenberg; Almeida/Oppy with no defender; strongest card underneath |
| `arg-desire` | WITH GUIDANCE | "Honest people divide…" in The Case, Plainly; Beversluis with no defender; Pascal and anthropology sections not in the essay |
| `arg-properly-basic` | NOT YET (cuts only) | free FAQ names Martin, DeRose, Rowe and ends "a contested reply, not a knock-down one"; Conee/Feldman ×3 incl. The Case, Plainly |

## Reviewers' reports (verbatim, condensed only by the reviewers)

### God's Existence tab: pastor's-eye audit of arg-kalam, arg-finetuning, arg-leibniz (READ-ONLY)

**Bottom line:** all three cards are rated **WITH A WORD OF GUIDANCE**. I found no doctrinal error. Kalam has the most work to do; Leibniz is closest to HAND IT OVER. The counter is badly wrong on fine-tuning: it counts Robin Collins as dissent and the McGrews as defence. The fine-tuning BENCH flag is false (details in section 4). I modified nothing.

**What I read in full:** every tier of all three cards in `ev-s1.html` (L40–524): the free summary, "The argument", the free "Questions people ask", "The Case, Plainly", the "How to explain this simply" and "In conversation" scripts, the Deep Dive, the "Research … line by line / premise by premise" rows, the verdict boxes and the Kalam orthonote.

**Also read:** the brief, CLAUDE.md "READER-IN-THE-PEW RULE", `.claude/agents/apologia-pastor.md`, the head of the Trinity audit, the `docs/scholar-labels.md` rows (Penrose, Lewis, Barnes, Stenger, Hossenfelder) and `docs/known-traps.md` "Fine-tuning".

**Essays:** targeted greps only. Where I say "not in the essay", it was checked by grep; I did not read the essays cover to cover.

**Counter output** (given in the brief; I re-ran `--names` read-only to see who it counts):
- kalam 10/10/1/0/1.9/0
- finetuning 4/8/0/1/1.6/1 (PLAIN-TIER DISSENT Stenger · BENCH · REFRAIN)
- leibniz 1/5/1/0/0.8/0 BENCH

---

#### 1. arg-kalam (L40–188)

**Rating: WITH A WORD OF GUIDANCE.**
- **Why:** the free tier is clean and both fences hold ("whatever *begins* to exist", and the deism-gap scope). But one caveat is said 3–4 times, starting in "The Case, Plainly":
  - BGV is "corroboration, not proof".
  - "a co-author is not persuaded" (Guth).
- **Also:**
  - Morriston is named 5 times.
  - Two Deep Dive sections end on the caveat.
  - The research verdict box puts the limit after the verdict.
  - "honest/honesty" appears 16 times in the card.

### Fix queue (most serious first)

1. **The Case, Plainly, L60** — refrain, wrong tier (1, 3), type (c), MEDIUM.
   - **Quote:** "We should be honest: this is powerful corroboration, not an airtight proof, and one of the theorem's own co-authors is not persuaded the universe began."
   - **Fix: CUT** "We should be honest:" and ", and one of the theorem's own co-authors is not persuaded the universe began".
   - **Keep** "this is powerful corroboration, not an airtight proof" and the next sentence ("But the weight of it presses toward a beginning").
   - **De-hedge check:** that qualifier protects "proved that essentially any universe … cannot be stretched back forever". BGV is a result about classical spacetime, so do not cut the whole sentence. The Guth dissent stays once, answered, in the Deep Dive (L76, which ends "This is precisely why the philosophical arguments matter independently").

2. **Deep Dive, Objection 7, L79** — caveat ending after the verdict (7), type (c), MEDIUM.
   - **Quote:** "Among philosophers the argument remains live and genuinely contested. It has not ended the conversation; it has sharpened it."
   - It comes straight after "we judge … favor a personal Creator".
   - **Fix: CUT** both sentences. The essay keeps them in its own "where does it stand" section (`library/kalam.html:199`), not in its verdict (L202).
   - **De-hedge check:** the verdict still carries its bounded limit just before it ("it does not silence every objection: the best critics remain in the field…"). It stands.

3. **Deep Dive, the cause, L78** — section ends on the caveat (7), MEDIUM.
   - **Quote:** "These last steps are best understood as inference to the best explanation, not deductive proof. One can resist them."
   - **Fix: PORT** the sentence that follows it in the essay, verbatim from `library/kalam.html:177`: "But taken together they make a personal Creator the most reasonable account — a transcendent mind that freely brought the universe into being."

4. **Research row "The cause", item 2, L132** — dissent left standing, refrain (2, 1), MEDIUM.
   - **Quote:** "critics like Morriston and Graham Oppy keep it genuinely contested, and an honest advocate names them."
   - This is Morriston's 5th mention and Oppy's 4th; both are answered in Deep Dive Objections 5–6.
   - **Fix: CUT** that clause, keeping "Held as inference, not proof. This is inference to the best explanation, not a theorem".
   - **Optional:** PORT `kalam.html:177` (as in item 3) after it.
   - **De-hedge check:** the limit "not a theorem" remains, so the claim stands.

5. **Research row "Premise 2 (the science)", item 2, L101** — refrain (1), LOW–MEDIUM.
   - **Quote:** "A co-author reads it differently. Alan Guth … remains open to some past-eternal models (such as Carroll–Chen)…"
   - The same row already has Vilenkin's "other half" (L100) and "The honest limit" (L103). That makes three hedges in one row.
   - **Fix: CUT** the L101 list item.
   - **De-hedge check:** L103 still qualifies L98, so the claim stands. Guth stays once, in the Deep Dive.

6. **Research verdict box, L141–142** — limit placed after the verdict (7; 2026-11-04 ruling), LOW–MEDIUM.
   - **Fix: MOVE** the "The honest limit" row above "What it establishes", so the box ends on "…favor a personal Creator."

7. **Deep Dive, the science, L76 (thermodynamics)** — the caveat is said three times in one paragraph run (1), LOW.
   - **Quotes:**
     - "which is why the thermodynamic line is offered as convergent support rather than as the load-bearing argument" (Tolman paragraph). This one is not in the essay; grep of `kalam.html:171` shows the essay's Tolman sentence ends at "diluting the accumulated entropy as space expands".
     - At the end of the Wall paragraph: "—each of which is itself debated. The thermodynamic line is convergent support, not a proof."
   - **Fix: CUT** the Tolman clause (card-only).
   - **Optionally CUT** "each of which is itself debated. The thermodynamic line is convergent support, not a proof.", so the paragraph ends on "…a reversed arrow of time here".
   - **De-hedge check:** the claim is still qualified by "best treated as suggestive rather than decisive" earlier in the same paragraph. The essay (L171) keeps its own wording.

8. **Self-labelled "honest" (8), LOW.** These cuts leave each sentence standing:
   - L76: CUT "Honesty requires the other half of the record, though."
   - L100: CUT "and the honest other half" from the bold label.
   - L112: CUT "bounded honestly" from the label.
   - L112: CUT "That is the disputed hinge." It is already said in the Deep Dive at L77.
   - The "The honest limit" research labels look like a site-wide template; that is the owner's call.

9. **Cold aside (8), L76, LOW.**
   - **Quote:** "(The expansion reading was Lemaître's; Hubble himself spoke carefully of 'apparent velocities' and left the interpretation to others.)"
   - **Fix: CUT.** It is also unported; see accuracy item A2.

### Accuracy items
- **A1. Albert quote (L75), not in any essay.** The quote "no less than giraffes or refrigerators or solar systems" and the date "25 March 2012" appear in neither `kalam.html` nor `bigbang.html` (grep for "giraffes" finds only `ev-s1.html`). Krauss is also absent from `kalam.html`.
  - A certified Albert sentence exists at `library/bigbang.html:183` ("Albert observed that relativistic quantum fields are emphatically *something*: 'if what we formerly took for nothing turns out…'").
  - **Fix:** PORT that sentence, or route the quote and date to `apologia-citations`.
- **A2. Lemaître / Hubble "apparent velocities" (L76):** not in any essay. CUT (item 9).
- **A3. Russell–Copleston "1948 BBC debate" quote (L79):** not in `kalam.html`. It is in `library/leibniz.html:170`, which also has 1948, so it is backed but cross-essay. That is fine, noted only.

### Bench (my count)
- **Defence:** Craig 8, Swinburne 2, Pruss & Koons 1, Aron Wall 1, Augustine 1, al-Ghazali (scholar panel).
- **Hostile witnesses for the case:** Vilenkin about 3, Albert 2.
- **Dissent:** Morriston 5, Oppy 4, Carroll 3, Guth 2, Krauss 2 (answered by Albert), Hawking 1, Russell 1.
- **Where the counter is wrong:**
  - It misses Guth, Krauss and Hawking (dissent).
  - It misses Pruss, Koons, Wall and Augustine (defence).
  - It misses Vilenkin and Albert (witnesses).
  - It counts Carroll once; I count three.
- **Net:** roughly level. Dissent leads only through repetition. Items 4 and 5 remove four dissent mentions without removing any answer.

### What should stay
- L56 "Notice the careful wording. It does not say 'everything has a cause.'" (fence).
- The fig-scope paragraph, L67, Objection 7 and the orthonote (deism-gap fence).
  - These say the scope line four times. Because it is a fence I am not proposing cuts. Only note that L45 says it twice in a row ("This is not a flaw; it is honesty about scope. Scope-honesty about one argument isn't a claim…"). Owner's call.
- The Hilbert's Hotel narrowing to "concretely instantiated" (a genuine concession, stated once).
- The Morriston and Oppy objections, each answered and ending on the answer.
- Move 5 of "The Case, Plainly" ("the deepest question a child can ask still has room in it for a Maker").

---

#### 2. arg-finetuning (L189–366)

**Rating: WITH A WORD OF GUIDANCE.**
- **Why:** Stenger is a dissenter named in "The Case, Plainly" (rule 3(c)).
- "The design conclusion is contested… invitation, not a hammer" is said 3 times. The counter says 2; it misses the variant in "The Case, Plainly".
- Two quoted or numeric claims are not in the essay.
- The data-versus-design fence is intact throughout.

### Fix queue

1. **The Case, Plainly, Move 2, L212** — named dissent in a plain tier (3, 4), type (c), MEDIUM–HIGH.
   - **Quote:** "The dissent that exists should be named: the physicist Victor Stenger argued that the life-permitting range is 'not infinitesimal, as often claimed' — a quarrel with how narrow the windows had been claimed to be rather than with the physics itself."
   - **Fix: CUT** it here. Stenger stays named in the research row (L273). This is MOVE-by-deletion, not de-naming.
   - **De-hedge check:** this sentence qualifies "knife-edge" (L212) and "astonishingly narrow" (L206). Without it the paragraph still says "widely accepted", not unanimity. But known-traps warns against unanimity on narrowness.
   - **Safest fix:** in its place, PORT the essay's unnamed, answered line verbatim from `library/finetuning.html:210`: "The windows are wider than some popular presentations suggest; they have not closed." This states the objection without a name, as rule 3(c) allows, and answers it.

2. **Research row Line 2, L273** — dissent left with a framing but no answer (2), MEDIUM.
   - The Stenger item stops at "…rather than with the physics itself."
   - **Fix: PORT** from `library/finetuning.html:210`: "The review this essay rests on at note 1 was written largely to answer him, its author calling it 'a critique of Stenger's book'; Stenger replied in turn. The exchange is public, technical and unfinished — which is not what a field quietly agreeing that the fine-tuning is an artefact would look like."
   - **Wording risk:** the ported text says "this essay", which does not fit the card. Changing it to "the review cited in the essay" would be AUTHORED.
   - **Better option:** port only from "Stenger replied in turn. The exchange is public, technical and unfinished — which is not…".

3. **Refrain ×3 (1), MEDIUM.**
   - **The Case, Plainly, L238:** "it is fair to say honest people disagree here. … The design conclusion is contested, and it is offered as an invitation, not a hammer."
   - **Deep Dive verdict, L250:** "The design conclusion is contested, offered as an invitation, not a hammer — one strand in a larger rope."
   - **Research verdict box, L320:** repeats L250–251 word for word.
   - **Fix:** keep the fence once, in the research verdict box L320 (limit, then judgment, then resurrection pointer: correct order).
     - CUT from L238: "it is fair to say honest people disagree here." and "The design conclusion is contested, and it is offered as an invitation, not a hammer."
     - Optionally keep "You should never claim 'scientists agree…' — they do not": it guards against an overclaim and plants no doubt.
     - CUT L250.
   - **De-hedge check:** "The Case, Plainly" keeps the fence in Move 2 L216 ("What divides thoughtful people is the interpretation") and Move 4 L232 ("not a mathematical proof … a real tilt"). The Deep Dive keeps L248 ("does not … reach") and L251 ("not a mathematical proof"). The data/design fence survives in every tier.

4. **Bare hedge ×2 (1, 2), LOW.**
   - **Quotes:** L245 "though how narrow this window is remains debated" (essay-verbatim, `finetuning.html:162`, keep it) and L261 "though how narrow is debated".
   - **Fix: CUT** pv item 2 at L261 entirely. It also carries an unported "~1 part in 10^60" figure (see accuracy items).
   - **De-hedge check:** the row header L258 and item 1 stand.

5. **Self-labelled "honest" ×12 (8), LOW.**
   - Examples: "This is the honest ground floor" (L212), "Three honest doors" (L218, L280), "three honest difficulties" (L247), "honesty requires conceding" (L247), "the honest debate" (L253).
   - **Fix:** CUT the adjectives. Every sentence stands without them.

### Accuracy items
- **F1. Dyson quote, twice (free tier L195 and Deep Dive L245):** "Dyson" returns 0 hits in `finetuning.html` and no other essay has the quote. It is a free-tier claim with no certified source. Route to `apologia-citations`, or CUT the Dyson sentence in both places.
  - **De-hedge check:** the free-tier sentence "The data are widely accepted" stands without the Dyson clause.
- **F2. Collins paragraph, L246, carries claims not in the essay:**
  - "regardless of prior probabilities"
  - "from … the prior probability of design" (this contradicts the previous claim)
  - "not a 'god of the gaps' argument" (grep: 0)
  - "The constants … could take any value" (this sits against the measure problem the card later concedes at L247)
  - **Fix: PORT** `library/finetuning.html:170` ("So the evidence confirms theism over its denial. Notice the modesty of the conclusion: not proof, but *confirmation* — a tilting of the scales…") in place of the "regardless of prior probabilities" sentence.
  - The rest is flagged to the argument and citations lenses.
- **F3. "~1 part in 10^60" expansion rate** (Deep Dive L245, research row L261): not in the essay.
- **F4. "fine-tuned to 1 part in 10^120"** (free tier L195, scripts L244–245): the essay frames it as "differ by roughly 120 orders of magnitude" (L150), with a footnote noting the "~1 part in 10^120 framing" (L226). The research row L260 already uses the essay's framing. LOW; consider porting L260's wording into the free tier.
- **Labels checked, all OK:**
  - Penrose: "no believer" passes the scholar-labels row.
  - Hoyle: "an unbeliever for most of his life" matches the essay.
  - Lewis, Barnes, Hossenfelder are not named on the card, so there is no label risk. The Stenger label is correct.

### Bench (my count)
- **Defence:** Robin Collins 6, Leslie 2.
- **Dissent / objectors:** Stenger 2; McGrew–McGrew–Vestrup 2 (Christian philosophers, cited here as objectors); Sober 2; Susskind 1 (multiverse proponent, answered); Douglas Adams (a parable, not a scholar).
- **Hostile witnesses:** Penrose 2, Hoyle 2, Dyson 2, Weinberg 1 (on the data).
- **Where the counter is wrong (important):**
  - `tools/scholar-balance.json:92` maps bare "Collins" to **John J. Collins** (the Old Testament scholar). So the card's principal **defender**, Robin Collins, is counted as **6 dissent**.
  - The McGrews are counted as **4 defence**, though here they are objectors.
  - Penrose and Hoyle are scored 0 witnesses.
- **Real picture:** about 8 defence against about 7 dissent, plus about 7 hostile witnesses. The **BENCH flag is false**; fix the registry, not the card. The PLAIN-TIER DISSENT flag is real.

### What should stay
- The data-conceded / design-inferred framing in the free tier ("conceded even by atheist physicists; … Christians say it was").
- The Stenger row (in the research tier, now answered).
- The measure-problem paragraph: "the hardest" conceded once, then answered, ending "not a proof, but more than a seat at the table."
- The multiverse's "three honest difficulties", ending on "not a scientific refutation".
- The Leslie firing-squad reply, which includes Leslie's own multiverse allowance.
- The L248 scope paragraph pointing to minimal facts.
- The "Case, Plainly" ending (L240, "a whisper of the One who made it").

---

#### 3. arg-leibniz (L367–524)

**Rating: WITH A WORD OF GUIDANCE** (closest of the three to HAND IT OVER).
- **Why:**
  - The research verdict box puts the limit after the verdict, with a bare "thoughtful people push back".
  - Oppy's "weak entails strong" point is repeated in a research row that ends on "not a settled result".
  - A named defender (O'Connor) and the Aquinas material are not in the essay.
- "The Case, Plainly" and the free tier are clean.

### Fix queue

1. **Research verdict box, L477–478** — limit after the verdict, dissent left standing (7, 2), MEDIUM.
   - **Quote (last row):** "It is not a mathematical demonstration of the God of the Bible, and thoughtful people push back — on the PSR, and on whether the universe is just a brute fact."
   - **Fix: MOVE** the "The honest limit" row above "What it establishes", so the box ends on the verdict ("…the kind of thing that could answer it. That is our judgment, held with confidence rather than certainty.").
   - **De-hedge check:** this is a move, not a cut, so nothing loses its flag.

2. **Research row Premise 2, item 2, L436** — refrain, caveat ending (1, 7), LOW–MEDIUM.
   - **Quotes:** "though Oppy has argued that, given the argument's other modal premises, the weak principle entails the strong one after all" (said already in the Deep Dive at L412) and the row's ending "Both lean on contested ground, so this is a live debate, not a settled result."
   - **Fix:** CUT the Oppy clause here, keeping it once in the Deep Dive at L412. Then PORT `library/leibniz.html:166` "But the defender's position is reasonable, not desperate." after the "contested ground" sentence.
   - **De-hedge check:** the "contested ground" flag stays, and the row now ends on our verdict.

3. **Free tier "ex", L373** — cold or opaque (8), LOW.
   - **Quote:** "the identification of that ground with the personal God of theism is deferred to the cumulative case."
   - This is the scope fence and is verbatim from the essay (L150). Do not cut. Noting only that a teenager will not parse "deferred to the cumulative case"; plainer wording would be AUTHORED.

4. **Explain script, L411** — LOW.
   - **Quote:** "The point is to make the question real, not to claim a knockdown."
   - This is advice to the believer against overclaiming, not a doubt the believer is coached to volunteer. I classify it (d), fine; mentioned only so nobody escalates it.

### Accuracy items
- **L1. Timothy O'Connor** named as a defender (Deep Dive L415): 0 hits in `leibniz.html`. Route to `apologia-citations` (port-or-don't-claim). It is a real work, but it is not certified here.
- **L2. Aquinas *ipsum esse subsistens* and the "Augustine, Anselm, Aquinas, Duns Scotus, Leibniz" *a se* list** (L413; *ipsum esse* again at L457): not in `leibniz.html` (grep for "ipsum esse": 0). Route to citations.
- **L3. "we live and move and have our being"** ("The Case, Plainly", L406): Acts 17:28, unreferenced and not in the essay. Scripture, so harmless; consider adding the reference.

### Bench (my count)
- **Defence:** Pruss 3, Gale 2, Craig 1, O'Connor 1, Duns Scotus 1–2, Aquinas, Anselm and Augustine (tradition list); Leibniz is the subject.
- **Dissent:** Oppy 6, van Inwagen 2, Russell 1.
- **Where the counter is wrong:** it sees only Craig 1 against Oppy 6. It misses Pruss, Gale, O'Connor and Scotus (defence) and van Inwagen and Russell (dissent).
- **Real picture:** about 9–10 against 9, roughly level. The BENCH flag is the counter's miss. Oppy's 6 mentions are mostly one answered exchange (L414) plus the repeat at item 2.

### What should stay
- The van Inwagen modal-collapse objection with the Gale–Pruss and free-choice replies, ending "reasonable, not desperate" (L412).
- The Oppy exchange, ending "on both counts the theist's is the better one" (L414).
- The scope fence at L413 ("it is not yet the full God of Christian worship") and the personal-ground step labelled as a further inference (L415, L469).
- The composition objection answered with the brick-wall point (L448, backed by the essay).
- The whole of "The Case, Plainly" (Move 5 is excellent pastorally).
- The closing 1 Peter 3:15 line.

---

#### 4. Counter notes for the tool owner
- **`tools/scholar-balance.json:92`** maps bare `\bCollins\b` to John J. Collins. On the fine-tuning card that turns Robin Collins (6 mentions, the card's main defender) into dissent. It will do the same wherever Robin Collins or Francis Collins (not covered by the lookbehind in some forms) appears in natural theology. The fine-tuning BENCH flag is an artefact of this.
- **The McGrews** are registered as defenders. On fine-tuning they are objectors (the measure problem).
- **Hostile witnesses** (Penrose, Hoyle, Vilenkin, Albert) are not recognised on this tab.
- **Uncounted names:** Guth, Hawking, Krauss, van Inwagen and Russell (dissent); Pruss, Koons, Gale, Wall, O'Connor, Leslie and Scotus (defence).

#### What I did NOT check
- The paired essays cover to cover. I used targeted greps only, and every "not in the essay" above was grep-confirmed. Spelling variants (entities such as `&rsquo;`) could hide hits; I tried the obvious ones.
- Any primary source (Albert's NYT review, Dyson, O'Connor, Aquinas, Vilenkin's quotes).
- The `ev-m-*` study pages, pocket cards, MK/ES mirrors, the Hossenfelder symmetry wording in `finetuning.html` (not on the card), and the other ten cards on the tab.
- Whether "The Case, Plainly" is free or paid on the live site, which affects how strict the NOT YET trigger is. I followed the Trinity-audit precedent: a hedge in "The Case, Plainly" without coaching counts as WITH GUIDANCE.
- Doctrine itself (nothing to hand to orthodoxy).
- I let several pieces of fence repetition pass on judgment: the Kalam scope line four times, and the Leibniz "not yet the full God" line.

### God's Existence tab, cards 04–06 (moral, consciousness, thomistic): pastor-lens audit

**Ratings**
- **arg-moral: WITH A WORD OF GUIDANCE.** Every tier is clean of named dissent and the case is strong. The problems are repetition: the same scope paragraph appears three times word for word, "honest" is used as a label about 10 times, the Street panel ends on a second limit box, and the Wielenberg reply has no named defender.
- **arg-consciousness: WITH A WORD OF GUIDANCE (borderline).** "Not a proof / not a knockdown / not a hammer" comes up about 10 times, three of them in The Case, Plainly. The Jackson concession is said twice and left unanswered. The verdict box ends on the limit.
- **arg-thomistic: WITH A WORD OF GUIDANCE.** The free tier, The Case, Plainly and both scripts are excellent. The verdict box puts the verdict first and ends on the limit, and it names Oppy with no answer. Two panels end on caveats. Kenny is named with no defender beside him. Plantinga is named as a theist who doubts divine simplicity, which the essay does not say and the argument does not need.

**What I read:** every tier of all three cards in full: ev-s1.html L525–692, L693–854, L855–1021. I read the brief, the CLAUDE.md READER-IN-THE-PEW rule and mission, `apologia-pastor.md`, the Trinity audit, and the relevant scholar-labels and known-traps rows. I ran `node tools/check-scholar-balance.mjs ev-s1.html` and the same with `--names`; both only read. Essays: targeted greps plus these sections read in full: moral.html L175–209, consciousness.html L145–189, thomistic.html L179–202. Nothing was modified.

**Counter (re-measured today, matches the brief):**

| Card | Defend / dissent / witness / plain-tier / hedges per 1k / repeats | Who `--names` counted |
|---|---|---|
| moral | 3 / 2 / 0 / 0 / 0 / 0 | Craig 3; Morriston 2 |
| consciousness | 2 / 0 / 0 / 0 / 1.1 / 0 | Swinburne 2 |
| thomistic | 1 / 6 / 1 / 0 / 0.5 / 0 (BENCH) | Plantinga 1; Oppy 4, Dawkins 1, Hitchens 1, Dennett 1 |

---

#### arg-moral (essay: library/moral.html)

**Fix queue**

1. **Same paragraph three times — REFRAIN (1), c, MEDIUM.**
   - The paragraph "The conclusion is thinner than the full Christian God … That is a long way from the God of Abraham, Isaac, and Jacob, and the careful defender says so plainly … signpost" appears:
     - in the free tier, in the syllogism's "What this does and does not show" box (L530);
     - in the Deep Dive, under "What the argument does, and does not, establish" (L576);
     - in the verdict box (L646).
   - **Fix:**
     - CUT the whole Deep Dive copy at L576. Its claim still stands in the verdict box in the same card.
     - In the free box at L530, CUT only "That is a long way from the God of Abraham, Isaac, and Jacob, and the careful defender says so plainly."
   - **Check:** the free scope fence still stands through "The conclusion is thinner than the full Christian God: … a moral lawgiver whose nature is the Good." The deism-gap fence stays in all three places.
2. **Street panel ends on a second limit (L626) — CAVEAT ENDING (7) plus the one-limit rule, c, MEDIUM.**
   - Quote: `<span class="pvl">The honest limit</span>This does not <em>prove</em> moral realism; it shows that <em>if</em> realism is true…`
   - **Fix:** CUT the row.
   - **Check:** the claim still stands in the Deep Dive at L575 ("And the theist has not thereby proved moral realism — only shown that if realism is true…"). The panel then ends on item 2, "a designing mind explains the fit more economically." That item claims nothing the cut row was qualifying.
3. **Wielenberg concession and the Euthyphro "live" tag said twice — REFRAIN (1) and COLD (8), c, LOW–MEDIUM.**
   - L611, Research item: "The honest concession. … — a point apologists too rarely concede —". This corrects fellow believers. **Fix:** CUT "— a point apologists too rarely concede —" in L611 only. The concession itself stays there, and the deep copy at L574 stays whole, as in essay L185.
   - L636: "the exchange is live, not settled". **Fix:** CUT this clause. It stands once in the Deep Dive at L576, and the panel's "Why it matters" lands the verdict.
4. **"Honest" used as a label (8): about 10 times.**
   - Where: L574 "The theist's honest reply", "This is the honest state of the debate"; L575 "Two honesties", "the honest claim"; L576 "honesty requires saying"; L611 "The honest concession"; L624 "the honest claim"; L626 and L646 "The honest limit"; L636 "The honest cost".
   - **Fix:** CUT the adjective or label word each time. If a label word is needed, "The cost" / "The limit" (AUTHORED, label only).
5. **Bench (3a) — Wielenberg is answered by an anonymous "theist".**
   - **Fix:** PORT the essay's named defender, moral.html L228: "defended at length in C. Stephen Evans, *God and Moral Obligation*". Put it after "commands require a commander" in L574, and optionally after L612. The verbatim port is footnote prose, so `apologia-citations` must confirm the fit.
   - Optional for Street: PORT the Schloss sentence, moral.html L196 ("The biologist Jeffrey Schloss, reviewing the evolutionary literature, finds robust accounts of cooperative behaviors but no settled account of our moral beliefs…").
6. **Optional, LOW.**
   - "Atheists can be good" appears 6 times: L530, L533, L546, L572 (parenthesis), L578 (parenthesis), L598. It is a guardrail, not a doubt, so it is not urgent. The parentheses at L572 and L578 could go; the claim stands at L533, L546 and L598.
   - L564 heading "Move 5: An invitation, not a knockout blow" is a title-tier hedge. Retitle (AUTHORED) or leave. The scope sentence under it ("It doesn't, by itself, prove the whole Christian story — the cross, the empty tomb, the Trinity") is a fence: KEEP.

**Accuracy items** (the essay was grepped, not read cover to cover)
- These are in the Deep Dive and Research Premise 2 and 1 but have 0 essay hits:
  - the "moral progress" argument (L573, L586);
  - "convergence of moral intuitions" (L573, L587);
  - the whole "social contract account", including "the Holocaust violated no social contract…" (L574, L600);
  - "Euthyphro 10a" (L576).
  The essay grounds premise 2 in reflective intuition and properly basic belief (L156–157) instead. Route to citations/argument, or port.
- "Modified Divine Command Theory, which Craig adopts" (L576, L635): the essay only says the reply is "summarized in Craig, Reasonable Faith, 181–182" (fn L224). Citations check.
- The card leaves out the essay's strongest positive material: the Nietzsche/Hume is–ought section (L200–204) and the relaxed-realism reply. Not an error; a candidate for porting.

**Bench, as I count it**
- Defence: Craig 3 and Adams 3. Adams is not in the registry, so the counter misses him.
- Dissent: Morriston 2, plus Wielenberg about 8 and Street about 5. Neither is in the registry.
- By distinct names: 2 defenders against 3 objectors. By mentions, roughly 6 against 15.
- **The counter's clean 3/2 is wrong.** Every objector is answered in the same paragraph, so this is bench (4) only, not (2).
- Registry needs: Adams (defender); Wielenberg and Street (dissenters). Street is arguably mixed, because the card turns her argument against secular realism.

**STAY**
- The free FAQ, "Correct. They plainly can and do…".
- Case, Plainly Moves 1–4, and the sun analogy.
- The Wielenberg steelman with the "wrong ledger" answer, said once in deep.
- The Euthyphro third option with water/H₂O.
- "Street is herself an anti-realist… wounds Wielenberg's free-floating facts at least as hard".
- The verdict box: it ends on "a personal source of the Good".

---

#### arg-consciousness (essay: library/consciousness.html)

**Fix queue**

1. **"Not a proof" drumbeat, including The Case, Plainly — REFRAIN (1) and WRONG TIER (3), c, MEDIUM–HIGH.**
   - Where it appears:
     - L724 "Not a proof that crushes every alternative, but a question of fit."
     - L728 "not a lawyer with a knockdown proof, but"
     - L734 "It is not a hammer for winning arguments."
     - L782 subtitle "A question of fit, not a proof"
     - L788 "Not a proof that crushes every alternative —"
     - L798 "not a knockout"; L800 "a weighing, not a knockdown"
     - L805 verdict title "A clue toward Mind, not a proof"
     - L808 "It does not prove God … Not a proof but a clue"
     - L742 (twice)
   - **Fix:** CUT the L724 sentence, so "That is the heart of it." runs straight into "Finite minds fit more comfortably…". CUT "not a lawyer with a knockdown proof, but" at L728. CUT the L734 sentence. CUT ", not a proof" from the L782 subtitle and the L805 title. CUT "Not a proof that crushes every alternative —" at L788.
   - **Check:** the bounded limit still stands once, in the verdict box at L808, and the weighing language stays at L798 and L800.
   - **Rating note:** if the coordinator treats The Case, Plainly as a free tier, these three lines trip the automatic NOT YET for a wrong-tier failure. I rated the card WITH GUIDANCE because they are scope statements, not doubts, and The Case, Plainly sits inside a `.pro` block.
2. **Jackson concession said twice and left hanging — DISSENT LEFT STANDING (2), REFRAIN (1) and CAVEAT ENDING (7), a, MEDIUM.**
   - L740 paragraph ends: "— though the argument is contested, and Frank Jackson, who devised the case, later abandoned the anti-physicalist conclusion he had drawn from it."
   - L752, Line 1 item 2: "The honest other half. The argument is contested, and Jackson himself later abandoned…"
   - **Fix:** CUT L752 item 2. At L740, follow the Jackson clause with a verbatim PORT of consciousness.html L169: "That much is bedrock, and it is the datum a naturalist ontology still has to account for." The paragraph then ends on our reason.
   - The zombie paragraph at L740 also ends on a caveat ("…exactly what physicalists contest"). LOW.
3. **Verdict box ends on the limit (L807–808) — CAVEAT ENDING (7), c, MEDIUM.**
   - **Fix:** MOVE the "The honest limit" row above "What it favours", so the box ends on "theism is, in our judgment, the strongest candidate…".
   - The fence "not yet the Triune God … historical evidence for the resurrection" stays inside the moved row.
4. **Deep Dive duplicates the verdict box (L742, "What it establishes, and what it does not") — REFRAIN (1), c, MEDIUM.**
   - Shared content: "panpsychism and naturalistic dualism remain in the field, as Chalmers and Nagel show". "Chalmers is not a theist" appears 4 times: L742 twice, L797, L808.
   - **Fix:** CUT the whole "What it establishes" paragraph at L742.
   - **Check:** every claim, including the Triune fence, still stands in the verdict box at L808. If keeping it, at least CUT "Honesty about scope matters most here." and "To claim more is to overreach."
5. **"Physicalism most widely held" said twice — REFRAIN (1), LOW–MEDIUM.**
   - At L742 and L795.
   - **Fix:** at L795, CUT "The failure of reductive materialism is itself contested — physicalism is still the most widely held view among philosophers — and even" and begin "Even granting the gap…". The claim stays at L742, as in essay L181.
6. **Bench (3a, 4) — PORT a believing defender.**
   - **Fix:** PORT essay L153 into Line 1 or Line 4: "Earlier, Robert Merrihew Adams had pressed a related intuition in his elegant essay "Flavors, Colors, and God" (1987): the qualitative character of experience fits far more naturally into a theistic universe—one whose ultimate explanation is personal and mental—than into a purely materialist one."
7. **"Honest" labels (8).**
   - Where: L742 "honesty requires"; L744 "the honest debate"; L752 "The honest other half"; L793 heading "The honest rivals"; L808 "The honest limit".
   - **Fix:** CUT the label words.

**Accuracy items** (0 essay hits each)
- The whole intentionality section with Brentano and Searle's Chinese Room (L741, Line 3 at L773–777).
- The philosophical zombie / conceivability argument (L740).
- "unbridged by decades of neuroscience" (L739, L763): "decades" has 0 hits.
- Route to citations/argument, or port.
- The Swinburne sentence (L742, L786) is verbatim from essay L153: OK.
- "Most widely held" matches essay L181 and the PhilPapers footnote: OK.

**Bench, as I count it**
- Defence: Moreland 2 (not in the registry) and Swinburne 2.
- Non-theist rivals: Chalmers about 3 as rival (also a witness in the free tier and Line 2), Nagel 3, Jackson 2. Searle is neutral (he only clarifies).
- **The counter's 2/0 is wrong:** neither Moreland nor any rival is in the registry.
- The real situation is roughly balanced, and the rivals are answered by the combination-problem weighing. Jackson is the one unanswered name.

**STAY**
- The free tier: Chalmers there is a witness to the gap, which is fine.
- Case, Plainly Moves 1–4, including John 1:4 and "why is anyone home at all?".
- The panpsychism combination-problem weighing, ending "in our judgment, the better explanation".
- The illusionism one-liner "an illusion is itself an experience".
- Line 2 "conceded by thinkers who are not theists, Nagel an avowed atheist among them" (a hostile witness).

---

#### arg-thomistic (essay: library/thomistic.html)

**Fix queue**

1. **Verdict box (L973–975) — DISSENT LEFT STANDING (2), CAVEAT ENDING (7) and REFRAIN (1), a/c, HIGH within this card.**
   - Order now: "What it establishes" (verdict), then "Honestly stated" (the L974 row), then "The honest limit" last.
   - The L974 row reads: "There is no scholarly consensus that the Five Ways succeed, nor that they fail — this is live, contested terrain (Graham Oppy asks whether the regress must stop at God rather than a necessary cosmos; and of the Five Ways the Fourth is widely judged the weakest…)".
   - Oppy is named with no answer, and the row repeats Deep Dive L907.
   - **Fix:** CUT the "Honestly stated" row whole. MOVE "The honest limit" row above "What it establishes", so the box ends on "…holds the world in being now."
   - **Check:** each cut claim still stands once in the Deep Dive at L907. That covers no consensus, Oppy *with* the Thomist rejoinder, and the Fourth Way being weakest, so the honesty floor is kept. The Triune scope fence stays in the moved row.
2. **"What caused God?" panel ends on a caveat (L955) — CAVEAT ENDING (7) and REFRAIN (1), c, MEDIUM.**
   - Quote: "This is the easy objection; the serious ones are harder, and honesty means facing them next."
   - **Fix:** CUT the row. The panel then ends on "God, as Pure Act, is neither — so the question does not apply."
   - In the Deep Dive at L907, CUT ", and honesty means facing them", keeping "The serious ones are harder."
3. **Inertia panel (L966) ends on self-reference.**
   - Quote: "— but the objection is serious and named, not waved away."
   - **Fix:** CUT that clause. The panel ends on "a level beneath the physics of motion".
4. **Kenny named without a defender beside him (3a), at L907 and L962–964.**
   - The reply is given as "The Thomist reply" / "The reply".
   - **Fix:** PORT essay L183: "Feser's reply, and that of contemporary Thomists, turns on what "motion" means." Put it at the start of the reply in both places.
5. **Plantinga in the simplicity section (L906) — CRITICAL DEFAULT (5) / doubt the argument doesn't need, b, MEDIUM. Also not in the essay (0 hits).**
   - Quote: "This sounds paradoxical, and some contemporary theists — Alvin Plantinga notably — contest the doctrine; but the classical tradition argues it follows from Pure Act."
   - **Fix:** CUT to "This sounds paradoxical, but the classical tradition argues it follows from Pure Act."
   - **Check:** the simplicity claim stays framed as "the tradition holds / argues", and the orthonote fence on simplicity and the Trinity STAYS.
   - **Counter effect:** cutting Plantinga removes the counter's only "defender". Fix the registry by adding Feser and Oderberg; do not leave Plantinga in.
6. **Self-congratulation (8), LOW.**
   - L907 "and saying so is accuracy, not weakness": CUT.
   - L907 "Candor also demands conceding the weak link:": optionally CUT the label and keep the Fourth Way sentence.

**Accuracy items** (0 essay hits each)
- Plantinga (L906).
- "as Edward Feser has pressed against the New Atheists (Dawkins, Hitchens, Harris, Dennett)" (L907, L951). The essay uses Russell's 1927 lecture (L169–171); PORT that instead, or verify.
- Acts 17:28 (L896).
- The Pure Act section's cold iron bar, sapling, and Feser "Goodness itself, Power itself" (L905, L942): "Goodness itself" has 0 hits.
- The "Divine simplicity has crucial apologetic implications" paragraph (L906). The essay touches simplicity only in its L189 orthonote.
- The Newton "state, not a change" point and the Oppy rejoinder are in the essay (L183, L189): OK.

**Bench, as I count it**
- Defence: Feser 4 and Oderberg 1, neither in the registry, plus Aquinas as primary source.
- Dissent: Kenny 2 (not in the registry), Oppy 3–4, and Plantinga (counted as a *defender* by the counter, wrongly).
- Dawkins, Hitchens and Dennett are counted as dissent, but they are the "easy objection" that "misses" and is answered at once. "Harris" alone does not match the "Sam Harris" pattern.
- The BENCH flag is mostly a registry artefact. The real gap is Kenny named without Feser beside him (item 4).

**STAY**
- The free tier, including the scope sentence "one strand in a cumulative case that points to the personal, triune God". It does not claim the argument itself reaches the Trinity.
- All of The Case, Plainly (stick and hand, paintbrushes, "a song being sung", Acts 17:28).
- The Deep Dive's per se / per accidens exposition.
- The simplicity orthonote.
- The inertia reply ending "not whether Newton refuted Aquinas".
- The Oppy rejoinder in deep.
- Deep's limit then "The verdict" (L907–909), which is the correct order.

---

#### What I did NOT check
- I did not read the paired essays cover to cover: greps plus the sections listed above. Every "not in the essay" is from a grep and should be re-confirmed before acting.
- No primary or secondary source was verified: Evans, Schloss, Adams 1987, Feser vs New Atheists, Euthyphro 10a, Brentano, Searle, Plantinga on simplicity.
- Not checked: the ev-m mastery pages, pocket cards, Debate Arena, and the MK/ES mirrors.
- Doctrine is not certified (`apologia-orthodoxy`). I noted nothing doctrinal beyond confirming the simplicity orthonote stays.
- On judgment, I let the "atheists can be good" repetitions in the moral card pass, because the guardrail is a fence.
- Whether The Case, Plainly counts as a free tier for the automatic NOT YET is the coordinator's call (consciousness item 1).

### God's Existence tab, pastor's-eye audit: arg-reason, arg-ontological, arg-religious (READ-ONLY)

**Bottom line:** I found no doctrinal error on any of the three cards. Ratings: **arg-reason WITH A WORD OF GUIDANCE**, **arg-ontological NOT YET (cuts only)**, **arg-religious WITH A WORD OF GUIDANCE**.

The problem is the usual one: the same caveat said in tier after tier. On the ontological card it starts in the free tier and the Case, Plainly. All three research-box verdicts state the case first and the limit second, which goes against the 2026-11-04 owner ruling (limit before verdict).

There are also accuracy items where a card says more than its essay. The biggest is the whole Gödel section on the ontological card. On the reason card, the Churchland and Nagel quotes are not in its essay. On the religious card, the Aquinas "straw" story and the mystics list are not in its essay.

**What I read:** I read every tier of all three cards in full (ev-s1.html L1022–1531): free summary, argument box, `ex`, Questions people ask, Case, Plainly, Deep Dive with the explain and In-conversation scripts, every research box, and the verdicts. I checked the essays with targeted greps only and did not read them cover to cover. I also ran `node tools/check-scholar-balance.mjs ... --names` on the cards and on the three essays. It only reads files.

Line numbers below are from my read of ev-s1.html. Grep the quoted phrase before editing.

---

#### 1. arg-reason (L1022–1190): WITH A WORD OF GUIDANCE

**Main reason:** "the probability version is contested" is said 3×, "defeater-style consideration" 4×. The deep-dive mention of Fitelson and Sober gets no answer from us. Nothing names a dissenter in a free tier, and the Case, Plainly is strong.

**Counter:** 22 / 0 / 0 / 0 / 0.9 / 0 (defence Plantinga 18, Lewis 4).

### Fix queue
1. **Deep Dive, L1078.** "In fairness, the probability version is contested — critics such as Branden Fitelson and Elliott Sober dispute Plantinga's treatment of conditional probability, and the exchange remains unresolved."
   - Failures 1 (refrain) and 2 (dissent left standing), type (a). MEDIUM.
   - The same names come back at L1134. This paragraph gives no reason for our reading.
   - **CUT** this sentence. Keep "The argument functions best as a defeater-style consideration… Our verdict, chastened to its proper size…". That leaves limit-then-verdict in the right order.
   - What the cut qualified: Plantinga's P(R|N&E) claim. That claim is attributed to Plantinga throughout ("Plantinga argues", "Plantinga concludes"), so it still stands. The contest stays stated once, in Line 5 directly below.
2. **Research Line 5, L1134.** "…so the argument works best as a defeater-style consideration, not a stand-alone proof."
   - Failure 1 (the same point at L1078, L1137 and L1145). LOW–MEDIUM.
   - **CUT** that clause. Line 5 then runs into li 3, which ends on our answer: "naturalism has not yet shown how content-blind selection yields truth-tracking minds." That is the essay's own landing (reason.html L188/L242).
3. **Line 5 "Why it matters", L1137.** "The argument is a serious defeater-style consideration, not a knockdown — and its best defenders say so."
   - Failures 1 and 7, the box ends on the limit. "its best defenders say so" is not in reason.html (grep: no "knockdown" or "defenders say").
   - **CUT** "— and its best defenders say so" at least. The rest repeats the verdict box, so it can be cut too.
4. **Case, Plainly, L1058, and Line 3, L1110.** "(though he later retracted the argument)"
   - Haldane is a hostile witness, so naming him is fine. But the retraction is raised in the Case, Plainly with no answer. Failure 2, type (c). MEDIUM.
   - **PORT** the answer verbatim from reason.html:146: "but the difficulty he had named outlived his second thoughts." Do not cut the retraction: dropping it would misstate the witness, which breaks the honesty floor.
5. **Case, Plainly, L1052.** "Notice how honest this leaves us."
   - Failure 8, self-praising "honest". **CUT.**
   - KEEP the next sentence ("The claim is not that a person who rejects God cannot reason…"). It is the "atheists can reason" fence.
6. **Line 5, L1131.** "Serious critics have pressed hard, and honesty names them."
   - Failure 8. **CUT** ", and honesty names them".
7. **Deep Dive, L1077.** "This is why human beings are the only creatures who do science… Our cognitive capacities far exceed what survival requires because they were designed for more than survival — they were designed for truth."
   - Not in the essay (grep "only creatures", "far exceed": 0). It is a separate argument in our voice that a sceptic would hit at once. LOW–MEDIUM.
   - **CUT** both sentences. The paragraph then ends on "…including truth about God."
8. **Case, Plainly, L1050.** "a careful, modest worry". Undersells the argument in the plain tier. LOW, optional: **CUT** ", modest".

### Accuracy items (not hedge items)
- **Churchland:** the quote (L1076, L1098) and the FAQ gloss "has argued that evolution is largely indifferent to truth" (L1032) are **not in reason.html** (grep "Churchland": 0). The gloss may say more than her text does. Send to apologia-citations.
- **Nagel:** the "Evolutionary naturalism implies…" quote (L1077, L1111) is **not in reason.html** (grep "Nagel": 0). consciousness.html cites *Mind and Cosmos*, but for a different quote. Send to citations.
- **"P(R|theism) is high — not 1.0, given the distorting effects of sin"** (L1076): not in the essay. It is theologically sound (the noetic effects of sin). LOW.
- **The chess/poetry analogy** in the free `ex` (L1031): not in the essay, and weak (the issue is whether reason tracks truth, not which field it works in). LOW.

### Bench
- **As I count it:** defence is Lewis about 8 (the counter found 4, probably missing the "C.S." spellings), Plantinga 18, Reppert 3 and Balfour 1 (neither counted). Hostile witnesses are Haldane 3, Churchland 3 and Nagel 2, none counted. Dissent is Anscombe 2, Fitelson 2 and Sober 2, all uncounted.
- **Where the counter is wrong:** its "0 dissent" is wrong. The real figure is about 30 v 6 (+8 witnesses), so the bench is still healthy.

### What should STAY
- The Case, Plainly. It is warm and builds on John 1:1 and the image of God.
- The "not that atheists can't reason" fence (L1052, L1099).
- The Anscombe paragraph (L1075). It is honest, and its answer (Lewis rewrote the chapter) sits in the same place.
- The tiger and content-blindness reply (L1077, L1135).
- The verdict-box scope fence (L1145: "not a demonstration of the God of Abraham…").

---

#### 2. arg-ontological (L1191–1355): NOT YET (cuts only)

**Main reason:** the "it doesn't compel / its defender never claimed it does" drumbeat. It starts in the free `ex` and the Case, Plainly ("genuinely debated… among Christian philosophers themselves", "a card slipped up a sleeve", "feels too quick" ×2). The explain script also carries a coached limit. Separately, the whole Gödel section is not in the essay.

**Counter:** 16 / 4 / 0 / 0 / **2.6 HEDGE-DENSITY** / 0 (Plantinga 16; Mackie 2, Oppy 2).

How often the hedges recur on this card:
- "debated" 4× (L1201, L1230, L1243, L1300)
- "contested" 3× (L1203, L1243, L1299)
- "disputed" 3× (L1242, L1243, L1276)
- "never claimed / never billed / doesn't compel" about 7× (L1201, L1230, L1236, L1243 ×2, L1290, L1310)

### Fix queue
1. **Case, Plainly, L1230.** "Let's be candid, in the spirit of gentleness and honesty this site tries to keep. This argument is genuinely debated — not just between believers and atheists, but among Christian philosophers themselves."
   - Failures 3 and 8. HIGH: a wrong-tier hedge with self-praising "honesty".
   - **CUT** both sentences. "Plantinga gave us the sharpest version, and his own verdict was that it shows faith in God can be rational…" stands alone and is the positive form of the limit.
   - Also **CUT** ", even if it doesn't knock you flat" from the L1228 heading (a hedge in a heading).
2. **Case, Plainly, L1206.** "Many people, believers included, hear it and feel a flicker of suspicion, as if a card has been slipped up a sleeve somewhere. That reaction is honest, and it is old."
   - Failure 3, which volunteers a suspicion in the opening paragraph. HIGH.
   - **CUT.** The paragraph then runs "…arrive at God himself. So let's walk it slowly…".
3. **Case, Plainly, L1220.** "If that feels too quick, you're in good company. It has felt too quick to careful thinkers for nearly a thousand years. But it also refuses to fully go away…"
   - Failures 3 and 1 (with L1201 and L1267). HIGH.
   - **CUT** the whole paragraph. After cuts 1–3 the Case, Plainly is still honest about the limit: it keeps "Not proven — just possible" and "The tiny word 'possible' turns out to carry the whole weight".
4. **Free `ex`, L1201.** Two cuts here:
   - "This argument feels like a trick the first time you hear it — and it's been debated by philosophers for nearly a thousand years."
   - "The ontological argument does not prove God's existence to a neutral inquirer, and its foremost modern defender never claimed it does;"
   - Failures 3 and 7: the free tier ends on the limit. HIGH.
   - **CUT** both and capitalise "Even granted in full…". Keep that sentence: the "does not reach the Christian God by thought alone" scope fence stays.
   - What the cut qualified: the modal conditional. It is stated as a conditional ("if… possible, then"), so nothing is overclaimed. The second sentence is verbatim from ontological.html:199 and also stands at L1243.
5. **Explain script, L1236.** "(Offer this as an invitation, not a slam-dunk: it does not compel someone who will not grant that such a being is possible.)"
   - Failure 3, a coached limit in a script. MEDIUM–HIGH.
   - **CUT.** The verdict box (L1310) already says "not that it forces the door on someone who will not grant the possibility". The In-conversation question asks the possibility question honestly.
6. **Free FAQ, L1203.** "Whether that reply fully succeeds is contested, but"
   - Failures 3 and 1 (the same clause at L1243 and L1299). MEDIUM.
   - **CUT** the clause and capitalise "The disanalogy…". The claim stays as Anselm's and Plantinga's reply. The deep dive keeps the one "contested" statement (L1243, as in essay L173).
7. **Deep Dive, L1243, end of Objection 3.** "— which is exactly why its foremost defender never claimed more."
   - In the same paragraph's final section: "The ontological argument does not prove God's existence to a neutral inquirer, and its foremost modern defender never claimed it does."
   - Failure 1. MEDIUM.
   - **CUT** both. The Plantinga quote just before ("cannot, perhaps, be said to prove…") makes the point once, in his voice. The fence "Even granted in full…" stays.
8. **Research box, L1290.** The same "which is exactly why its foremost defender never claimed more". **CUT** that clause (refrain).
9. **Deep Dive, L1241, the Mackie/Oppy paragraph.** "…leaving the argument inert as a tool of persuasion. The sharpest modern objection targets exactly this possibility premise. That is the argument's real pressure point, and it is taken up in the objections below."
   - Failures 2 and 1 (the names repeat at L1287). The paragraph ends on the dissent. MEDIUM.
   - **CUT** the paragraph. Objection 3 states the problem in full and answers it, and L1287–1288 name the critics beside our reply. Grep showed nothing else points at it.
   - Alternative if the names must stay in the deep dive: **PORT** ontological.html:195, "Defenders such as Plantinga, and in a formalized key the work surrounding Kurt Gödel's modal proof, reply that the concept of maximal greatness is coherent and its denial unproven." Replace the last two sentences with it.
10. **Research boxes L1299, L1300, L1302.** Cut these three clauses:
    - "Whether that fully succeeds is contested, but"
    - "— though whether it fully escapes Kant is itself debated"
    - "— another reason to hold the argument as an invitation, not a hammer"
    - Failures 1 and 7. "invitation, not a hammer" appears 4× in ev-s1, a refrain across cards. **CUT** all three.
    - The Kant qualifier stays once in the deep dive (L1243, a port of essay L179). Do **not** cut "whether it touches Anselm's own reasoning is itself disputed": that hedge cuts *against Kant*, and cutting it would make Anselm look more defeated.
11. **Gödel: Deep Dive L1242 (3 paragraphs) and research li L1276.**
    - Failures 1 and 8. "Disputed", "modal collapse" (never explained) and "not a proof that settles the question" each appear 3×, and the section ends on the caveat.
    - **CUT** the section and the li (with it, the `<ol>` that holds it). Also drop "Gödel's proof," from the L1235 subtitle, which the cut would otherwise strand.
    - See the accuracy item below.
12. **Verdict box L1309–1310.** It ends "…not a proof that forces it — and not, by itself, the whole house."
    - Failure 7. **MOVE**: swap the two `pvr` rows so "The honest limit" comes before "What survives". This is the same fix the Trinity audit gave.
    - Keep the scope fence whole.

### Accuracy items
- **The Gödel section (L1242, L1276) is not in ontological.html.** Grep for "1941", "Scott", "Sobel", "Benzm", "Isabelle" or "machine" finds nothing. The essay mentions Gödel only in two parentheses (L187, L195).
  - The card's specific claims rest on no certified source: the dates 1941/1970/1987, Scott's variant, Sobel's modal collapse, the Benzmüller and Woltzenlogel Paleo Isabelle/HOL check, and the inconsistency in Gödel's original.
  - The fix is CUT (item 11), or send it to citations if it is kept.
- The S5 sentence (L1241) and "Kant's objection persuaded most philosophers" (L1201) are both in the essay (L165, L199), so they are supported.

### Bench
- **As I count it:** defence is Anselm about 12 (uncounted) and Plantinga 16. Dissent is Gaunilo about 5 and Kant about 5 (both uncounted), Mackie 2 and Oppy 2, plus "many philosophers" 3× with no names.
- **Where the counter is wrong:** its 16 v 4 makes the card look more balanced than it is. By names it is 2 defenders v 4 dissenters. Each objector is answered beside Plantinga, so rule 3a is met.
- **Thin bench:** the only modern defender named is Plantinga. Descartes is a defender named in the essay (L147–149) and could be PORTed if wanted. Do not add names from memory.
- The hedge-density flag is correct.

### What should STAY
- Anselm at prayer, "faith seeking understanding" (L1232).
- The "impossible or necessary, no 'probably'" frame (L1232, L1245).
- The maximal-pizza FAQ.
- Objection 3's symmetry reply: "maximal greatness is a positive, coherent concept whose impossibility would need a hidden contradiction no one has produced".
- The Plantinga quote section.
- Both scope fences (L1201 and L1243/L1310: "not, by thought alone, the specifically Christian God… known as triune and incarnate only through revelation").

---

#### 3. arg-religious (L1356–1531): WITH A WORD OF GUIDANCE

**Main reason:** the diversity and "not a public proof" limit appears 3× in the free tier and about 8× across the card, with verbatim copies (L1364 = L1416; L1419 = L1486). The deep tiers also carry hedges with no reason given ("itself a live dispute", "should be labelled as contested"). The Case, Plainly is excellent and hedge-free.

**Counter:** 10 / 0 / 0 / 0 / 0.7 / 0 (Swinburne 10).

### Fix queue
1. **Free argument box, fig-scope, L1364.** "…and it does not function as a public proof that should compel a determined skeptic."
   - Failures 3 and 1: a bare limit in the free tier, verbatim again at L1416. MEDIUM–HIGH.
   - **CUT** this clause only.
   - Leave the "shared report, not a shared object" pluralism fence and the "Which God is true is settled elsewhere" scope fence. Both are fences, and that wording was fixed by orthodoxy (essay stamp: "false common ground removed").
   - Note for owner/orthodoxy: the pluralism fence appears twice in the free tier (fig-scope and FAQ Q2), and the scope fence three times (fig-scope, `ex` L1365, FAQ Q2). I have not proposed a cut because these are fences.
2. **Research Line 1 "Why it matters", L1431.** "— and whether the Principle of Credulity is finally too permissive is itself a live dispute."
   - Failures 7, 2 and 1 (again at L1414). MEDIUM.
   - **CUT.** The box then ends on our argument: "…comes down to already assuming he is not there". That claim is already qualified by "Absent such a defeater", so it stands. The permissiveness debate stays once, answered, at L1414.
3. **Deep Dive, L1415–1416, "The honest state of the question".** "…but neither has won the field, and the contested points should be labelled as contested."
   - This reads like an editor's note left in the copy (failure 8). The rest of the paragraph repeats the free fig-scope and the verdict at L1419 (failure 1). MEDIUM.
   - **CUT** the whole subsection (heading + paragraph). The verdict (L1418–1419) says everything it says.
   - What it qualified: the "landmark" status of Swinburne and Alston (essay L180). The verdict keeps the limits, so nothing is overstated.
4. **Deep-dive verdict, L1418–1419.** **MOVE** L1419 (the "This is evidence, not a knockdown proof…" limit) above L1418, so the section ends on "a genuine clue about the way things are". Owner ruling: limit before verdict.
5. **Research verdict, L1485–1486.** **MOVE**: swap the rows so "The honest limit" comes first.
   - The same template order appears in all three of my cards (reason L1144–1145, ontological L1309–1310), and probably across the tab.
   - Reason's limit row already ends on a positive line, so its swap is cosmetic. Ontological's is needed.
6. **Research Line 5, L1478.** "— and saying so is accuracy, not weakness." Failure 8, defensive and talking about itself. **CUT.**
7. **Deep Dive, L1409.** "and honesty requires saying so" (failure 8). **CUT**, leaving "Across traditions the picture is more complicated: …" (a colon edit only).
8. **Deep Dive, L1414.** ", whatever verdict the wider debate reaches" leaves the paragraph trailing off on a hedge. LOW. **CUT**, so it ends on "…not epistemically on all fours with it."

### Accuracy items
- **Not in religious.html** (grep for "Aquinas", "Julian", "Augustine", "Ostia": 0; "straw" appears once, in "not knocked down as straw"):
  - the Aquinas "like straw" episode (L1410, L1441);
  - the Teresa / John of the Cross / Julian / Augustine-at-Ostia list (L1409–1410);
  - "Aquinas was the greatest philosopher of his age" (a superlative in our voice).
  - The story is traditional, but no certified source carries it. Send to citations, or keep only the Pascal line, which is in the essay.
- **Verified in the essay:**
  - Granqvist 2005 and the Persinger lab equipment (L160, fn 8–9)
  - Newberg declining the debunking reading (L160)
  - Swinburne's "epistemically" principle
  - James's four marks (L142)
  - "every documented culture" (L136)
  - "landmark… neither has won the field" (L180)
  - Isaiah (L174)
  - the pluralism fence (L166)

### Bench
- **As I count it:** defence is Swinburne 10, Alston about 5 (uncounted) and James about 3 (for the data). Dissent is Persinger 3, uncounted and answered by Granqvist in the same place. Newberg is a data source who declines the debunking reading: neither defence nor dissent.
- **Where the counter is wrong:** it misses Alston and Persinger. The real figure is about 18 v 3.
- Hick and Mackie are named in the essay but not on the card; the diversity objection appears there without a name. That is fine under rule 3c.

### What should STAY
- The whole Case, Plainly: the church stories, the "mother / visual cortex" reply, the oasis, Isaiah's "Woe is me", the rope.
- "This is, in our judgment, the strongest objection" (said once, then answered).
- The Persinger/Granqvist paragraph.
- Alston's parity argument.
- The astrology reply.
- Both fences ("shared report, not a shared object"; "Which God is true is settled elsewhere… by Christ").

---

#### Where the counter misses, across my three cards
- **arg-reason:** uncounted Anscombe, Fitelson and Sober (dissent), Reppert (defence), and Haldane, Nagel and Churchland (hostile witnesses).
- **arg-ontological:** uncounted Anselm (defence) and Gaunilo and Kant (dissent). Its 16 v 4 looks more balanced than the card is.
- **arg-religious:** uncounted Alston (defence) and Persinger (dissent).
- None of these changes a BENCH verdict. The counter does not see refrains when the wording varies. Reason's "contested / defeater-style" ×3–4 and ontological's "never claimed" ×7 both count as 0 repeats.

#### What I did NOT check
- I did not read the three essays cover to cover: targeted greps only. Every "not in the essay" above is grep-confirmed.
- No primary sources:
  - the Churchland, Nagel, Plantinga (*Nature of Necessity* p. 221) and Swinburne quotes;
  - the Gödel literature;
  - the Aquinas story.
- Not read:
  - the `ev-m-reason`, `ev-m-ontological` and `ev-m-religious` study pages;
  - the pocket cards;
  - any MK/ES mirrors;
  - the other ten ev-s1 cards (except to note the "invitation, not a hammer" count of 4 in the file).
- Judgement calls:
  - I treated the fig-scope box text on arg-religious as visible free-tier copy. I did not render the page.
  - I let the S5 jargon sentence (L1241) and the "Premise 2: if it feels too quick" research line (L1267) pass as deep-tier material. Both are LOW candidates if the owner wants more trimmed.
  - Whether the repeated pluralism and scope fences can go down to one copy per tier is for the owner and the orthodoxy lens, not me.

### Pastor's-eye audit: ev-s1.html cards 10–13 (beauty, evil, desire, properly-basic)

I read every tier of all four cards in full: free plain-English summary, argument list, example box, "Questions people ask", "The Case, Plainly", the Deep Dive (including the "How to explain this simply" and "In conversation" scripts), the verdict, every line of "Research the argument, line by line", and the orthonotes. For the paired essays I used targeted greps only; I did not read any essay cover to cover. The essays are `library/beauty.html`, `library/evil.html`, `library/evil-evidence.html` (Line 2 of the evil card links there), `library/desire.html` and `library/properly-basic.html`. I modified nothing.

**Counter numbers, from the brief:** beauty 6/2 · evil 9/8/3 · desire 3/0 · properly-basic 46/1.

I checked who the counter is counting against `tools/scholar-balance.json`. Its defender list has Swinburne, Plantinga and C. S. Lewis. Its dissenter list has Hume, Mackie, Oppy, Hick and Dawkins. Nobody else named on these four cards is in the registry either way, so the counter's figures leave out most of the real bench (detail under each card).

#### Ratings

| Card | Rating | Main reason |
|---|---|---|
| `arg-beauty` | NOT YET (cuts only) | The free answer to "Isn't beauty just subjective?" ends on "the jury is genuinely out" (a caveat in a free tier, and the answer ends on it). That phrase appears 3×, and "an inference, not a demonstration" 3×. The verdict box repeats the Swinburne paragraph and closes on the limit. |
| `arg-evil` | NOT YET (cuts only) | Two free-tier spots (the example box and the first FAQ answer) raise the "internal critique" caveat and point to the deep dive for the answer. Wielenberg is named in the free example box. Almeida and Oppy are named with no defender beside them. Substantively this is the strongest card of the four. |
| `arg-desire` | WITH A WORD OF GUIDANCE | "Honest people divide over the longing's weight" sits in "The Case, Plainly". Beversluis is named with no defender beside him. A whole Pascal section and an anthropology section are not in the essay. |
| `arg-properly-basic` | NOT YET (cuts only) | The free FAQ names Martin, DeRose and Rowe and ends "This is a contested reply, not a knock-down one." Conee and Feldman appear 3× (once in "The Case, Plainly"). |

---

#### 1. `arg-beauty` (L1533–1697)

**Rating: NOT YET (cuts only).** The free tier ends one answer on an unanswered limit, and the card says the same few caveats over and over.

### Fix queue (most serious first)

1. **Free FAQ, L1544.** Quote: *"Yet candor requires the admission that this is an inference, not a demonstration; on the central premise — that beauty is objective — the jury is genuinely out."*
   - Failure: type 3 (wrong tier) and type 7 (the answer ends on the caveat). HIGH.
   - **CUT** the sentence.
   - What it qualified: "The capacity for this kind of aesthetic experience seems disproportionate to mere survival needs." That claim is already hedged by "seems" and still stands. The limit stays in the deep-dive objections and in the verdict.

2. **Deep Dive, "C.S. Lewis's argument from desire applied to beauty", L1581.** Quote: *"Wanting something does not make it exist, and the argument from desire is not a proof. Candor requires the concession: the major premise is the contested hinge, and it cannot be proved."*
   - Failure: type 1 (refrain). MEDIUM. This is the desire essay's sentence (`desire.html:178`) carried into the beauty card; "contested hinge" is found 0× in `beauty.html`.
   - **CUT.**
   - What it qualified: Lewis's three steps. Those are explicitly attributed ("His argument proceeds in three steps"), so they still stand without it, and the verdict carries the limit.

3. **Deep Dive objections, "Beauty is in the eye of the beholder", L1583.** The Hume paragraph quotes Hume but leaves out the essay's best reply. It then ends: *"On the central premise the jury is genuinely out; this is an inference, not a demonstration."*
   - Failure: type 2 (dissent answered thinly) and type 7 (paragraph ends on the caveat). MEDIUM.
   - **PORT** `beauty.html:176` verbatim: *"We argue about beauty as if we could be wrong; we think the person who finds a garish billboard lovelier than a Rembrandt has made a mistake, not merely registered a different sensation. Hume's own retreat to 'true judges' concedes the point: he could not finally treat all tastes as equal, and reached for a standard."*
   - Then **MOVE** "But a determined subjectivist can hold…" up, before "The theist replies…".
   - Then **CUT** the closing "On the central premise the jury is genuinely out; this is an inference, not a demonstration." The paragraph's first sentence already concedes that the premise is contested, so the limit is still stated once.

4. **Verdict box (Deep Dive L1585–1586, and the research-tier verdict L1651–1652).**
   - Paragraph 1 (L1585) repeats the Swinburne paragraph just above it at L1583, including "moves the needle only a little". Paragraph 2 opens with the limit. So the box offers a weakness, then the limit, then the scope sentence, and never actually lands a verdict. Failure: type 1 and type 7. MEDIUM.
   - **CUT** L1585. The Swinburne claim still stands at L1583.
   - **PORT** `beauty.html:186`, placed after the limit and before the scope fence: *"It shows that beauty is a real datum demanding explanation, and that theism explains it with a peculiar grace: one Author for the cosmos, its elegant laws, and the minds that thrill to both. It shows that naturalism, while not refuted, must absorb beauty as an unpredicted extra…"*
   - In L1586 and L1652, **CUT** "so that thoughtful people weighing the same data still land on different sides". "Persuading by resonance and fit" stays and still stands.
   - In the research verdict, the "What it offers" slot (L1651) should take the same port instead of the "needle" sentence.

5. **Research Line 4, L1627–1632.** One box stacks four hedges:
   - the label "the load-bearing premise is contested";
   - "genuinely disputed, and no honest version pretends otherwise";
   - "On this premise the jury is genuinely out";
   - "an inference, not a demonstration".
   - Failure: type 1. LOW–MEDIUM.
   - **CUT** "On this premise the jury is genuinely out." and "and no honest version pretends otherwise".

6. **Free plain-English summary, L1537.** *"beauty is a surd"* is jargon in the free tier. Failure: type 8. LOW. It is the essay's word (`beauty.html:148`). **CUT** "a surd —"; the gloss "a brute, unpredicted bonus" carries the meaning.

7. **Scruton parenthetical, ×2 (L1583, L1618).** Failure: type 1. LOW. Keep it in the deep dive (it is an honest witness label) and **CUT** it from Line 3. See also the accuracy item below.

### Accuracy items

- **Scruton is not in the essay** (grep: 0 hits). The card says he *"remained personally ambivalent about God and denied an afterlife"*. That is a factual claim about his late beliefs; route it to `apologia-citations`.
- **Not in the essay** (0 hits each): "moves the needle only a little" (the essay says "modest evidence taken alone, raises the probability"), Tolkien's eucatastrophe, mono no aware, Hopkins' "The Windhover", Turner, and "news from a country we have never yet visited" (*Weight of Glory* is cited 4× in the essay, but this phrase is not). These are colourful and probably accurate, but they are unported.
- The Hume quote, Darwin and the wasp (`beauty.html` cites the 22 May 1860 letter to Asa Gray), "Late have I loved you", Balthasar's seven volumes, and the Swinburne framing are all in the essay.

### Bench

- **My count.** Defence: Lewis, Augustine, Balthasar, Swinburne (Tolkien in passing). Dissent: Hume, Darwin (the objection). Scruton is a witness.
- **Where the counter is wrong.** Its 6/2 counts only Lewis/Swinburne against Hume. It misses Balthasar and Augustine as defence and Darwin as dissent. The balance holds either way.

### Should stay

- "The Case, Plainly" in full. It is lyrical, clean, and ends on "the beginning of the road home."
- The ugliness objection, and its "mirror of the problem of evil" framing.
- The scope fence "a Source of beauty, not yet the God of the creeds". This is a fence, not a hedge.

---

#### 2. `arg-evil` (L1699–1866)

**Rating: NOT YET (cuts only).** The free tier twice coaches the "internal critique" limit and defers its answer, and it names a dissenter. After about four small cuts and two ports this card could be handed over. The mystery is conceded first, there is no tidy theodicy, and Plantinga is labelled a *defense*: all three guardrails are in place.

### Fix queue (most serious first)

1. **"Internal critique" caveat in the free tier: example box L1708 and FAQ 1 at L1709.**
   - Quotes: *"— though a skeptic can still press it as an internal challenge, which the deep dive takes up"* (L1708) and *"— though a skeptic can still press the problem as an internal critique, which the deep dive takes up"* (L1709).
   - Failure: type 3 and type 1. The same caveat appears about 6× in the card: L1708, L1709, L1753 twice, L1754 and Line 2 at L1775. HIGH.
   - **CUT** both free-tier clauses.
   - What they qualified: in each case the claim is already scoped by the card itself ("Pressed as a claim about real evil…" and "the popular form of the objection…"), so the claims still stand.
   - Also **CUT** the duplicate closing sentence at L1753, "So the popular form… no answer to the internal-critique version taken up below." The long statement just before it carries the caveat.
   - The caveat is then kept in the deep dive and in Line 2.

2. **Wielenberg named in the free example box, L1708.** Quote: *"Secular moral realists such as Erik Wielenberg agree wholeheartedly…"*
   - Failure: type 3 (rule 3c). MEDIUM.
   - **CUT** "such as Erik Wielenberg" in the free tier only; rule 3c explicitly allows stating the position without a name there. Keep the name in the deep dive (L1753).
   - Do **not** cut the whole sentence. It is what protects the "never say atheists can't be moral" fence for the sentence before it.

3. **Epistemic humility and the critic's last word, L1754.** Quote: *"critics such as Michael Almeida and Graham Oppy press it…"*
   - Failure: type 4 (two dissenters named, no defender named beside them; the humility reply cites only Isaiah). MEDIUM.
   - **PORT** `evil.html:164` verbatim into the "Epistemic humility" paragraph: *"Stephen Wykstra replied in 1984 that Rowe's inference smuggles in an assumption we cannot justify. Wykstra's principle, CORNEA (the 'Condition of Reasonable Epistemic Access'), holds that one may move from 'I see no justifying reason' to 'there probably is none' only if it is reasonable to expect that, were there such a reason, one would likely see it."*

4. **The reply that follows, L1754.** It ends: *"That is a real and defensible position. It is not a victory, and it should not be sold as one."* The card has dropped the essay's grounding sentence.
   - Failure: type 2 (the reply is thinner than the essay's). MEDIUM.
   - **PORT** `evil.html:182`, before "Unexplained evil…": *"And the believer's confidence in God's goodness, on the Christian account, is not chiefly an inference from a balanced ledger of the world's pains and pleasures; it rests elsewhere — on the character of Christ, on the resurrection as a public event, on encounter and testimony. If there are independent grounds for trusting that God is good, then…"*

5. **"Sell / sold" refrain, ×5:**
   - "The Case, Plainly", L1735: "No Christian should sell it as more than it is"
   - L1754: "none should be sold as a complete explanation"
   - L1754: "it should not be sold as one"
   - Line 3, L1787: "No Christian should sell it as more."
   - Line 4, L1801: "None of these should be sold…"
   - Failure: type 1 and type 8. LOW–MEDIUM.
   - **CUT** the Line 3 and Line 4 instances. Keep "The Case, Plainly" one: it is the fence that Plantinga's is a defense, not a proof.

6. **"This is live and unresolved by either side" ×2 (L1754, and Line 4 at L1796).** **CUT** the Line 4 instance; the deep-dive one is a verbatim port from `evil.html:186`. LOW.

7. **Free plain-English summary, L1703.** Quote: *"— the hardest form of it remains, and this card faces it honestly —"*. Failure: type 3 and type 8 (calling the card "honest"). LOW. **CUT** the clause between the dashes; "That does not dissolve the problem" already concedes the point.

8. **"Honest / honesty" used as a label about 9×** ("honesty is part of the case", "honesty means naming it", "honest caveat", "honest believer"…). Failure: type 8. LOW. Trim the instances in the research tier.

### Accuracy items

- **Dawkins' "blind, pitiless indifference"** (L1753, quoted again at L1754) is in neither essay (0 hits in `evil.html` and `evil-evidence.html`). The quotation is real (*River Out of Eden*, 1995), but it is unported; route to `apologia-citations`.
- **McCloskey** (L1752, Line 3) is in neither essay.
- **Wielenberg's position** is in `evil-evidence.html:172–180` but not as "agree wholeheartedly". That phrasing is the card's own; the substance matches.
- **Ported and fine:** Rowe's concession ("widely regarded — even by atheist philosophers", `evil.html:154`), Mackie in *The Miracle of Theism*, Almeida and Oppy, Hick, Adams and Moltmann.
- **Labelling note.** Michael Almeida is himself a theist philosopher. "Critics" is accurate here because he criticises sceptical theism, not theism, but no reader should take him for an atheist.

### Bench

- **My count.** Defence: Plantinga, Lewis, Augustine, Hick (as a reply), Adams, Moltmann. Dissent: Mackie, McCloskey, Rowe, Wielenberg, Almeida, Oppy, Dawkins. Rowe and Mackie also serve as hostile witnesses on the logical problem.
- **Where the counter is wrong.** Its 9/8/3 scores **Hick as dissent**, but on this card he is a theist offering the soul-making reply. It misses Rowe, Wielenberg, Almeida and McCloskey as dissent, and Adams and Moltmann as defence. With the Wykstra port, defence clearly leads.

### Should stay

- The opening "no argument removes the pain".
- The lament paragraph (Psalms, Job 42:7, John 11:35).
- The Plantinga-is-a-defense paragraph in "The Case, Plainly".
- The patripassianism orthonote.
- Rowe's fawn, stated at full strength.
- Adams on evils that must be "defeated, not balanced".
- Both verdict endings ("Job is never told why. He is met by God…"). They put the limit first and the verdict last, which is correct.

---

#### 3. `arg-desire` (L1868–2028)

**Rating: WITH A WORD OF GUIDANCE.**

### Fix queue (most serious first)

1. **"The Case, Plainly", "Holding it honestly", L1904.** Quote: *"Wanting something, all by itself, doesn't make it real, and a skeptic will press hard on exactly that. Honest people divide over the longing's weight;"*
   - Failure: type 3 (a hedge and a sceptic in "The Case, Plainly"). MEDIUM–HIGH.
   - **CUT** those words. What remains: "This is a suggestive pointer rather than a mathematical proof — and Lewis knew it. Our judgment is that it is real evidence…" (capitalise "Our").
   - What it qualified: the bounded "pointer, not proof" limit remains, so the claim still stands.

2. **Deep Dive, the circularity charge (Beversluis), L1914.** It ends: *"this much must be conceded plainly: the natural/artificial distinction is suggestive, not load-bearing."*
   - Failure: type 4 (a named dissenter with no named defender) and type 7. MEDIUM.
   - **PORT** `desire.html:174` verbatim after the Beversluis sentences: *"To Beversluis, defenders such as Robert Holyer have replied at length. In a 1988 essay in Faith and Philosophy, Holyer reformulates the argument and contends that it deserves more serious philosophical treatment than its dismissers grant. … We do not have to be taught to long; we have to be taught what to call it."*

3. **Research Line 2, L1939.** Quote: *"— and that major premise is the contested hinge: it cannot be proved."* This caveat sits inside a positive line, "Natural hungers fit real things". Failure: type 1. LOW–MEDIUM.
   - **CUT** the clause.
   - What it qualified: the claim is attributed ("The claim is… every natural one does") and still stands. The deep dive keeps "the contested major premise" at L1909.

4. **Free example box, L1878.** Quote: *"The naturalist can explain it as an evolutionary byproduct that happens to point at nothing;"*. An objection in the free tier, but it is answered in the same sentence and the box ends on our judgment. Failure: type 3(c). LOW. Optional **CUT** through "pointing home"; the box then goes from Augustine straight to the verdict line.

5. **"A clue the naturalist must explain away and the theist can take at face value" ×4** (L1878, L1904, L1916, L1975). This is a positive refrain, so LOW. Trim the Line 5 instance.

6. **Free FAQ 1, L1879: "The argument retreats to the narrower claim".** "Retreats" sounds like defeat (type 8, LOW). It is the essay's word (`desire.html:230`). If a fix is wanted it needs new words: mark AUTHORED, or leave it.

7. **Research verdict, L1983: "with disarming honesty"**. Self-congratulation (type 8, LOW). **CUT** the three words.

### Accuracy items

- **The whole Pascal section (L1911) is not in the essay** (grep "Pascal": 0 hits in `desire.html`), and Pascal also appears in research Line 3. The quotations ("All men seek happiness…", "cannot stay quietly in their own chamber", "infinite abyss… only by God Himself", the Memorial's "fire") look like standard Trotter-translation Pensées text, but the card claims far more than its essay. Route to `apologia-citations`, or port into the essay first.
- **The anthropology section (L1912) is not in the essay** (0 hits for "anthropolog"). It makes an unsourced universal claim: "Religious longing appears in virtually every human culture we know of… every continent, every historical period". Route to `apologia-citations`.
- **In the essay:** Kreeft, Holyer, Lauinger, Aquinas, Sehnsucht, the "unknown X", "located by elimination" and "surprised by Joy".

### Bench

- **My count.** Defence: Lewis, Augustine, Pascal, Kreeft, Holyer, Lauinger, Aquinas. Dissent: Beversluis.
- **Where the counter is wrong.** Its 3/0 counts only Lewis. It **misses Beversluis**, the card's headline critic, and every defender except Lewis. The balance is fine; the problem is only that Beversluis has no defender beside him.

### Should stay

- "The Case, Plainly" Moves 1–4, which are excellent.
- Lewis's "most probable", not "therefore".
- The Beversluis objection stated at full strength, and the phenomenology reply ("grows sharper, not fainter").
- The scope fence and the resurrection link in the verdict.

---

#### 4. `arg-properly-basic` (L2029–2173)

**Rating: NOT YET (cuts only).** The free FAQ names three dissenters, and one answer ends on the caveat.

### Fix queue (most serious first)

1. **Free FAQ 4, on evil, L2041.**
   - Rowe is named in the free tier (rule 3c), and the answer ends: *"This is a contested reply, not a knock-down one."* Failure: type 3 and type 7. HIGH.
   - **CUT** the Rowe sentence ("William Rowe gave the objection… no such God exists."), the "And the crucial premise in Rowe's argument… many philosophers dispute." sentence, and the final sentence.
   - The answer would then end: "A belief with a high degree of warrant can withstand an argument whose premises are less certain than the belief itself."
   - What survives: the concession of suffering ("no one should pretend to a tidy explanation"). Plantinga's claim is attributed and still stands. The deep dive keeps Rowe in full at L2072.

2. **Free FAQ 1, Great Pumpkin, L2038.** Quote: *"The stronger 'Son of Great Pumpkin' version, pressed by Michael Martin and Keith DeRose, shows a real limit: the defense cannot by itself tell an outsider which worldview is true."*
   - Failure: type 3. HIGH.
   - **CUT.** The answer then ends "It is a shield against the charge of irrationality, not a proof."
   - What it qualified: the earlier claim already carries "on theism", so it still stands. The deep dive keeps Martin/DeRose with the reply "a shield, not a sword".

3. **Free FAQ 3, diversity, L2040.** Quote: *"(pluralists reply that their view is a second-order hypothesis, not a rival creed; the exchange continues)"*. A dissent left standing in the free tier (type 2 and type 3). MEDIUM.
   - **CUT** the parenthetical here. It also appears at L2072, where it can stay once.
   - Optionally also cut "and we add an honest concession". The point about public evidence then still reads "diversity does reduce…".

4. **"The Case, Plainly", L2052: the Conee and Feldman paragraph.** The same text appears again at L2066 and in Line 1 at L2088, so it is said 3×.
   - Failure: type 3 (rule 3c) and type 1. MEDIUM.
   - **MOVE** its last three sentences ("That is an important point. But it is worth noticing what has happened. … that demand has, in effect, been withdrawn.") onto the end of the deep-dive paragraph at L2066. That paragraph currently ends on the dissent ("a quarrel about what counts as evidence"), so the move also fixes a type 7 there.
   - Then **CUT** the paragraph from "The Case, Plainly". The claim above it is scoped to "classical foundationalism" and still stands.
   - **CUT** the Conee/Feldman row in Line 1; its "Why it matters" line already carries the narrowing.

5. **Deep Dive, warrant paragraph, L2070.** It ends: *"Internalist epistemologists reject the externalist account of warrant on which it depends."*
   - Failure: type 2 and type 7. The sentence is lifted from the essay's "state of the question" section (`properly-basic.html:262`) and placed so it closes the "main payoff" paragraph. MEDIUM.
   - **CUT.** "The honest state of the question" at L2075 already says "as is whether warrant should be understood externally or internally."
   - What it qualified: the payoff sentence already has "on that account", so it still stands.

6. **Refrains in the research tier (Line 4, L2119–2125):**
   - "Notice, though, that the second reply depends on the truth of theism." (also at L2072)
   - "a contested reply, not a knock-down one" (3× in the card)
   - "The misuse, however, is real, and the believer should own it." (also at L2072)
   - Failure: type 1. LOW–MEDIUM. **CUT** all three from Line 4; each stays once in the deep dive.

7. **Free plain-English summary, L2033.** Quote: *"(an Episcopalian, a close ally rather than a Calvinist)"*. Opaque in the free tier (type 8, LOW). **MOVE** it to the deep dive (the essay has it). It keeps people from equating "Reformed" with "Calvinist", so do not delete it outright.

8. **"Honesty requires a qualification here" ×2 and "honest concession" ×2.** Type 8, LOW; most of these go with the cuts above.

### Accuracy items

- **Verified in the essay** (each a grep hit): Episcopalian/close ally, "DeRose of Yale", the 1876 Metaphysical Society paper, "from below rather than above", "second-order hypothesis", "shared object", "not be surprising that some of his reasons", "operates out of the believer's sight", and "debate has not been won".
- **The internalist sentence (L2070) is a moved and compressed version of the essay** (`properly-basic.html:262`), not a verbatim port. See fix 5.
- **"Internalist objection noted below" (L2072)** is ported verbatim, but in the card the "below" points only at a half-clause in the honest-state paragraph. It works, but weakly.
- **No pocket-card button** on this card, unlike the other three (L2138). Not my lens; noted in passing.

### Bench

- **My count.** Defence: Plantinga, Wolterstorff, Alston, Reid, William James (against Clifford), Aquinas, Calvin. Dissent: Clifford, Flew, Martin, DeRose, Conee, Feldman, Hick, Rowe. Barth is an intra-Christian critic of natural theology.
- **Where the counter is wrong.** Its 46/1 counts only Hick as dissent. It misses at least seven named dissenters, and the 46 is mostly Plantinga repeated. Defence still clearly leads; the real problem is placement, with three dissenters named in the free FAQ.

### Should stay

- The Clifford shipowner set against the woman kneeling by her bed.
- "Basic, but not groundless".
- The sheep-and-dog defeater illustration.
- The *sensus divinitatis* orthonote ("not a verdict on your neighbor").
- "A shield, not a sword", with the critic given the last objection plainly in the deep dive.
- The verdict: limit first, then the scope fence "not yet the triune God", then the resurrection link.
- The paragraph on the intra-Christian debate over natural theology.

---

#### What I did NOT check

- **Essays:** none read cover to cover; targeted greps only. Each "not in the essay" above rests on a grep with zero hits.
- **The counter:** I did not run it. I used the brief's numbers and inspected the registry in `tools/scholar-balance.json`.
- **Sources:** no primary source verified (Pascal's Pensées, Dawkins, Scruton's late beliefs, Hume, Lewis page references).
- **Other pages:** not checked: the `ev-m-*` mastery pages, pocket cards, Debate Arena, and the MK/ES mirrors of `ev-s1.html`.
- **Let pass on judgment:** the "no tidy theodicy" repetition on the evil card (3×) — it is the brief's "concede the mystery first" fence. Also the Plantinga-is-a-defense fence and every "not yet the triune God" scope sentence.
- **Line numbers** are from today's file and approximate; grep the quoted phrase before editing.

## What was fixed 2026-12-23 (GPEW-1, the card layer)

| Card | Pastor lens after | Main change |
|---|---|---|
| `arg-kalam` | HAND IT OVER | Guth's dissent and "We should be honest" out of The Case, Plainly; the Albert quote and date replaced by the certified `bigbang.html` sentence; the "live and genuinely contested" tail cut from the verdict; limit row before the verdict |
| `arg-finetuning` | HAND IT OVER | Stenger out of The Case, Plainly and answered in the research row; "invitation, not a hammer" refrain said once; Dyson, "10^60" and the Collins "not god of the gaps" paragraph cut (no certified source); Collins's comparison kept to the single-universe hypothesis |
| `arg-leibniz` | HAND IT OVER | Oppy repeat cut; "reasonable, not desperate" ported; O'Connor and the Aquinas *a se* paragraph cut (no certified source); limit row before the verdict |
| `arg-moral` | WITH A WORD OF GUIDANCE | scope paragraph said in each tier once, not three times; second limit box cut; Evans named beside Wielenberg; "honest" labels cut |
| `arg-consciousness` | HAND IT OVER | "not a proof / knockdown / hammer" drumbeat cut from The Case, Plainly and titles; Adams ported as a defender; Brentano and Searle cut; limit row before the verdict |
| `arg-thomistic` | HAND IT OVER | verdict's unanswered Oppy row cut (Oppy answered in the Deep Dive); Feser named beside Kenny; Plantinga-doubts-simplicity and Feser-vs-New-Atheists cut; limit row before the verdict |
| `arg-reason` | HAND IT OVER | Churchland and Nagel cut (no certified source); free FAQ answered with the essay's friendly-tiger reply; Haldane's retraction said once, answered; Fitelson/Sober said once |
| `arg-ontological` | HAND IT OVER | "feels like a trick", "genuinely debated", "felt too quick" out of the free tier and The Case, Plainly; coached limit out of the explain script; Gödel section cut (no certified source) |
| `arg-religious` | WITH A WORD OF GUIDANCE | "not a public proof" out of the free box; "The honest state of the question" subsection cut; Aquinas "straw" story and mystics list cut; limit before the verdict in both boxes |
| `arg-beauty` | WITH A WORD OF GUIDANCE | free answer no longer ends "the jury is genuinely out"; the subjectivist paragraph ends on the essay's "We argue about beauty as if we could be wrong"; verdict repeats cut |
| `arg-evil` | WITH A WORD OF GUIDANCE | the "internal critique" deferral and Wielenberg's name out of the free tier; Wykstra (CORNEA) named as defender; the essay's "independent grounds … borne, not a decisive disproof" ported |
| `arg-desire` | WITH A WORD OF GUIDANCE | "Honest people divide…" out of The Case, Plainly; Holyer ported beside Beversluis |
| `arg-properly-basic` | WITH A WORD OF GUIDANCE (was NOT YET) | Martin, DeRose and Rowe out of the free FAQ, which no longer ends on "a contested reply"; Conee/Feldman moved out of The Case, Plainly into the Deep Dive, where it ends on our reply |

Two rounds, five read-only lenses (citations on Sonnet 5.5; argument, orthodoxy, neutrality and pastor on Opus 5.5 — the owner excluded
Fable, so orthodoxy and neutrality ran on the same model: no cross-model consensus is claimed). Round 1: 0 HERESY; four blocking items fixed
in a ten-string pass (F1–F10). Round 2 on those strings: all five lenses pass. MK and ES mirrors carry all 167 edits and the ten fixes in the
same commit (AI-translated, pending native review). Counter: hedges 53 → 29, plain-tier dissent 1 → 0, 0 units flagged after the registry
correction. Leftovers: `docs/content-backlog.md` GPEW-1.

⚠ **Lesson: renumbered planner items collide.** Two planner items were both numbered "7b" (one on consciousness, one on thomistic); declining
the first silently dropped the second, and two lenses caught the missing cut. Key skip lists by card + item, not item number alone.
⚠ **Lesson: cutting a critic's NAME can put his CONCLUSION in our voice.** Removing "William Rowe gave the objection its most influential
modern form:" from a free FAQ left "therefore reasonable to believe that no such God exists" unattributed. Two lenses blocked it. In a free
tier, cut the objection's argument with the name, or keep the attribution — never the argument alone.


## What was fixed 2026-12-23 (GPEW-2 batch 1: ontological, beauty, desire — essays + study pages)

| File | Edits | Pastor r1 → r2 | Note |
|---|---|---|---|
| library/ontological.html | 20 + F7 | guidance → HAND IT OVER | S5 caveat moved before the "genius" sentence; scholarship paragraph ends on the defenders; FAQ 1 ports the card's two sentences around Plantinga's own limit; conclusion opens on the bounded limit |
| ev-m-ontological.html | 45 + F1–F6 | guidance → HAND IT OVER | Gödel cut from the page (round-1 BREAK); concession-only objection block cut; Mackie/Oppy restored beside Plantinga in The Room; S5 caveat ported once into the precision check |
| library/beauty.html | 16 + F8–F10 | guidance → guidance | subjectivist reply re-framed ("But notice how strange…"), "concedes a standard"; FAQ 3 single concession |
| ev-m-beauty.html | 43 pairs + 1 box removal + F11–F12 | guidance → guidance | "Honestly stated" box cut (fence survives elsewhere); pronoun fix; "concedes a standard" ×3 |
| library/desire.html | 17 + F13 | HAND IT OVER → HAND IT OVER | ends on Lewis's verdict; FAQ 1 ports the card's "shape of the longing" sentence |
| ev-m-desire.html | 43 | HAND IT OVER → HAND IT OVER | "Honest limit" ×2 and "real fork" boxes cut; summary para 3 ported from the card |

MK essay mirrors (library/mk/ontological, beauty, desire): every edit mirrored in the same commit, Opus mirror check MATCHES. Lesson repeated: a cut of a caveat must be checked against every sentence that leaned on it in the same tier — the Gödel clause in the scholarship card outlived the two boxes that qualified it, and two lenses caught it. Leftovers: `docs/content-backlog.md` GPEW-2.

## What was fixed 2026-12-23 (GPEW-2 batch 2: evil, evil-evidence, properly-basic — essays + study pages)

Same method as batch 1: one read-only Sonnet planner per pair (CUT > MOVE > PORT, each edit with the claim it qualified and where that claim still stands), the session's own "what did this qualify?" read (two declined: the ev-m-properly-basic derive-card "where does it stop" row and the OBJ[3] opener), assert-guarded scripts, then two gate rounds of five read-only lenses (citations Sonnet 5.5; argument, orthodoxy, neutrality, pastor Opus 5.5 — owner excluded Fable). Round 1: 0 BLOCKING, 0 HERESY/0 DRIFT, neutrality STAMPABLE; two argument MEDIUMs, both made by cuts. Round 2 clean on all five.

| File | Edits | Pastor before → after | What changed |
|---|---|---|---|
| library/evil.html | 17 | (not rated) → HAND IT OVER | eight self-praise "honest/dishonest" frames cut; FAQ 1 opens "No argument removes the pain"; FAQ 2 limit before Rowe; FAQ 3 ends on the evil.html:182 port |
| library/evil-evidence.html | 11 + F5 | guidance → guidance | "honest people land on both sides" ×2 cut; Wielenberg out of the FAQ first sentence; the evidential objection now carries the :182 answer (E11) |
| ev-m-evil.html | 27 + F1, F3, F4 | NOT YET → guidance | free summary's limit pile cut to one bounded limit (F1 restored it after a cut broke the antecedent); Rowe/Wielenberg out of the flashcards; Drill 3 "I can't prove that to you" cut; Gold model opens on the answer |
| library/properly-basic.html | 10 | guidance → HAND IT OVER | limit before verdict in the opening and the evil section; Martin/DeRose out of FAQ 2 (card sentence ported); fideism paragraph ends "Defeasibility is real, not nominal." |
| ev-m-properly-basic.html | 28 + F6–F8 | (not rated) → guidance | "depends on theism" kept once (accordion) and cut from drill, cards, placeholder; Hick and the pluralist parenthetical out of flashcard 11; grader rubric attributes the natural tendency ("can hold with Calvin", F8) |

Mirrors: library/mk/evil.html (no FAQ block, body + meta only), library/es/evil.html (body, meta, FAQ + JSON-LD), library/mk/properly-basic.html — every edit mirrored in the same commit; Opus mirror check MATCHES. Lesson: **a cut can break an antecedent in a free tier as easily as a caveat** — "It does not solve suffering" silently re-attached to "the outrage" once its subject sentence went; and **cutting a qualifier from a memorised string (a grader rubric) can turn an attributed claim into the grader's own assertion**. Leftovers: `docs/content-backlog.md` GPEW-2 items (10)–(17).

## What was fixed 2026-12-24 (GPEW-2 batch 3: kalam, finetuning, moral — essays + study pages)

Same method: one read-only Sonnet planner per pair (CUT > MOVE > PORT), the session's own "what did this qualify?" read, assert-guarded scripts, then two gate rounds of five read-only lenses (citations Sonnet 5.5; argument, orthodoxy, neutrality, pastor Opus 5.5 — owner excluded Fable). Round 1: 0 BLOCKING, 0 HERESY/0 DRIFT; one neutrality WEAK + three argument MEDIUMs, all made by cuts or a misplaced port, fixed in one 7-string pass. Round 2 clean on all five.

| File | Edits | Pastor before → after | What changed |
|---|---|---|---|
| library/kalam.html | 13 | (not rated) → guidance | eight "honest/careful defender" frames cut; "remains open" and Morriston tag-ons cut where the reply stands; the Aquinas/Maimonides paragraph now ends on the defenders' answer |
| ev-m-kalam.html | 33 + F1–F4, F7 | (not rated) → guidance | Morriston/succession repeats cut to one copy each (fences kept at :445, :451, :589); flashcard 8 "must" → "plausibly"; the one-sided Premise-2 "The room" box cut (F2); flashcard 3 regains the essay's "serious reasons, not knock-down" sentence (F1) |
| library/finetuning.html | 8 (one reversed by F5) | (not rated) → guidance | puddle "contested rather than refuted", "contested terrain" and "dissent should be named" frames cut; FAQ 2/3 tails cut (visible + JSON-LD); Three Doors kept in the HEAD order |
| ev-m-finetuning.html | 17 | (not rated) → guidance | Martin Rees and Stenger out of the free summary; four "not a proof" tails cut; ports "Luke Barnes's review was written largely to answer him", "lack of any agreed decisive test", Drill 3 "Not on its own." Bench 8/10 → 8/8 |
| library/moral.html | 9 | (not rated) → HAND IT OVER | "honest/candor" frames cut; "an intuition the debunker has at least dented" replaced by the ev-s1.html:572 Street sentence; FAQ 2 "and that exchange remains live" cut (×2) |
| ev-m-moral.html | 20 + F6 | (not rated) → HAND IT OVER | Euthyphro/Morriston repeats cut to one copy (:470, with the H₂O answer); the "Honest narrowing" box cut (fence stands at :444); the Street port moved to follow the design reply (F6) |

Mirrors: library/mk + library/es copies of all three essays, every applicable edit in the same commit (mk/moral has no FAQ block; es/kalam never carried two of the target sentences); Opus mirror check MATCHES. Lessons: **a "who holds it" box stripped of its dissenters becomes a consensus claim** — cut the box, do not leave half of it; **a ported sentence's pointer ("thereby") must point at the same argument in its new home**; and **a sentence of scope is not a limit-ending** — moving the Three Doors modesty sentence ahead of the verdict orphaned "the conclusion", and the argument lens had it put back. Leftovers: `docs/content-backlog.md` GPEW-2 items (18)–(26).

## What was fixed 2026-12-25 (GPEW-2 batch 4: leibniz, consciousness, thomistic — essays + study pages)

Same method: one read-only Sonnet planner per pair (CUT > MOVE > PORT), the session's own "what did this qualify?" read, assert-guarded scripts, then gate rounds of five read-only lenses (citations Sonnet 5.5; argument, orthodoxy, neutrality, pastor Opus 5.5 — owner excluded Fable). Round 1: orthodoxy CLEAN on all six; two BLOCKING findings (neutrality + pastor), both made by cuts, fixed in one 3-string pass. Round 2 clean on all five. A failed mastery-contract test (11 flashcards) brought one card back whole; round 3 on that page clean.

| File | Edits | Pastor before → after | What changed |
|---|---|---|---|
| library/leibniz.html | 3 | (not rated) → HAND IT OVER | "This is contested", "a disservice to claim more" and "promising but not decisive" cut; the van Inwagen reply now ends "reasonable, not desperate" |
| ev-m-leibniz.html | 16 + F2 | (not rated) → HAND IT OVER | four "confidence rather than certainty" repeats cut to one; second "The room" box cut whole; van Inwagen, Russell and Oppy out of the flashcards; flashcard 4's "(this leads to modal collapse)" cut (F2) |
| library/consciousness.html | 9 | (not rated) → HAND IT OVER | four honesty frames and "a clue, not a proof" tails cut (FAQ visible + JSON-LD); Adams now "pressed", in the card's order (Adams 1987 after Swinburne 1979) |
| ev-m-consciousness.html | 26 + F3 + restore | (not rated) → HAND IT OVER | "not fully settled" repeats and two "The room" boxes cut; the Searle reply replaced by the ev-s1.html:737 card reply, with its bridge sentence (F3); Dennett out of flashcard 6; "Who holds what?" restored whole |
| library/thomistic.html | 6 | (not rated) → HAND IT OVER | "honesty requires" / "Candor demands it" cut; the Third Way repeat and the inertia refrain cut; FAQ 3 tail cut (visible + JSON-LD) |
| ev-m-thomistic.html | 18 + F1 | (not rated) → guidance | both "The room" boxes and two Honest boxes cut whole; bounded verdict limit-first; Oppy de-named in the plain layers; Feser named on the inertia reply (F1, port of essay :183) |

Mirrors: library/mk copies of all three essays (no ES), 18 edits in the same commit; Opus mirror check MATCHES. Lessons: **de-naming a critic in a memorised card can turn his objection into our claim** — "(van Inwagen: this leads to modal collapse)" without the name contradicted the page's own reply; **a "who holds it" box can be the only place a defender is named beside a dissenter** — check what a box carried before cutting it whole; and **the mastery contract counts flashcards** — run `node --test` before the gate, not after. Leftovers: `docs/content-backlog.md` GPEW-2 items (27)–(32).


## What was fixed 2026-12-25 (GPEW-2 batch 5 — the last: reason, religious). GPEW-2 is complete.

Two gate rounds, five read-only lenses (citations on Sonnet 5.5; argument, orthodoxy, neutrality and pastor on Opus 5.5 — the owner excluded Fable, so the dual consensus is same-model), then one Opus read of a three-word heading trim. Round 1: 0 blocking, orthodoxy CLEAN and neutrality STAMPABLE on all four English files. One fix pass of 12 strings; round 2 clean on all five lenses.

| File | Edits | Pastor before → after | What changed |
|---|---|---|---|
| library/reason.html | 7 | with a word of guidance → HAND IT OVER | self-praise frames cut ("No discussion can be honest…", the 1 Peter 3:15 "failure of gentleness" frame, "Honesty about scope is essential"); the Lewis–Anscombe legend "contested — indeed, largely debunked" → "largely debunked" (body + FAQ visible + JSON-LD); "but neither is it a proof" cut (the limit stands once, before the verdict) |
| ev-m-reason.html | 21 + 2 | NOT YET → guidance | Anscombe out of the descriptions; Fitelson/Sober out of the seo-summary and three replies (stated once, answered, in the P2 block); seo verdict after the scope fence; "Honest narrowing" and "Honestly stated" boxes cut; the scholarship card's unanswered dissent paragraph cut |
| library/religious.html | 11 + 2 | with a word of guidance → HAND IT OVER | "honest version / honesty requires" frames cut; Objection 2 ends on our answer; the bare "contested points" paragraph cut; "debate continues … genuinely unsettled" cut (one "neither has won the field" kept); FAQ 3 "the projection thesis"; a dangling "But" cut |
| ev-m-religious.html | 35 + 7 | NOT YET → guidance | "Genuinely unsettled" pill → "A rigorous form" (port, ev-s1.html:1407); three "Honest narrowing" boxes, the "Honestly stated" box, "The real fork" and the duplicate P2 "Honest limit" cut; replies end on "does not show … nothing transcendent"; glossary fence "A shared report, not a shared object." kept; Freud out of the plain tiers |

Mirrors: library/mk copies of both essays (no ES), 20 edits in the same commit; Opus mirror check MATCHES. Lessons: **a cut can leave a connective contrasting with nothing** — "But astrology…" had answered "the debate continues"; with that clause gone it contradicted the defenders' own point (three lenses). **A fence can sit inside a hedge** — the glossary's "A shared report, not a shared object" was cut with "it does not establish which God" and had to come back. **Cutting a duplicate limit box can orphan its heading** — "What this warrant is — and is not". Leftovers: `docs/content-backlog.md` GPEW-2 items (33)–(38).
