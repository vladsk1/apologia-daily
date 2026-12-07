# Biblical Reliability tab — pastor's-eye audit, 2026-12-06

**What this is.** The owner asked for the Biblical Reliability tab (`ev-s4.html`, 12 cards) to get the same read the Resurrection
tab got on 2026-12-03 (`docs/audits/resurrection-tab-pastor-audit-2026-12-03.md`): a pastor deciding whether to hand each card to
his congregation. Rule applied: `CLAUDE.md` → **READER-IN-THE-PEW RULE**. This file is the work queue for the `RBPEW-*` rows.

**How it was done.** Four independent read-only reviewers (Explore agents, `apologia-pastor` lens, Fable), three cards each, read
every tier of every card. `ev-s4.html` md5 verified unchanged after all four. Line numbers are the reviewers' and approximate —
Grep the phrase before editing. Every proposed fix is a CUT, MOVE or verbatim PORT unless marked AUTHORED.
**Not checked:** the paired essays cover to cover (targeted greps only, so "not in the essay" must be confirmed by citations before
acting on it), any primary source, the `ev-m-*` study pages, pocket cards, and the MK/ES mirrors.

**Headline.** No doctrinal error on any card. Same shape as the Resurrection tab: caveats repeated and placed in free tiers,
sections and verdicts that end on a limit, critical-majority framing with no named defender beside it — plus a set of accuracy
items where the card claims more than its own essay. **One structural gap:** `arg-prophecy`'s Tyre / Cyrus / Jeremiah material has
no essay behind it at all (`library/prophecy.html` is about Jesus fulfilling prophecy; no essay mentions Tyre in this sense).

## Measured on the day (before any fix)

| Measure | Figure | How measured |
|---|---|---|
| Cards rated HAND IT OVER / WITH A WORD OF GUIDANCE / NOT YET | 0 / 3 / 9 | reviewers' ratings |
| Named defence v named dissent (+ hostile witness) | 63 v 8 (+8) | `node tools/check-scholar-balance.mjs ev-s4.html` |
| Units flagged by the counter | 4 (canon BENCH+HEDGE, eyewitnesses REFRAIN, jewishness PLAIN-TIER+BENCH, authorship REFRAIN) | same |

**Where the counter was wrong.** `names` (Gregor, Blais, Tuckett) and `authorship` (Wolter, Tyson; Bauckham used as a disputer of
John) have uncounted dissent — authorship's true bench is about 1 v 3. `jewishness`'s "6 v 5" is mostly a false alarm (Vermes,
Sanders, Casey, Levine used as hostile witnesses). Authorship's refrains are far more than the 2 counted (below).

## Ratings

| Card | Rating | Main reason |
|---|---|---|
| `arg-manuscript` | WITH GUIDANCE | scope caveat ×4, first step of The Case, Plainly; verdict ends on the limit |
| `arg-archaeology` | NOT YET | free summary ends on Albright's doubted conquest model; believers corrected in plain tier ("never say archaeology proves"); Kitchen labelled "contested" |
| `arg-canon` | NOT YET | bare "contested" in free Q&A (Thomas); zero named defenders |
| `arg-prophecy` | NOT YET | no essay behind Tyre/Cyrus/Jeremiah; "hard edge… honest readers should say so" ×5 in free tiers, never answered |
| `arg-consistency` | NOT YET | Case, Plainly ends on a whole limit section; script coaches a concession; no scholar named |
| `arg-eyewitnesses` | NOT YET | "Beloved Disciple remains debated" in free Q&A + both verdict boxes; three tiers end on a limit |
| `arg-deadseascrolls` | NOT YET (one cut from guidance) | Orsini/Clarysse dating dissent volunteered in free Q&A |
| `arg-earlydate` | NOT YET | free tier opens in the critical frame ("mainstream 70–100"); "early does not mean true" ×8 |
| `arg-jewishness` | NOT YET (one cut from guidance) | Vermes's "divinity came later" parenthesis in The Case, Plainly |
| `arg-coincidences` | WITH GUIDANCE | "written independently" claims more than the essay; free Q&A carries deep caveats |
| `arg-names` | WITH GUIDANCE | plain-tier caveat repeated; Research Line 5 ends on dissent; cold "Bauckham is cited here as…" ending |
| `arg-authorship` | NOT YET | subtitle leads with "originally anonymous"; five refrains said 5–10× each; thin bench |

## Fix queue by card (CUT / MOVE / PORT)

### `arg-manuscript`
1. CUT the scope section (~L53–57) from The Case, Plainly; keep the limit once, in the deep verdict (also at 96, 103, 160).
2. Verdict + box: limit first, end on the earned conclusion (essay ~L210 "…even the discipline's most prominent skeptic agrees").
3. CUT free-tier hedges "(as early as ~125 AD on some datings)", "(scholars' estimates differ)" (L45–46; again 91).
4. L116 "But the raw count is not, by itself, the argument" — duplicate of L87; lead with the positive.
5. L152 CUT the trailing "even as some books circulated in more than one edition".
6. **Citations:** classical-works table (Caesar, Plato, Thucydides, Tacitus, Homer 1,800+), the F.F. Bruce quotation, "Metzger concluded no major doctrine is affected", "essentially zero", Masoretes "counting every letter" — not found in the essay.
7. **Neutrality:** L77 calls Mark's longer ending + the woman caught in adultery "the questionable spots" in a plain tier (Catholic/Orthodox/KJV readers receive both as Scripture).

### `arg-archaeology`
1. CUT L213 Albright "too sweeping… conquest model widely doubted" from the free summary (kept in the deep tier at 267; essay 143).
2. CUT plain-tier "(a few remain cautious, and it is fair to say so)" at L236; keep 263; retitle 301.
3. CUT "So we should never say 'archaeology proves the Bible'…" at L252 (and 321); keep L254, the positive form.
4. Kitchen "real argument, but it should be labeled contested" (L261) — CUT or move mid-paragraph so the section ends on "A people once doubted turned out to have ruled an empire."
5. PORT Hoffmeier (essay ~198) into Research Line 5; PORT Sherwin-White on Acts (essay ~151) into "The broader pattern".
6. **Citations:** "dozens of specific details" (L259), "later sources… got wrong" (263), Caiaphas ossuary "six individuals… about sixty" (263), "within roughly a century of David" (~130 years).
7. Relabel the "The honest limit" box at 333 (sits over a positive sentence).

### `arg-canon`
1. CUT "whether it preserves an early independent core is contested" (L390); at 436 PORT essay 186 ("even on the more cautious readings, Thomas as we have it is a second-century Greek composition that stands downstream…").
2. Bench: PORT Verheyden (essay 211) beside Sundberg/Hahneman at 432; PORT Keener (essay 186) into the Gnostic section.
3. CUT plain-tier caveats at L398 (word "canon" fourth-century) and L422 (OT-canon parenthesis, said 3×).
4. MOVE L432's opening debate after the Muratorian/Irenaeus evidence; CUT repeated Muratorian hedge at 459.
5. Verdict: limit first; PORT essay 217 ("A discriminating, principled, centuries-long reception is exactly what we would expect…").

### `arg-prophecy` — needs essay work first
1. **Structural:** no essay covers Tyre / Cyrus / Jeremiah's seventy years, nor gives a believing reading of Ezekiel 26:14 or names a single-Isaiah defender. Nothing to port. Options for the owner: (a) commission an essay; (b) trim the card back to what `library/prophecy.html` and sibling essays carry; (c) leave as is with only the cuts below.
2. Safe CUTs meanwhile: wrong-tier caveats at L552, 558 (end), 560 (end), 563, 573, 581, 585.
3. **Orthodoxy:** in our own voice the card effectively grants an unfulfilled prophecy ("hard edge… honest readers should say so" ×5, never answered).
4. **Citations:** Edict of Cyrus 539 v 538 BC inconsistency (607 v 609/656); "605 BC, before the great deportations" then "first deportation came in 605"; "well over a century" (c. 700 → c. 600–575).

### `arg-consistency`
1. CUT L775 down to its last sentence; CUT "and is honest that a coherent story could still be a human achievement" (789).
2. CUT the script's opening clause at L778; CUT "One honest qualification… not of forty sealed-off strangers" at 734 (keep the qualification at 827).
3. Verdicts 786 / 849: limit first, then "A library written by many… is a real pointer".
4. **Claims more than essay:** "most never knew each other" (730), "seamless narrative", "40 completely different answers" (734), "forty strangers" (749, 798, contradicting 734/827). PORT `library/unity.html` ~141 over step 2.
5. Bench: PORT unity.html ~217 (Beale, Gladd) — read the full sentence first.
6. **Neutrality:** L782 "Adamic covenant (implicit in Genesis 1–3)" is a covenant-theology framing.

### `arg-eyewitnesses`
1. CUT "the Beloved Disciple, remains debated" from free Q&A (L908) and both verdict-box parentheses (961, 1024); if kept once deep, PORT essay 166.
2. CUT the boundary paragraph L944 (Case, Plainly ends on 942 "serious historical evidence").
3. CUT the bare "65–95 AD" dates at L908 (the following "On any dating" sentence is essay 182 verbatim).
4. PORT defenders the card dropped: Van de Weghe & Wilson rejoinder (essay 176), Gathercole (essay 186), Bauckham/Bailey/Dunn (essay 182); end 950 on essay 154.
5. L909 angels discrepancy: PORT the consistency card's "A difference is not a contradiction…".
6. **Citations:** L950 Mary/Salome + male-name list, L924 "surprised even skeptical readers", L954 (Bethesda, Siloam, Lithostrotos, Hemer) and L956 (six jars, green grass) not in `library/eyewitnesses.html`.

### `arg-deadseascrolls`
1. CUT the Orsini/Clarysse clause (L1083) — NT dating dissent volunteered on an OT card; consider cutting the whole P52/P66/P75 Q (not in the essay).
2. Keep "preservation is not the same as truth" once (L1134 or 1197).
3. Pluriformity (1129 + Line 4) and "date, not identity" (1131, 1187) refrains.
4. Isaiah 53 Servant "contested question" (1131/1187) — no reason given for our reading; route a port from the Messianic Prophecy essay.
5. L1082 / L1178 endings: limit first, PORT essay ~166 ("within the proto-Masoretic stream… copying was strikingly faithful across a thousand years").
6. **Citations:** "all 66 chapters" (L1082, 1126, 1152) — chapter divisions are medieval; plain tier rightly says "fifty-four columns".

### `arg-earlydate`
1. Free summary (L1248, 1251) opens inside the critical frame — reframe as "on either dating" (direction AUTHORED; needs wording from a gate).
2. CUT "— though early does not, by itself, mean true" (L1253); keep the limit once, in the L1374 box. CUT L1293 paragraph, the tail of L1305, second half of L1256, L1310 paragraph.
3. CUT the Case, Plainly confession at L1287 ("I want to be honest with you here…"); CUT L1355 "the honest believer names the mainstream dating".
4. L1301 ends on "argument from silence" — PORT essay 171 (Seccombe's two further considerations).
5. Free Q&A L1255 name-and-discount of Robinson/Hemer — drop from free tier; PORT essay 209 defenders (Mittelstaedt, Armstrong, Seccombe, Keener) to deep tier.
6. MOVE the Arrian contrast (L1254) to the deep verdict. "Paul's undisputed letters" (L1248–49) → "Paul's main letters".
7. **Citations:** L1307 "Lord's Supper, baptism, Sunday worship… the original Christianity" not in essay; "50s AD — within twenty years" is arithmetically loose; "most dramatic event" (1301); creed dated flatly "within a few years" (L1250) where the essay says "many scholars trace it".

### `arg-jewishness`
1. CUT the Vermes parenthesis "(Vermes, like several of them, still held that belief in Jesus' divinity came later.)" from The Case, Plainly (L1460).
2. Endings: CUT L1519 back to "alike"; L1473 Vermes-criticism parenthesis; L1475 close — PORT essay 217 ("It is not a late legend accreted over centuries, nor a Hellenistic myth…").
3. Verdict subtitle "A true setting is not a proven event" (L1535) duplicates 1464/1538 — keep 1538.
4. L1473 "who did not regard the Gospels as inerrant" → essay 233 wording "a critical scholar, not a confessional apologist".
5. **Orthodoxy:** L1475 unjust-judge parable (Luke 18:1–8) presented as a story "about God" — it is a contrast with God. Paragraph not in the essay.
6. Overclaim: L1471 "confirmed by the most rigorous historical scholarship".

### `arg-coincidences`
1. CUT "written independently, with no interest in the first" (L1588) and "written independently" (1643) — essay 190 concedes Markan priority.
2. CUT free-Q&A deep caveats at L1591 and the L1592 closing parenthesis.
3. L1636 end: PORT essay 198 ("That is a gap in the defense's bookkeeping, not a defeater…").
4. Verdicts 1641 / 1705 end on "cannot by themselves close" — MOVE, or PORT essay 212 as the close.
5. LOW: "dependence is not ruled out" ×3, "one strand in a larger cable" ×3.

### `arg-names`
1. CUT the plain-tier female-sample caveat at L1786 (keep 1848).
2. Research Line 5 (L1870): PORT the card's own L1811 answer ("even granted in full, that model concedes that the names entered the tradition in Palestine").
3. CUT L1873 "Bauckham is cited here as a historian…"; PORT essay 199 ("That fingerprint is very hard to explain if the Gospels are late…").
4. CUT repeated limit at 1868 (keep 1816); LOW cut at 1871.
5. **Citations:** "Mary and Salome top the Gospel list too" (1786, 1845) — essay adds "The fit is looser here".

### `arg-authorship`
1. Subtitle (L1931): CUT the leading "Though most scholars still regard the Gospels as originally anonymous…(an argument from silence)", or PORT essay 241 ("The evidence does not fit the picture of the names as late, scattered guesses").
2. Refrains — keep each once in the deep tier: "originally anonymous" ×8, "argument from silence" ×10, "which John" ×8, "remains open" ×8, "An early attribution is not proof of authorship…" ×5, "does not turn the minority view into the majority one" ×2.
3. CUT step 5 of the free summary (it duplicates the summary's caveat block); trim L1934.
4. Free Q&A: CUT "But an early name 'John' does not settle which John" (L1938); reorder L1937 to end on "did not invent Mark's name but inherited it".
5. The Case, Plainly carries the deep tier's doubts (L1952, 1956, 1958, 1960, 1966, 1968, 1972) — cut/move per the reviewer list.
6. Bench: PORT essay 237 (Hengel, Bauckham, Gathercole) and essay 233 ("comparatively early and named testimony…").
7. L1987 Papias objection stated in our own voice — needs an attribution frame (AUTHORED, needs gate wording).
8. Section endings on a limit: 1985, 1986, 2049/2051, 2012, title 2020.

## Items routed to other lenses
- **Orthodoxy:** prophecy (granted unfulfilled prophecy, Tyre); jewishness (unjust-judge parable).
- **Neutrality:** manuscript L77 ("questionable spots" for the longer ending of Mark / the woman caught in adultery); consistency L782 ("Adamic covenant").
- **Citations:** every "not in the essay" item above.

## What was fixed 2026-12-06 (RBPEW-1, the whole fix queue in one batch)

All twelve cards in one pass (the planned three batches were merged, because the cut/move/port items and the bench ports touched
the same paragraphs). One read-only Opus planner per card group read card + paired essay in full and proposed exact-match
CUT > MOVE > PORT edits; a script asserted each OLD string once; then three gate rounds, every lens a read-only Opus Explore
agent, `ev-s4.html` md5 checked before and after each round (unchanged by every reviewer).

| Round | Edits | Lenses | Result |
|---|---|---|---|
| 1 | ~182 planner edits | citations, argument, orthodoxy, neutrality, pastor | 0 HERESY; neutrality 1 BREAK (a ported Servant reply on deadseascrolls without its concession); ~20 smaller requests |
| 2 | 20 merged fixes | same five | all five STAMPABLE; 0 BREAK; 8 small requests (incl. orthodoxy known-traps: my free-tier "on the standard view, were not copying each other" hardened John's independence) |
| 3 | 8 fixes | same five, narrow | all five STAMPABLE, 0 findings |

| Measure | Before | After | How measured |
|---|---|---|---|
| HAND IT OVER / WITH GUIDANCE / NOT YET | 0 / 3 / 9 | **12 / 0 / 0** | pastor lens, rounds 2–3 |
| Named defence v named dissent (+ hostile witness) | 63 v 8 (+8) | 75 v 7 (+8) | `node tools/check-scholar-balance.mjs ev-s4.html` |
| Hedges | — | 28 (0.8/1k words) | same |
| Units flagged by the counter | 4 | 2 (jewishness PLAIN-TIER: Vermes, used as a hostile witness, pastor-passed; authorship REFRAIN: the Cerinthus report, once in the deep tier and once in Research Line 5) | same |

What the pass did, by kind: wrong-tier caveats cut from free summaries, Q&A, The Case, Plainly and the explain scripts; every
verdict box but prophecy's reordered so the one bounded limit comes first and the earned verdict last (prophecy left to the
owner); named defenders ported from the essays (Hoffmeier on archaeology; Verheyden and Keener on canon; Mittelstaedt, Armstrong,
Seccombe, Robinson, Hemer and Keener on earlydate; Martin Hengel, Bauckham and Gathercole on authorship; Davidson/Beale/Gladd on
consistency); the "unjust judge = a story about God" parables run cut from jewishness (no essay behind it); manuscript's "the
questionable spots" for the longer ending of Mark / the woman caught in adultery made neutral; consistency's "Adamic covenant"
(a Reformed term) removed.

Declined on record (each lens agreed): porting a longer Tuckett limit into eyewitnesses Line 2 (round 3 instead replaced the
sentence with the essay's own, because the old wording credited Tuckett with the essay's summary); trimming the eyewitness
Gathercole port; a "won few followers" fence on Hengel (essay 237 omits it); the archaeology Hoffmeier limit port; consistency's
"across confessions".

**The lesson of this batch, and it is the same one again: every round-2 finding was in a string I authored.** The free-tier
"on the standard view, were not copying each other" (a known trap), "Even at its most modest" (left pointing at a cut paragraph),
"The simplest reading." (our voice claiming the minority's word). The ports survived.

**`arg-prophecy` is still the owner's.** The five "honest readers should say so" Tyre refrains are down to one statement in the
deep tier (orthodoxy's wording: "how those lines should be read is debated"), still with no believing answer, because no essay
covers Tyre, Cyrus or Jeremiah. Owner decision owed: commission an essay, trim the card to what the essays carry, or leave it.
Everything left: `docs/content-backlog.md` RBPEW-1.

## What was fixed 2026-12-06 (RBPEW-2, essays batch 1: manuscript, archaeology, canon)

Round 1: only ev-m-archaeology was rated NOT YET; the others did not block. Round-2 ratings below.

| File | Pastor (round 2) | Main change |
|---|---|---|
| library/manuscript.html | **HAND IT OVER** | limit-endings cut (premises, Ehrman "subtler claim", "Two honesties", Tacitus aside); limits paragraph de-hedged; Conclusion ends on "We can be confident we are reading what the apostolic generation wrote." Kenyon fence kept. |
| ev-m-manuscript.html | with a word | memorised layer aligned to the essay; P52 summary ported from ev-s4; Metzger port withdrawn; OBJ[1] restored to certified wording |
| library/archaeology.html | with a word | "that should be conceded plainly" cut (essay, FAQ 3 and its JSON-LD twin) |
| ev-m-archaeology.html | with a word (was NOT YET) | "conceded plainly" refrain gone; critics-against-Hoffmeier clause cut; Kitchen caveat said once with McConville named; flashcard 12 now lands the verdict (declared port of FAQ 3 + Conclusion) |
| library/canon.html | **HAND IT OVER** | Serapion summing-up moved after its footnote; conclusion kept on its verdict |
| ev-m-canon.html | with a word | OBJ[1] doubt-sentence cut; "This is genuinely contested." cut; badge "Early"; glossary scoped "(usually dated c. 170–200)" |

Leftovers: `docs/content-backlog.md` RBPEW-2.

## What was fixed 2026-12-06 (RBPEW-3, essays batch 2: prophecy, consistency, eyewitnesses)

Round 1: only library/prophecy.html was rated NOT YET (narrowly, on the over-claims in the new nations sections); the others did not block. Round-2 ratings below.

| File | Pastor (round 2) | Main change |
|---|---|---|
| library/prophecy.html | with a word (was NOT YET) | new sections on Tyre, Cyrus and Jeremiah's seventy years (owner-requested), each ending on its verdict; over-claims cut ("on any dating", "remarkable precision", "firmly placed in 605", Daniel 1:1 anchor); arithmetic made consistent ("within two or three years of seventy"); LXX shorter-edition point answered in one sentence |
| ev-m-prophecy.html | **HAND IT OVER** | broken tag repaired; bounded verdict trimmed |
| library/consistency.html | with a word | FAQ "Neither is certain, and the texts don't tell us which is right" (both copies) |
| ev-m-consistency.html | with a word | "Defenders concede"; "The honest scope:" label cut |
| library/eyewitnesses.html | with a word | FAQ now answers first: "No. The essay's reply isn't to deny that memory drifts…" (both copies) |
| ev-m-eyewitnesses.html | with a word | OBJ[0] model opens on the answer; four limit-ending sentences cut; glossary wording restored to the owner-approved form |

Leftovers: `docs/content-backlog.md` RBPEW-3.

## What was fixed 2026-12-07 (RBPEW-4, the prophecy card re-ported from the essay)

| File | Pastor (round 2) | Main change |
|---|---|---|
| ev-s4.html `arg-prophecy` | with a word | Tyre, Cyrus and Jeremiah wording brought into line with the certified essay; nothing the essay does not claim is now claimed; the Cyrus section ends on the essay's verdict |
| ev-s4.mk.html, ev-s4.es.html | not read by the pastor lens | same changes, AI-translated (pending native gate) |

Leftovers: `docs/content-backlog.md` RBPEW-4.


## What was fixed 2026-12-07 (RBPEW-5, essays batch 3: deadseascrolls, jewishness, coincidences)

Round 1: 0 HERESY / 0 BREAK; no file NOT YET. Round 2: all five lenses pass. Round 3 (argument + pastor) confirmed the last five port/cut fixes. Final ratings below.

| File | Pastor (final) | Main change |
|---|---|---|
| library/deadseascrolls.html | **HAND IT OVER** | meta/og/JSON-LD description ends on "remarkable stability, and pluriformity" |
| ev-m-deadseascrolls.html | **HAND IT OVER** | "all except Esther"; slogan sentence cut from the honest box; pluriformity flashcard ends on the faithful-preservation verdict; checks[2] "within that stretch" |
| library/jewishness.html | with a word | repeated caveats cut before round 1; no change after; bench gap baselined |
| ev-m-jewishness.html | **HAND IT OVER** | "even granting" frame and "a late hand explains a late fingerprint" answer on flashcard 9, OBJ[1], the drill and the honest box; repeated "not a proof" refrain cut twice |
| library/coincidences.html | **HAND IT OVER** | FAQ 2 "on the whole" (visible + JSON-LD; MK twin synced) |
| ev-m-coincidences.html | with a word | third Pervo/Tyson copy cut from the P2 room box |

Leftovers: `docs/content-backlog.md` RBPEW-5.


## What was fixed 2026-12-07 (RBPEW-6, essays batch 4 of 4: names, gospel-authorship)

Round 1: 0 HERESY / 0 DRIFT; one BREAK (a cut half-applied on ev-m-authorship, leaving a broken sentence), which made that page NOT YET. Round 2: all five lenses pass on all six files. With this batch, every Biblical Reliability essay and study page has been through the reader-in-the-pew pass.

| File | Pastor (final) | Main change |
|---|---|---|
| library/names.html | **HAND IT OVER** | repeated "still debated / contested / ongoing" copies cut (kept once at the reply); "that model concedes" (Gregor & Blais) ported from the card; "before the books were written far away" cut; verdict ends on the verdict; FAQ 2 no longer names Tuckett in its first sentence |
| ev-m-names.html | **HAND IT OVER** | flashcard prompts no longer ask for "the honest limit"; OBJ models open on the answer; "a fairness most defenders skip" cut; verdict box ends on the verdict; flashcard carries the resurrection fence |
| library/gospel-authorship.html | **HAND IT OVER** | authorship refrains kept once each, in the deep tier, with answers; "Matthew's use of Mark" cut from the conclusion; FAQ 1 ends on the card's "strong and live"; "what the minority has done" |
| ev-m-authorship.html | **HAND IT OVER** (was NOT YET in round 1 for the broken sentence) | the same refrains cut from the summary, syllogism, ARG_PREMISES, flashcards, ORDER, OBJ models; two duplicate objection blocks and two "The room" boxes removed |

Leftovers: `docs/content-backlog.md` RBPEW-6.

## What was fixed 2026-12-07 (RBPEW-7, the RBPEW-6 leftovers)

Owner chose groups A+B of the twelve RBPEW-6 leftovers. 26 edits over the six files (detail: `docs/content-backlog.md` RBPEW-7). One gate round on Opus, read-only, hashed before and after:

| Lens | Result |
|---|---|
| citations | 6/6 PASS, 0 ERROR (1 optional CHECK: badge dispute now stated only in words) |
| argument | 6/6 PASS (2 POLISH) |
| orthodoxy | CLEAN 6/6; 1 clarifier candidate ("not inerrancy or the resurrection"), left — the appositive fences it |
| neutrality | 0 BREAK / 0 WEAK (2 POLISH) |
| pastor | HAND IT OVER — names essay, ev-m-names, gospel-authorship essay, ev-m-authorship |

Every edit removed weight; none added a hedge, a named dissenter or an inspiration concession to a plain tier. The polish points are logged, not applied.
