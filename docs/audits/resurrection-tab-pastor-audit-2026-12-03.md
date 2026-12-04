# Resurrection tab — pastor's-eye audit, 2026-12-03

**What this is.** The owner asked for the Resurrection tab (`ev-s2.html`, 8 cards) to get the same read the Jesus tab got on
2026-11-24 (`docs/audits/jesus-tab-pastor-audit-2026-11-24.md`): a pastor deciding whether to hand each card to his congregation.
This file is the record of that read and the work queue behind the `RPEW-*` rows in `docs/content-backlog.md`. The rule applied is
`CLAUDE.md` → **READER-IN-THE-PEW RULE**.

**How it was done.** All 8 cards were read cover to cover, every tier, by four independent read-only reviewers running the
`apologia-pastor` lens on Fable (two cards each). Each returned exact sentences with line numbers; the session did not re-verify every
quotation before writing this file — the edit planners and the apply scripts match each sentence against the file byte for byte, so a
misquoted sentence cannot be edited. **Not checked in this audit:** the eight paired essays (read only in the passages needed to find
sentences to port), the eight `ev-m-*` study pages, the Macedonian and Spanish mirrors, the pocket cards, and any primary source.

**Headline.** No doctrinal error on any card. As on the Jesus tab, the problem is weight and placement — caveats repeated and in the
wrong tiers, a few dissenters named in free tiers, sections that end on a limit — plus a handful of accuracy items that run the other
way (the card claiming more than its own essay does).

## Measured on the day (before any fix)

| Measure | Figure | How measured |
|---|---|---|
| Cards rated HAND IT OVER / WITH A WORD OF GUIDANCE / NOT YET | 0 / 4 / 4 | reviewers' ratings |
| Named defence v named dissent (+ hostile-witness uses) | 62 v 34 (+16) | `node tools/check-scholar-balance.mjs ev-s2.html` |
| Cards naming more dissent than defence | 2 (`appearances` 1 v 10, `burial` 5 v 9) | same; both already baselined as debt |
| Dissenters named in a plain tier (counter) | 4 | same — 3 are false alarms (see below) |
| "contested" / "debated" / "disputed" | 4 / 21 / 14 | grep over the stripped card text |
| "honest", "honesty", "honestly" | 45 | grep |
| Words on the tab | about 40,800 | same |

**Where the counter was wrong** (the reviewers checked it by hand): on `arg-minimal` all three "plain-tier dissent" hits are hostile
witnesses conceding a fact (Lüdemann on the appearances, Crossan on the crucifixion) and Dale Allison, the card's real objector, is not
counted; on `arg-appearances` Allison (8 mentions, one in the free Q&A) is uncounted, so the true bench is worse than 1 v 10; on
`arg-postresurrection` Gager and Festinger are not in the registry, so "dissent 0" should be 3 with one in the free tier; on `arg-paul`
Dunn's "within months" is a hostile-witness use counted as dissent; McCane (`arg-burial`) and Fuller (`arg-sceptics`) are unregistered.
The counter also finds only word-for-word repeats, so it misses the reworded refrains listed below.

## The four NOT-YET cards

**`arg-emptytomb` — The Empty Tomb.** Three wrong-tier items, each a cut because the caveat already stands in the deep tier.
- Free key point 1: "better supported than its denials, but the genuinely debated point" — a debate announced with no reason.
- "How to explain this simply" ends on "though it is securely traceable only from Matthew's period onward".
- "In conversation" has the believer supply the sceptic's rejoinder ("A body weeks dead would have been hard to identify…").
- Deep tier: "Whatever one makes of the guard narrative itself (which is unique to Matthew and which critics question)" distances our
  own voice from Matthew 28 (**needs essay work** — the essay has the same sentence and no defence of the guard account); the
  Crossan/Ehrman objection is told in full twice with no defender named beside it; a section ends by undercutting our own witness
  ("Grant's 'necessitate' claims more than we do here"); "not by itself a resurrection" ×5 and "more probable than not" ×7.
- For citations: Raymond Brown is labelled "cautious about miracles" (not in the essay or the ledger); "a clear majority of
  specialists" is unsourced on this card.

**`arg-appearances` — The Resurrection Appearances.**
- The free "Could they all have hallucinated?" answer announces "a serious debate, not a slam-dunk", names Dale Allison arguing against
  the card's own premise, and the same block then appears twice more (five Allison mentions in all).
- The explain script coaches a caveat: "though no Gospel narrates them".
- The bench: every reply to Lüdemann, Goulder and Ehrman is in our own unnamed voice; the one named defender (Wright) is hedged in the
  next breath. The essay names Lüdemann and Sanders as hostile witnesses and Habermas, Bergeron and Wright as defenders — none ported.
- Deep tier: the Allison reply ends on his open verdict; Meier's fence ends a section and a Research line; "Mark, the earliest Gospel
  (c. 65-70 AD)" as the working frame; "the sources diverge" twice in our own voice with no word that the accounts are compatible
  (**needs essay work**).
- For citations: The Case, Plainly and Research Line 1 put the five hundred (and Paul) inside the summary Paul "received" — the retired
  claim `five-hundred-in-received-creed`, in wording the checker's pattern does not catch.

**`arg-burial` — The Argument from the Burial.**
- The known-tomb caveat sits in the first sentence of the free summary, closes the free argument list, and recurs in about nine places.
- Crossan is named in the free Q&A with his credentials and his most vivid picture (a near-duplicate of the Deep Dive paragraph).
- The bench is upside down (Crossan ×8, Ehrman, McCane ×3 against Brown ×5), and both defenders are introduced as "no apologist"
  (×4). The essay names Craig Evans, Jodi Magness and William Lane Craig; none is on the card.
- Deep tier: "Matthew and John make Joseph a disciple … the later Gospels work to relieve the embarrassment" concedes Gospel shaping in
  our own voice (**needs essay work** — the essay has the same shape); McCane's "softened a disgrace into a kindness" is never answered
  on the manner of burial; "itself debated" bare, twice; the Research verdict box ends on "The honest limit".

**`arg-postresurrection` — Post-Resurrection Behaviour** (NOT YET on the wrong-tier trigger only; by weight the stronger card).
- The free Q&A names Festinger and Gager with book titles (duplicated from the Deep Dive) and concedes "the model has to be taken
  seriously".
- The free Sunday Q&A carries an unanswered manuscript aside ("the sole Greek manuscript reads 'the Lord's life'") and ends on a caveat.
- "Sincerity is not proof" is said five times, once in the explain script and once as a section ending; the Research verdict box puts
  the verdict first and the limit last.
- "The point is debated" twice, bare, about the lead defender (Hurtado carries 7 of 9 named defences; Bauckham is in the essay, not on
  the card).
- For orthodoxy: "worship the deceased as God in defiance of the Shema", "crossed the one line their monotheism had always drawn" —
  the wording a Muslim or Jehovah's Witness reader would use against us; the essay has the sturdier "included him … within the unique
  identity of Israel's one God" and "while still reciting the Shema".

## The four "with a word of guidance" cards (most serious items)

| Card | Most serious items |
|---|---|
| `arg-minimal` | The Case, Plainly says the method "sets aside … that the Bible is inspired, or even generally reliable" and the card's answer ("a corroboration, not a new foundation") is three tiers away. The empty-tomb caveat appears about 13 times and "they grant the start, not the finish" 6 times; "The honest limit" is a second limit section. **Accuracy (citations):** two Deep Dive sentences count the empty tomb among "five minimal facts" — Habermas: "I have never counted the empty tomb as a Minimal Fact" (quoted in the paired essay). The Allison objection gets four superlatives and no named defender; the card quotes "Probability is in the eye of the beholder" directly where the essay demoted it to paraphrase as unverifiable. |
| `arg-paul` | "This does not, by itself, prove it" ×4, two as section endings, one in a verdict subtitle. "Every other resurrection witness … reaches us second-hand, through the Gospels and Acts" makes the critical view of Gospel authorship the working frame, twice (**needs essay work**). "Even that is Luke's narration, not Paul's" discounts Acts 26:14 in our own voice (**needs essay work**; a cut of the clause is available). The Case, Plainly lists the five hundred and Paul inside "the creed". |
| `arg-disciplesbelief` | The Jerusalem section ends on "the figures in Acts (2:41; 4:4) are debated" — a doubt the argument does not need — and calls its own premise "the genuinely debated point" with no answer. The explain script spends half its length on what cannot be proved. The free Q&A puts "more than five hundred" inside the pre-Pauline creed (the essay has the correct sentence). The Sabbath-to-Sunday caveat ×3. Oppy is named with no defender beside him (**needs essay work**). |
| `arg-sceptics` | "The one possible trace is the 'goads' of Acts 26:14, and even that is Luke's narration, not Paul's" (same sentence as on `arg-paul`). "By strong inference" ×4, twice in the free tier, while the card states the fact flat elsewhere. The limit is said twice and the verdict is filed inside "The honest limit" row. Lüdemann's "Christ complex" is answered before the reader is told what it is. |

## Needs essay work (no certified sentence exists to port)

1. Matthew's guard account: a sentence that defends it, or the "even granting the critic who doubts the guard, the polemic stands" shape
   (`emptytomb.html` L156; card `arg-emptytomb`).
2. The four evangelists' descriptions of Joseph of Arimathea as complementary, not a developing legend (`burial.html` L166).
3. "Every other witness reaches us second-hand" — the "even granting the critics' view of authorship" frame with the traditional view
   beside it; `docs/known-traps.md` forbids asserting John's authorship as settled, so this is framing, not a counter-assertion
   (`paulconv.html` L181).
4. Acts 26:14 ("the goads") — an answer that honours the text (`paulconv.html` L213/L215).
5. A sentence that the appearance accounts are compatible where they differ (`appearances.html` L144).
6. A named defender beside Oppy (`disciplesbelief.html` L191–193); a reply to McCane on the manner of burial beyond Evans and Magness;
   the Josephus treason clause (`burial.html` L184).
7. "In defiance of the Shema" / "crossed the one line" (`postres.html` L189, L193).
8. Matthew is absent from the appearance source lists (`appearances.html` L142).

## What should stay (every reviewer listed these; do not "fix" them)

- The empty-tomb tier fence — "in all probability", "more probable than not", "a solid majority", never bundled into the consensus core
  — said once per card in the deep tier plus its positive form in subtitles and summaries.
- "Sincerely believed", "best explanation", never "proven"; one bounded limit per card in the verdict box, before the verdict.
- Martyrdom precision: "by strong early tradition", "several", the four named martyrs, never "all twelve".
- The creed led with and its dating fence; "received core (vv. 3–5)" where it is already right.
- The bounded collective-hallucination wording ("no established clinical basis"; "without documented precedent, and bearing a heavy
  burden the theory has not discharged") — cut the repeats, never harden the wording.
- Hostile witnesses correctly labelled (Lüdemann "non-believing", Crossan, Sanders, Ehrman on sincere belief and the early creed,
  Dunn's "within months").
- Every "The Case, Plainly" tier except the single sentences listed above — they are the best writing on the tab.

## What was fixed

*(Sections are added below as each batch is gated and published.)*

### What was fixed 2026-12-04 — the card layer (all 8 cards of `ev-s2.html`)

**Ratings after:** 1 hand it over (`arg-disciplesbelief`), 7 with a word of guidance, 0 not yet (before: 0 / 4 / 4).

| Measure | Before | After | How measured |
|---|---|---|---|
| Named defence v named dissent (+ hostile-witness uses) | 62 v 34 (+16) | 72 v 29 (+17) | `node tools/check-scholar-balance.mjs ev-s2.html` |
| Cards naming more dissent than defence | 2 | 1 (`appearances`, 4 v 8; `burial` is now 7 v 6) | same |
| "contested" / "debate(d)" / "dispute(d)" | 4 / 37 / 16 | 2 / 23 / 13 | grep over tag-stripped text (a wider pattern than the table above used, so compare within this row only) |
| "honest", "honesty", "honestly" | 45 | 28 | same |
| Words on the tab | about 40,300 | about 38,900 | same |

**How.** Two Opus planners wrote 136 edits (cuts, moves, and verbatim ports from the paired essays or sibling cards), applied by a
script that required each old string exactly once. Round 1: nine read-only reviewers (argument, neutrality, citations on Opus;
orthodoxy, pastor on Fable). One merged fix pass of 40. Round 2: five reviewers on the fixed text. One further 8-word cut, re-read by
orthodoxy and argument. Then the Macedonian and Spanish copies were synced by Sonnet workers and each read against the English by a
read-only fidelity reviewer (7 misses found and fixed across the two).

**What changed in kind.**
- Caveats said several times now stand once, in the deep tier, with their answer. The known-tomb caveat on `arg-burial` went from
  about nine places to one; "sincerity is not proof" on `arg-postresurrection` from five to one bounded limit before the verdict.
- Dissenters named in free tiers were moved down or cut; the objection itself stays (Crossan on `arg-burial`, Festinger and Gager on
  `arg-postresurrection`, Allison on `arg-appearances`).
- Verdict boxes end on the verdict, with one bounded limit before it.
- Defenders ported beside the dissent: Magness, Evans and Brown on the burial; Bauckham beside Hurtado; Wright and Licona.
- The four accuracy items that ran the other way are fixed: the five hundred and James are what Paul adds to the received core
  (three cards); Magness's description; Tacitus's independence; Mark 3:21 and James.
- On `arg-postresurrection` the free and plain tiers no longer say the disciples worshipped Jesus "in defiance of the Shema" or
  crossed "the one line their whole faith forbade"; the plain tier now says they "held, in one breath, that God is one and that the
  crucified Jesus was to be worshipped".

**What was not done.** The owner's calls (RPEW-2), the items that need essay work first — including the two the orthodoxy lens
flagged at DRIFT level on `arg-paul` and `arg-burial` (RPEW-3) — the smaller leftovers (RPEW-1), and the eight essays and eight
study pages (RPEW-4). Pastoral sign-off is still pending.


### What was fixed 2026-12-04 — RPEW-4 batch 1 (`burial`, `postres`, `disciplesbelief`: essay + study page each)

- **Before → after (pastor lens):** burial essay NOT YET → WITH GUIDANCE; burial study page NOT YET → WITH GUIDANCE; postres essay WITH GUIDANCE → WITH GUIDANCE; postres study page NOT YET → WITH GUIDANCE; disciplesbelief essay WITH GUIDANCE → WITH GUIDANCE; disciplesbelief study page NOT YET → WITH GUIDANCE (close to HAND IT OVER).
- **What changed:** 140 planned edits, almost all cuts of repeated caveats and self-commentary, plus verbatim ports from the certified cards and essays; then one merged fix pass of 9. The known-tomb caveat now stands once per topic, before the verdict; the deity-tier wording "in defiance of the *Shema*" / "the one line their whole religion forbade" / "abandon the Sabbath" is gone from postres; the burial scorer neither requires nor rewards the known-tomb claim.
- **Gate:** two rounds, all reviewers on Opus, read-only, files hash-verified: round 1 (argument, orthodoxy, neutrality, pastor, citations) 0 HERESY / 0 BREAK; round 2 (four lenses) confirmed all 9 fixes. Full record in each file's stamp.
- **Left:** backlog RPEW-5 (23 optional or pre-existing items), RPEW-3 essay work, RPEW-2 owner rulings. Pastoral sign-off still pending.

### What was fixed 2026-12-04 — RPEW-4 batch 2 (`appearances`, `emptytomb`, `paulconv`: essay + study page each, plus the MK/ES essay mirrors)

- **Pastor lens after round 2:** appearances essay HAND IT OVER; appearances study page WITH GUIDANCE; empty-tomb essay WITH GUIDANCE; empty-tomb study page HAND IT OVER; Paul essay WITH GUIDANCE; Paul study page WITH GUIDANCE. No NOT YET.
- **What changed:** 115 planned edits (cuts of repeated caveats and self-commentary, ports from the certified cards and essays, one move), then one merged fix pass of 9. The known-tomb caveat stands once per topic, before the answers; sincerity-not-proof stands once, before the verdict; dissenters are no longer named in the free FAQs; the bodily resurrection is confessed at each verdict.
- **The one blocking catch:** a model answer ported from the burial study page told readers Crossan "skips the Judean evidence" — true of the sceptic it answered there, false of Crossan, who engages it. Cut. Lesson: a certified sentence is certified for its own context; re-check who it now answers.
- **Gate:** two rounds, all reviewers on Opus, read-only, files hash-verified. Round 2 read only around each fix (cheaper) and confirmed all 9. Full record in each file's stamp.
- **Left:** backlog RPEW-6 (17 optional, pre-existing or essay-work items), RPEW-2 owner rulings. Pastoral sign-off still pending.

### What was fixed 2026-12-04 — RPEW-4 batch 3 (`sceptics`, `minimalfacts`: essay + study page each, plus the MK/ES minimal-facts essay mirrors)

- **James:** the owner said "do batch 3" without choosing, so the cautious reading was applied in these four files — the received creed core is 1 Cor 15:3–5; whether v. 7 belonged to it is debated (stated once per file); either way it is early tradition, and Paul knew James personally (Gal 1:19). The card layer is not yet changed (RPEW-2 (5)).
- **Pastor lens after round 2:** sceptics essay HAND IT OVER; sceptics study page WITH GUIDANCE (before: NOT YET); minimal-facts essay HAND IT OVER; minimal-facts study page HAND IT OVER (before: NOT YET).
- **What changed:** 69 planned edits, then one merged fix pass. The empty tomb is still never a minimal fact; the FAQ now gives Habermas's own claim (roughly three-quarters of the scholars surveyed favour arguments for it) instead of "accepted by a majority of historians"; Allison's demoted line is no longer quoted as his words; the study pages no longer coach the believer to concede.
- **The one blocking catch:** the sceptics study page answered "the appearance to James was added later" by asserting v. 7 was in the creed — the very point in dispute. Now answered on either reading.
- **Gate:** two rounds, all reviewers on Opus, read-only, files hash-verified; round 2 read only around each fix. Full record in each file's stamp.
- **Left:** backlog RPEW-7 (11 items, incl. porting the narrower empty-tomb wording to the cards), the RPEW-2 owner rulings. Pastoral sign-off still pending.
- **Status:** all 8 cards, 8 essays and 8 study pages of the Resurrection tab have now had the reader-in-the-pew pass.
