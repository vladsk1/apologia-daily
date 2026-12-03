# Jesus tab — pastor's-eye audit, 2026-11-24

**What this is.** The owner asked for the Jesus tab (`ev-s3.html`, 26 cards) to be read as a pastor deciding
whether to hand it to his congregation: where would it trip up ordinary Christians, and where does it concede
too much to critical scholarship or to the case against Christianity? This file is the record of that read, so
the findings survive the session that produced them. It is the work queue behind `PEW-1 … PEW-8` in
`docs/content-backlog.md`. The rule it led to is `CLAUDE.md` → **READER-IN-THE-PEW RULE**.

**How it was done.** All 26 cards were read cover to cover, every tier: one by the session itself, 25 by five
independent read-only reviewers (Opus). About 45 of their quoted sentences were then checked to exist in the
text, and the full context of the 17 most serious was read. The ratings for those 25 cards are the reviewers';
the session checked the worst and agreed. Eight cards were re-read in full later the same day by the new
`apologia-pastor` lens (Fable) during the scholar-bench round. **Not checked:** the paired essays, the `ev-m-*`
mastery pages, the Macedonian and Spanish mirrors, and every other tab.

**Headline.** No doctrinal error on any card. The problem is weight and placement: too many caveats, in the
wrong tiers, with critical scholarship as the default frame and the wrong voices leading.

## Measured on the day (before any fix)

| Measure | Figure | How measured |
|---|---|---|
| Cards rated HAND IT OVER / WITH A WORD OF GUIDANCE / NOT YET | 4 / 16 / 6 | reviewers' ratings |
| "contested" / "debated" / "disputed" | 83 / 54 / 45 | grep over the stripped card text |
| "honest", "honesty", "honestly" | 157 | grep |
| Named defence v named dissent (+ hostile-witness uses) | 153 v 129 (+42) | `tools/check-scholar-balance.mjs`, first version |
| Share of named defence carried by Bauckham, Hurtado, Wright, Fee | 82% (38, 37, 29, 22) | same |
| Blomberg, Keener, Craig, Habermas, Licona, Köstenberger | 0 each (Bock, Carson, Wallace 2 each) | same |
| Cards naming more dissent than defence | 8 of 26 | same |
| Cards naming a dissenter in a plain tier | 7 (19 mentions) | same |

The counter matches surnames and is a coarse net; treat the figures as close, not exact.

## What was fixed the same day (the scholar-bench round)

Scope was frozen to one defect — named dissent outweighing named defence — on the eight cards
(`hist_jesus`, `john11`, `titles`, `virginbirth`, `typology`, `jesus-is-yahweh`, `christ-before-bethlehem`,
`jesus-messiah-claim`), plus the `hist_jesus` sentence "Concede the genuine debates at the edges", which the
owner raised by name. Four gate rounds; method and outcome are in the `ev-s3.html` review stamp. **Outcome,
counted honestly: seven of the eight now name at least as much defence as dissent. The eighth,
`arg-jesus-messiah-claim`, went from 1 named defence against 8 named dissent to 3 against 5** (Wright,
Dunn-against-Wrede, Bird; against them Wrede ×3, Fredriksen ×2 — the gap of 2 includes a heading that no
longer repeats her name) — improved, still short, and recorded as open debt in
`tools/scholar-balance-baseline.json` rather than passed. It could not be levelled without adding a name to
move the number: neither the card nor its essay yet carries another scholar who argues its thesis. That is
`PEW-1` + `PEW-3`. (An earlier draft of this round's count showed that card as level; the pastor lens caught
that the counter was leaving out its headline critic, Paula Fredriksen, and counting Ulrich Luz, who is cited
only for a distinction. Both were corrected.) Measured with the final registry, live site against the edited
file: named defence 171 → 174, named dissent 120 → 99, dissenters named in a plain tier 17 → 10, cards naming
more dissent than defence 6 → 1. (The first count of 8 such cards included two counting artefacts — `john11`,
where Ehrman agreeing with us was read as dissent, and `typology`, where Sandmel's caution is one the card
adopts.) **Everything below is still open.**

## The six NOT-YET cards (first in the queue)

**`arg-jesus_claims` — Did Jesus Claim to Be God?** The Case, Plainly is the best writing on the tab; the free tier is the problem.
- Free trilemma box: "the concession is real: if the divine self-understanding of Jesus is entirely a Johannine overlay, the trilemma does not survive as a proof." Jargon and an announced concession in the first words a reader meets. Answer at once from Mark (forgiving sins, the trial claim).
- Free Q&A "Wasn't Jesus wrong about the end of the world?": names Dale Allison and lists "the hardest texts" for the reader to look up. Lead with the answer; move the rest to the Deep Dive.
- Deep Dive, the tenants parable: "many read it as an allegory the church composed after the crucifixion, and some argue that the Gospel of Thomas's shorter version … is nearer the original". Nothing defends the parable. Defend it or cut it.
- Deep Dive and Research, the trial: "the historicity of Mark's night trial before the Sanhedrin is itself disputed". The Research tier ends on the doubt; the transmission-route answer exists in the Deep Dive and should travel with it.
- "The 'sincerely mistaken sage' is a live possibility".

**`arg-titles` — The Titles of Jesus.**
- Deep Dive: "If the scene is reported rather than composed" and "though critics argue the exchange itself is Mark's shaping" — our own voice leaves open that Mark composed the trial; the second is unanswered. (Inspiration-safe rule.)
- Deep Dive: "Ehrman and others dispute whether that hearing happened as Mark describes; the disciples had fled, and no follower is placed inside the chamber. The case does not stand or fall with it." No reason is given for trusting the scene; the essay has the same shape, so there is no certified sentence to port — route to `apologia-author` + citations.
- Free summary: "exactly why this counted as blasphemy is itself debated" (three times on the card); "however exactly they construed it".
- Explain scripts coach the limit: "Each title can be used in a weaker sense…"; "Any one of them a sceptic can soften, and a good one will". The same limit recurs about eight times.
- The Case, Plainly: "What it had become in Greek-speaking Judaism is more disputed than apologetic summaries usually admit." (three times); "Who the figure stands for in Daniel's own vision is genuinely debated…"; "as the weaker and more contested tie, 'I AM WHO I AM'".
- Research: McGrath's reading of 1 Corinthians 8:6 named twice with no reason given (the reason exists on `arg-jesus-is-yahweh`).
- The *pelach* parenthesis is opaque to a lay reader.

**`arg-daniel70` — Daniel's 70 Weeks.**
- Works from "Most critical scholars date Daniel to the 2nd century BC" in four places and never says who holds the traditional sixth-century date or why (Jesus calls him "Daniel the prophet", Matthew 24:15). "Even on the critics' date" is a good move; it needs the traditional view beside it.
- Says about ten times that the arithmetic is contested or not a proof; "invites the charge of rigging the dials, a charge that sometimes sticks"; closes "a suggestive strand, not a proof … to whisper — not shout — a name", undercutting its own strong claim that no other candidate answers the prophecy's whole shape.
- Unanswered asides: the weekday parenthesis about Anderson's count; "critics reply that the 'word to restore and rebuild Jerusalem' may be God's word through Jeremiah"; "Whether you read it through Onias III or through Jesus, the shape is the same".
- Free tier carries "Masoretic accent" jargon and implies the reader's NIV departs from the Hebrew; the answer ("The accent does not move the death") is three tiers away.

**`arg-virginbirth` — The Virgin Birth and Isaiah 7:14.** The most over-conceding card.
- "though in fairness that shared stream need not reach all the way back to the event itself" — three times, twice as a closing line, never answered.
- Research: "Matthew and Luke do not merely differ; in places they pull against each other … Proposed harmonizations exist … but they are reconstructions … and a fair reader should label them contested." A new objection conceded in our own voice. Send to `apologia-orthodoxy` too (Scripture).
- "Its absence from Paul and Mark is a real weight on the other side of the scale, and the honest reply does not make it vanish" — three times, an argument from silence the card itself answers.
- Fulfilment put as Matthew's impression: "Matthew hears Isaiah as scriptural resonance, not as the load-bearing proof"; "its full weight, Matthew came to believe, landed on a child named Immanuel". Matthew 1:22 says the Lord spoke it. For `apologia-orthodoxy`.
- The Case, Plainly: "It does not, by itself, mean 'virgin' the way a technical word would; Hebrew has a more specific term for that." The essay's footnote (Oswalt) has the fact that *'almah* is nowhere used of a married woman; it is not on the card.
- The "In conversation" script ends "they do not amount to proof."

**`arg-god-crucified` — God Crucified.** Doctrinally the most careful card and the most academic.
- The verdict, three times: "while philosophers still debate how fully the two-natures account succeeds, a formal contradiction has not been shown"; and "the charge of formal contradiction is contested, not obvious". Chalcedon defended only as "not disproved", when the card's own "a mystery is not a contradiction" is stronger.
- Research: "Bauckham's 'divine identity,' Hurtado's 'devotional pattern,' and McGrath's agency model are live, competing accounts of the same data" — the low-Christology model left standing as an equal. The same box says "three places" where the card has four witnesses.
- "Nothing here claims that the prophet Isaiah, writing centuries earlier, intended a cross" sits beside John 12:41, which the card cites.
- "One may judge Mark's framing to be theology rather than history"; "it should be presented as one strong reading, not a consensus" (reads like an editor's note).
- The sceptic's case (Hick's square circle, Auschwitz, Ivan Karamazov) is more vivid than the reply.

**`arg-jesus-messiah-claim` — Did Jesus Claim to Be the Messiah?** The gravest of the six.
- Free tier, three times on the card: "(The Nazareth reading of Isaiah 61 … is in this form Luke's alone, and taken by itself could be Luke's theology rather than Jesus' own words.)" An inspiration concession in the free tier.
- "How to explain this to someone": "though Matthew's version is more guarded and the historicity of the trial scene is disputed." The believer is coached to volunteer the doubt. Matthew's "You have said so" is an affirmative idiom.
- Our own voice: "Mark has certainly shaped the secrecy motif, and nothing here rests on any one command being historical"; "may owe something to the evangelist's telling"; "the language of 'My kingdom' and 'My table' is Luke's".
- Free: "The answer is yes, with a qualification that matters. … No one of these strands is decisive by itself, and each has been disputed."
- All four Research lines and the verdict close on "The honest limit"; the card's last sentence is a limit, not the verdict.
- "That is exactly why it is weak evidence of fulfilled prediction and strong evidence of a claim" (Matthew 21:4–5 calls it fulfilment). "On Mark's account" five times as a distancing frame.
- A serious Jewish objection (no ingathering, no temple, no peace) is answered in one clause with no Scripture.

## The sixteen "with a word of guidance" cards (most serious item each)

- `arg-hist_jesus` — Research: "The four Gospels were written between roughly AD 70 and 100", with Q as fact; the Josephus debate told four times; "thinner than some enthusiastic apologetics suggests".
- `arg-hands` — the reply to Ehrman is hedged five ways ("on the reading … influential, arguably dominant, and genuinely contested … on that reading, which we take to be the right one"); John 8:58 and 20:28 are never defended as history; the verdict box lists three critics.
- `arg-messianic_prophecy` — the "shaped narratives" objection is not actually answered for Bethlehem and ancestry; Psalm 22:16 "pierced" is given up in the free tier.
- `arg-isaiah53` — "the burial-fulfilment reading carries the heavier grammatical burden", about the card's own headline exhibit; the verdict box ends on caveats.
- `arg-john11` — "John's Gospel is the latest of the four, written perhaps sixty years after the crucifixion", uncontested; Proverbs 8, Arius's proof text, raised and waved away.
- `arg-phil2` — the headline claim is made conditional about six times on "if Paul is indeed quoting prior material"; the card never says that even as Paul's own words it predates every Gospel.
- `arg-multiatt` — never says the criteria set a floor of what sceptics must grant, not a ceiling on what the Gospels may be trusted for ("the rough shape of his life is recoverable"); Markan priority and Q as settled; the Tacitus and John hedges four times each; "The sinless Son of God undergoing a baptism of repentance is theologically embarrassing" with no pastoral answer.
- `arg-jesuschar` — the Legend reply ends "conditional on the sayings being substantially authentic" (twice); the family's verdict "stays on the critic's side of the scale"; Lewis's argument called a "moral nudge"; Luke 23:34 flagged "a textually disputed saying".
- `arg-respred` — the subtitle and verdict say Jesus foretold his vindication "in veiled terms" (Mark 8:32: "he said this plainly"); "the majority position in critical scholarship" twice; "one source carried forward, not three independent witnesses".
- `arg-humanity` — "The aged apostle John, or a writer close to him" in the free tier; "the letters to Timothy and Titus are the Pauline letters critical scholars most often question" after the free tier has used 1 Timothy 2:5 as Paul's.
- `arg-typology` — the apostles' own reading filed four times as a control that "carries weight chiefly for someone who already grants the apostles' authority"; "these patterns will understandably look like patterns you could draw anywhere" three times; "We are not claiming Moses secretly foresaw Calvary" (John 5:46).
- `arg-paul-divinity` — the capstone "Paul did" rests on a reading the card calls "genuinely contested" and never defends (the defence is on `arg-jesus-is-yahweh`); "Whatever happened on the Damascus road"; Colossians flagged as debated in The Case, Plainly; three scholars named there.
- `arg-worship-of-jesus` — McGrath's "sacrificial worship" rejoinder sits in The Case, Plainly, answered only by "in our judgment", although the card's own definition of the reserved worship lists sacrifice first; a section ends "The devotion is firm; the framing is disputed."
- `arg-jesus-is-yahweh` — the Shema caveat stands five times, including the free key-claims box ("arguably dominant (though contested)"); Move 1 opens by correcting fellow believers on *echad*; "not strictly independent sources" three times.
- `arg-christ-before-bethlehem` — Dunn and Ehrman named in The Case, Plainly; "grant that Colossians is disputed" three times; the Research verdict ends on *harpagmos*, a word explained nowhere on the card.
- `arg-nt-use-of-ot` — Research names Matthew's attribution of a Zechariah passage to Jeremiah as a "long-noted puzzle" and gives no answer; "some such cases remain genuinely contested, which honesty requires naming".

The four rated HAND IT OVER: `arg-jesus_as_god_nt`, `arg-earlycreed`, `arg-uniqueness`, `arg-crucified-messiah`
(small items only — e.g. the empty tomb called "the more disputed half of the case" four times on `uniqueness`;
"moral influence" listed among the orthodox accounts of the atonement on `crucified-messiah`).

## The critical-default frame (PEW-2)

| Critical default, used without "even granting…" and without the traditional view beside it | Cards |
|---|---|
| Gospels dated AD 70–100 | hist_jesus |
| Mark first, Matthew and Luke copying; "Q" | multiatt, hist_jesus, respred, jesuschar, jesus-messiah-claim |
| Daniel in the second century BC | daniel70 (four places) |
| Colossians doubtful | paul-divinity, christ-before-bethlehem |
| 1–2 Timothy and Titus doubtful | humanity |
| "John, or a writer close to him" | humanity (two places) |
| John late and not an eyewitness | john11 |

## What was fixed 2026-11-25 (PEW-2, the critical-default frame)

Scope frozen to the table above. 13 cards in `ev-s3.html`, mirrored to Macedonian and Spanish in the same change.

| Critical default | What the cards say now |
|---|---|
| Gospels dated AD 70–100 | "on the standard dating", with the pre-70 dating of Robinson and Hemer named beside it as "a respected minority position"; the point holds "on either dating" (`hist_jesus`, Research) |
| Mark first | "the earliest Gospel" cut where the date does no work (four places); elsewhere "the Gospel most scholars date earliest" (five places) |
| Matthew and Luke copying Mark | framed "on the dominant 'Two-Source' hypothesis" (`multiatt` ×2, `respred` ×2) |
| Daniel in the second century BC | free tier states the traditional sixth-century date first; Deep Dive says it "is still defended", gives the grounds, and adds how Jesus received the book (Matthew 24:15); "even a second-century-BC author" |
| Colossians doubtful | said once per card in the Deep Dive as "even granting", with Douglas J. Moo named as a defender; cut from two plain tiers and two Research boxes |
| Pastorals doubtful | "A word of candor" replaced by "even granting that doubt for the sake of argument", with the defence stated in the same sentence |
| "John, or a writer close to him" | cut from both plain tiers ("John's first letter draws…") |
| John late and not an eyewitness | NOT fixed — the added sentence broke its paragraph and was withdrawn (PEW-9 item 2) |

Gate: two rounds, five lenses each (citations, argument, orthodoxy, neutrality, pastor), read-only, file hashed before and after. Round 1 failed four of five lenses; every cut passed and nearly every finding was on a sentence that had been added. Round 2, which mostly withdrew those additions, passed all five. The pastor lens's answer to "did the change make this card worse?" was no on all 13. Counter after the round: defenders 177, dissent 99, hedges 171 (was 176 / 99 / 172). What the round left is `docs/content-backlog.md` PEW-9.

## What was fixed 2026-11-25 (PEW-1, the six NOT-YET cards)

Scope frozen to the findings above and same-kind defects on the same six cards. English first, mirrored to Macedonian and Spanish in the same change.

| Card | 24 Nov | Now | What changed |
|---|---|---|---|
| `arg-jesus_claims` | NOT YET | with a word of guidance | The announced concession and the "Johannine overlay" jargon are out of the free box, answered from Mark; Allison and his answer moved to the Deep Dive; the tenants parable now has a named defender (Snodgrass) and ends on its point; McGrath's reading is answered; the verdict box no longer says Paul "sets Jesus alongside the one God". |
| `arg-titles` | NOT YET | with a word of guidance | "If the scene is reported rather than composed" and "critics argue the exchange is Mark's shaping" are gone; Ehrman's doubt about the hearing has its answer; the blasphemy, *kyrios*, Daniel-figure and weaker-sense caveats are each said once, in the Deep Dive, with the answer; the *pelach* parenthesis is three plain sentences; the verdict box ends on the confession. |
| `arg-daniel70` | NOT YET | with a word of guidance | 25 repeats of "contested / not a proof" cut (hedge density 3.5 → 1.6 per 1,000 words); the Masoretic-accent jargon is out of the free tier; three tiers that ended on doubt now end on the claim. The day-count limit is still stated plainly (Deep Dive, verdict paragraph, verdict box). Four cuts were REVERSED by the gate, one of them because the famous equation is two days out. |
| `arg-virginbirth` | NOT YET | with a word of guidance | All three copies of "though in fairness that shared stream need not reach all the way back to the event itself" are gone; "pull against each other", "a fair reader should label them contested" and "each elaborated in its own way" are gone; "Matthew came to believe" and four "Matthew hears Isaiah as resonance" frames are gone; the *betulah* point is answered from the essay; the verdict box ends "the virgin birth is true". |
| `arg-god-crucified` | NOT YET | with a word of guidance | "While philosophers still debate…" is said once instead of five times and no longer is the verdict; "live, competing accounts", "One may judge Mark's framing to be theology rather than history" and the editor's-note sentences are gone; two defenders of the classical view (Gavrilyuk, Weinandy) stand beside Hick and Moltmann. No fence or person/nature sentence was touched. |
| `arg-jesus-messiah-claim` | NOT YET | with a word of guidance | "Could be Luke's theology rather than Jesus' own words" is gone from all three places; "Mark has certainly shaped the secrecy motif", "may owe something to the evangelist's telling" and "the language … is Luke's" are gone; the explain script no longer coaches a doubt; "yes, with a qualification that matters" is "yes"; every tier and the verdict box end on the confession. **Still in bench debt (3 named for, 5 against) — not fixed.** |

Gate: two rounds. Round 1 (nine read-only reviewers: argument, orthodoxy, neutrality and pastor each split across two groups of three cards, plus citations) found no heresy, no retired claim restored and no fence broken, and failed the change on one citation ERROR, one orthodoxy DRIFT (a pre-existing sentence a new port contradicted) and a list of WEAKs. Round 2 (one merged pass of 35 edits — restores, cuts, moves and verbatim ports) passed all five lenses: orthodoxy CERTIFIED CLEAN, citations STAMPABLE, argument STAMPABLE, neutrality STAMPABLE, pastor "no card is NOT YET". Three further cut/restore edits were applied afterwards on wording the lenses supplied. Measured: 117 edits in round 1, of which four were reversed in full and one in part in round 2; tab hedges 171 → 138; defenders 176, dissent 95.

What the trimming got wrong, so the next card does not repeat it: (1) **a cut can remove the only flag on a claim that is false** — the Daniel day-count sentence "From March 14, 445 BC to April 6, AD 32 = 173,880 days" lost its "disputed" clause, and the citations and neutrality lenses each computed the interval independently as 173,882 days (the clause is back, and now sits directly after the equation; before, it trailed the next sentence); (2) **a cut can strand the half it leaves** — an answer cut in one tier left its question standing in another (the Matthew "more oblique" parenthesis; the trial doubt without its reason); (3) **a port needs its premise** — the 1 Corinthians 8:6 answer leaned on "an anti-idolatry argument" that only its original card had stated; (4) the three sentences this session added itself were, again, the ones sent back.
What the round left: `docs/content-backlog.md` PEW-10.

## What was fixed 2026-11-26 (PEW-3 batch A: six of the "word of guidance" cards)

Third stage of the owner's order (critics' framing → the six weakest cards → the rest of the tab), first of three batches. Scope frozen to the eight defect kinds of the READER-IN-THE-PEW RULE. English first, mirrored to Macedonian and Spanish in the same change. All six were already rated "hand it over with a word of guidance" and still are; the pastor lens rates each one better than what was live.

| Card | Net edits | What changed |
|---|---|---|
| `arg-hands` | 5 | The reply to Ehrman no longer waves at "the reading … that is influential, arguably dominant, and genuinely contested": it carries the four-sentence 1 Corinthians 8:6 answer from `arg-john11`, with McGrath named once and answered. The critic list is out of the verdict box; a limit paragraph is out of The Case, Plainly; two bare "itself debated" flags are gone. |
| `arg-messianic_prophecy` | 13 | Psalm 22:16 ("they pierced") and its caveat are out of the free tier; the three plain-tier copies of "sung centuries before crucifixion was a Roman practice" are cut; the objection that the evangelists wrote the details in is answered from the essay (Tacitus, Josephus, Deuteronomy 21:23, 1 Corinthians 1:23); "or an author could stage" is gone from our own voice; The Case, Plainly no longer closes on a list of doubts; two limit paragraphs are out of the verdict box. Hedge density 2.6 → 2.1 per 1,000 words. |
| `arg-multiatt` | 13 | The Tacitus caveat is said once instead of four times, with the essay's "either way" answer; the explain scripts no longer open on "that is not independent attestation; it is copying"; the Meier caveat is said once; The Case, Plainly no longer ends by listing three doubts; "a baptism for sins" (which can read as if Christ had sins) is replaced by the essay's "Jesus' submission to John's baptism of repentance". The John "debated" flag went from four copies to two. |
| `arg-jesuschar` | 10 | Lewis's point is no longer called "a moral nudge, not a proof"; the reply to the Legend objection no longer ends on a "conditional" limit; the repeated Ehrman block is out of the Research verdict box (he is stated once, in the Deep Dive, and answered); "the Jerusalem church of the 30s" now reads as the essay does, "the earliest Aramaic-speaking churches"; "The debate is live, but it is not evenly balanced" is gone (a concession and an overclaim in one clause). |
| `arg-respred` | 9 | "In veiled terms" is out of the subtitle and verdict (Mark 8:32: "he said this plainly"); the after-the-fact objection is stated once instead of five times; the Two-Source note is said once, with the creed point beside it; the verdict box now ends on the verdict. |
| `arg-typology` | 26 | The control-(1) caveat is said once instead of four times, with the essay's answer; "We are not claiming Moses foresaw Calvary" is gone (it sat against John 5:46); the explain script now carries the Emmaus sentence (Luke 24:27) and no longer tells the believer what the argument does not prove; The Case, Plainly ends on John 1:29. The floor stays: typology is not a stand-alone probability proof (Deep Dive, verdict box). |

Gate: two rounds. Round 1 (67 edits; nine read-only reviewers — argument, orthodoxy, neutrality and pastor each split across two groups of three cards, plus citations): orthodoxy CERTIFIED CLEAN, argument and citations STAMPABLE, pastor "hand it over with a word of guidance" on all six, neutrality STAMPABLE on five cards and NOT STAMPABLE on `messianic_prophecy` until two free-tier cuts landed. Round 2 (one merged pass of 17 edits — four of them reversals of round-1 edits, the rest cuts and verbatim ports): all five lenses pass, 17 of 17 confirmed by orthodoxy, citations, argument and neutrality; the pastor lens confirmed 14 outright and passed the other three with non-blocking notes. No third pass was made; what the lenses listed is PEW-11. Measured: 76 net edits against the live text (hands 5, messianic_prophecy 13, multiatt 13, jesuschar 10, respred 9, typology 26); tab hedges 138 → 128; defenders 176 → 174; dissent 95 → 93.

What the trimming got wrong this time (four round-1 edits reversed): (1) **the same shape as the Daniel day-count, again** — cutting Psalm 22:16 and its caveat from the free tier left two sentences beside it still claiming the psalm describes a crucifixion, and cutting the same verse from the Research tier left that tier's "a crucifixion described" and "the secure details" with nothing behind them; (2) **a moved note took its "here" with it** — the Isaiah 53:9 parenthesis, moved into a paragraph about Psalm 22:16, read as a note on the wrong verse; (3) **a flag was kept where it bore no load and cut where it did** — John's independence was flagged on a list of five streams and unflagged on the one example that rests on Mark and John alone; (4) **a cut can leave a cold opener** — removing the first sentence of the multiatt explain script left it opening on a restriction ("The criterion only does work where…").

## What was fixed 2026-11-27 (PEW-3 batch B: six more "word of guidance" cards, and Psalm 22)

Second of three batches of the rest of the tab, plus the one P1 item batch A logged and did not fix. Scope frozen to the eight defect kinds of the READER-IN-THE-PEW RULE. English first, mirrored to Macedonian and Spanish in the same change (the `nt-use-of-ot` card does not exist in either mirror). All seven cards are rated "hand it over with a word of guidance" by the pastor lens, each better than what was live.

| Card | Places changed | What changed |
|---|---|---|
| `arg-messianic_prophecy` | 11 | **The card no longer says Psalm 22 describes a crucifixion, in any tier** (the psalm's one crucifixion-specific verse, 22:16, is textually contested, and the essay's own gate retired the claim on 2026-10-09). It says what the essay says: the cry on Jesus' lips, the mockery, the thirst, the garments and lots, written centuries before, with the manner of death resting on Isaiah 53:9. The 22:16 caveat stands once, in the Deep Dive. The Isaiah 53:9 "contrast or parallel" note left The Case, Plainly for Research. "No broken bones" now has its verse. |
| `arg-hist_jesus` | 5 | "Thinner than some enthusiastic apologetics suggests" is gone from both places; The Case, Plainly no longer ends on three doubts, one of which the card never answered; "Q" is "the hypothetical sayings source"; the Deep Dive answer on Josephus rests on the James notice. The Testimonium caveat stays three times (the free tier itself asks "couldn't these be forgeries?"). |
| `arg-john11` | 4 | "Perhaps sixty years after the crucifixion" is gone (twice); Proverbs 8, "the text Arius built on", now has its answer ("The New Testament nowhere cites Proverbs 8:22 to teach that the Son was created…"); the conversation script lost a conditional; a second "genuinely contested" in one paragraph is gone. |
| `arg-phil2` | 8 | "If Paul is indeed quoting prior material" and its variants went from about twelve copies to three (free tier, Deep Dive, Research); the Deep Dive copy is now answered from the essay (Fee: Paul everywhere assumes pre-existence; 2 Corinthians 8:9; "even if the hymn were set aside entirely…"); The Case, Plainly no longer ends by volunteering three doubts; a bare, repeated dissent is out of Research. |
| `arg-isaiah53` | 5 | The Isaiah 53:9 "contrast or synonym" caveat stands twice instead of four times; the verdict box no longer ends on a paragraph of caveats; "No single line is a mathematical proof" is out of The Case, Plainly; the conversation script no longer coaches a caveat. |
| `arg-humanity` | 4 | The Case, Plainly no longer ends by raising the "promoted to divinity" objection and sending the reader away with it (it is stated in full and answered in the Deep Dive); the Romans 8:3 grammar note is out of the plain tier; "the Jerusalem church of the 30s" reads "the earliest Aramaic-speaking churches". |
| `arg-nt-use-of-ot` | 4 | Matthew 27:9 is no longer a bare "puzzle" (it is "usually explained by scroll-naming convention or a composite citation"); the Septuagint limit now comes before its answer; the conversation script no longer says "Then be honest: … it doesn't by itself prove Jesus". |

Gate: two rounds. Round 1 (48 edits; nine read-only reviewers): orthodoxy CERTIFIED CLEAN on all seven cards; citations STAMPABLE; argument STAMPABLE on six and NOT STAMPABLE on `phil2` until one port; neutrality STAMPABLE on five with one WEAK each on `hist_jesus` and `phil2`, and NOT STAMPABLE on `isaiah53` for one WEAK; pastor "hand it over with a word of guidance" on all seven. Round 2 (one merged pass of 7 edits — cuts, one restore, verbatim ports): all five lenses pass, 7 of 7 confirmed by each. No third pass; what the lenses listed is PEW-12. Measured: 41 places changed against the previous text; tab hedges 128 → 120; defenders 174 → 172; dissent 93 → 92.

What was different this time. (1) **The session declined six planner edits before any reviewer saw them**, each for the reason the gate had reversed cuts in the two earlier batches — a flag would have gone while its claim stayed, or an answer while its question stayed. Every lens that addressed them agreed, and the neutrality lens said of one that it "would have been a BREAK" had it gone through. No round-1 cut was reversed. (2) **The round-1 findings were about what was added or left exposed, not about what was cut:** a ported passage carried without its lead-in and its example (`phil2`); a scholar ported in as a witness under a sentence asserting the opposite of his published view (`phil2`: Fee holds Paul composed the passage); a clause that only made sense beside two readings a cut had removed (`hist_jesus`); a true statement that became a half-truth once its qualifier went (`isaiah53`: the Targum names the Servant Messiah — and keeps the suffering off him). (3) **When two lenses offer different sentences for the same gap, check each against the third lens before choosing** — the sentence two lenses offered for the Psalm 22 Research line was one the third had flagged as stated flat where the essay attributes it.

## What was fixed 2026-11-27 (PEW-3 batch C: the last eight cards)

Third and last batch of the rest of the tab. With it, every one of the 26 Jesus-tab cards has been through the reader-in-the-pew pass. Scope frozen to the eight defect kinds of the READER-IN-THE-PEW RULE. English first, mirrored to Macedonian and Spanish in the same change. Pastor lens, after round 2: "hand it over" on `jesus_as_god_nt`, `earlycreed`, `uniqueness` and `crucified-messiah`; "hand it over with a word of guidance" on `paul-divinity`, `worship-of-jesus`, `christ-before-bethlehem` and `jesus-is-yahweh` (which was NOT YET in round 1 for one sentence in the free tier).

| Card | Places changed | What changed |
|---|---|---|
| `arg-paul-divinity` | 5 | The audit's finding — the card's capstone, 1 Corinthians 8:6, rested on a reading the card itself called "genuinely contested" and never defended — is closed: the Deep Dive now carries the certified answer already on the sibling cards (the "alongside" reading, in an argument against idolatry, yields a second divine power, which is what it set out to avoid). The flag and James F. McGrath's name left The Case, Plainly, which keeps its scope words ("Taken as Bauckham and many others take it"); the "itself debated" sentence naming Hurtado and McGrath left the plain tier; "Whatever happened on the Damascus road," is gone from both places. |
| `arg-worship-of-jesus` | 6 | McGrath's "sacrificial worship" rejoinder, which sat in The Case, Plainly answered only by "in our judgment", stands once, in the Deep Dive; Move 7 no longer ends "The devotion is firm; the framing is disputed."; a bare named dissent is out of the Research verdict box; "the Jerusalem church of the 30s" reads "the earliest Aramaic-speaking churches", and "in Jerusalem in the 30s" is cut from two more tiers. |
| `arg-jesus-is-yahweh` | 4 | The free key-claims box reads "Not a second god added; on the influential reading, Jesus is placed within the one God, not beside it." (was "on the influential, arguably dominant (though contested) reading"), and lost its note about the earliest Greek copies; The Case, Plainly no longer opens "One honesty up front, because popular apologetics most often overreaches here"; the Shema caveat is no longer repeated in the Deep Dive's closing limit; a Research row repeating "not strictly independent sources" for the third time, with an editor's aside, is cut. |
| `arg-christ-before-bethlehem` | 3 | Dunn is no longer named in The Case, Plainly (his objection stays there, unnamed, and is answered in the next move; his name and book are in the Deep Dive); the verdict box reads "This does not, by itself, prove full deity." and no longer ends on *harpagmos*, a word the card never explains. |
| `arg-jesus_as_god_nt` | 3 | The Case, Plainly no longer ends by listing three doubts; the Deep Dive on 1 Corinthians 8:6 used to name McGrath's reading and assert ours with no reason ("we take that reading to be the right one") — it now gives the reason, in the certified wording of the `titles` card; "arguably dominant" is gone; a Research item no longer ends on the dissent. |
| `arg-earlycreed` | 3 | "The claim of an Aramaic original is contested" stood three times and now stands once, in the Deep Dive with its answer; The Case, Plainly ends on its verdict ("…bodily raised from the dead, as this creed confesses."), not on a paragraph of doubts placed after it; the Research "Semitic fingerprint" item is cut. |
| `arg-uniqueness` | 5 | "The empty tomb is the more disputed half of the case" went from four copies to two; The Case, Plainly ends on its verdict; the verdict box no longer says "does not prove" in two adjacent rows; Mettinger carries the label his ledger row asks for ("arguing against the prevailing view"). |
| `arg-crucified-messiah` | 2 | The verdict box no longer ends on an "honest limit" row repeating two limits stated above it; in the list of orthodox accounts of the atonement, "moral influence" reads, as in the essay, "the transforming power of self-giving love". |

Gate: two rounds. Round 1 (31 edits, 26 of them cuts; nine read-only reviewers): orthodoxy CERTIFIED CLEAN on all eight cards; citations STAMPABLE; argument STAMPABLE on all eight; neutrality STAMPABLE on seven and NOT STAMPABLE on `earlycreed` for one WEAK; pastor "hand it over" on four, "with a word of guidance" on three, NOT YET on `jesus-is-yahweh`. Round 2 (one merged pass of 4 edits — three cuts and one verbatim port with a moved sentence): all five lenses pass, 4 of 4 confirmed by each. No third pass; what the lenses listed is PEW-13. Measured: 31 places changed against the previous text; tab hedges 120 → 100; plain-tier dissent 10 → 2; dissent named 92 → 81; defenders named 172 → 167 (cuts removed some of each; nobody was added).

What was different this time. (1) **Between "cut the flag" and "keep the flag" there is a third course: keep the attribution, cut the doubt-words.** The session declined the planner's cut of the Shema flag from the `jesus-is-yahweh` free box (the sentence left behind asserts the contested reading), and left the item untouched. The pastor lens then blocked on it. Two lenses offered the same cut — ", arguably dominant (though contested)" — which leaves "on the influential reading": the claim is still marked as a reading, the doubt is gone from the free tier, and "arguably dominant", which the neutrality lens could not verify, goes with it. The pastor lens counted what remained as an attribution, not a hedge. (2) **One round-1 cut left its claim standing, and the session's own check missed it.** The Aramaic caveat was cut from the Research "Semitic fingerprint" item on `earlycreed`; the item then stood as evidence that Paul is quoting, while the card's plain tier says the name does not prove that. The fix was to cut the item too: caveat and claim go together. (3) **A port that does not fit in one sibling's wording may fit in another's.** The round-1 planner declined to port the certified answer onto `jesus_as_god_nt` because the `john11` wording presupposes "the creed", which this card never mentions; the `titles` card has the same certified passage opening "The Jewish Shema, Israel's bedrock monotheistic creed…", which supplies the premise. (4) **When two lenses split on a move, leave it and log it** — done twice here (`earlycreed` Move two; the `crucified-messiah` verdict box).

## What was fixed 2026-11-27 (the three owner's calls left by batches A–C)

Three wording decisions the lenses had left to the owner were decided and applied: four exact-match edits, two cuts and two clause re-orders, no new words. One gate round on the English (five read-only reviewers: argument, orthodoxy and citations on Opus; neutrality and pastor on Fable): orthodoxy CERTIFIED CLEAN, argument STAMPABLE, neutrality STAMPABLE, citations STAMPABLE, pastor confirmed all four. No finding asked for a fix, so there was no fix pass and no second round.

| Card | What changed |
|---|---|
| `arg-multiatt` | "Though this is itself debated", about John's independence, stood twice in the Deep Dive. The first copy (the five-stream count for the crucifixion) is cut; the sentence keeps "Many scholars treat John as…". The second copy stays: it sits on the women-at-the-tomb example, the one place the case rests on Mark and John alone. The argument lens, which had said "keep both" in batch A, withdrew that. |
| `arg-phil2` | The free tier's conditional no longer ends "— and it treats Jesus as divine". That clause sat inside the "if", so a screenshot could read as "Jesus is divine only if Paul is quoting earlier material". The tier says it without a condition two paragraphs up. |
| `arg-jesus-is-yahweh` | Both Dunn passages (Deep Dive; Research Line 4) ended on "though his remains the standing book-length dissent". Same words, re-ordered, so each now ends on our reply: "…though his remains the standing book-length dissent, the distinction Dunn presses does not by itself tell against the inclusion." Both halves of the form his row in `docs/scholar-labels.md` requires are intact. This closes the pastor lens's batch-C reason "Research Line 4 ends on the dissent". |

Pastor ratings are unchanged: all three cards "hand it over with a word of guidance" (what each still rests on is in PEW-11, PEW-12 and PEW-13). Tab hedges 100 → 99.

Left by this change, and logged in PEW-13 items 34–38: in the Deep Dive Dunn sentence "his" now comes before "Dunn", and the previous sentence names McGrath, so a reader can attach it to McGrath for half a clause (four lenses noted it; none asked for a fix, and the only fix without new words is to put the old order back). The essay, the mastery page and the ledger row still carry the old clause order. `docs/known-traps.md` still gives the John sentence with its flag as the form to use — do not put the flag back on the stream-count sentence.

## What was fixed 2026-11-28 (PEW-6 batch 1: the first three essays and their mastery pages)

The 26 cards were brought up to the READER-IN-THE-PEW RULE between 2026-11-24 and 2026-11-27; the essays and mastery ("study") pages behind them were not, so one click away a reader — and the live AI, which is fed from the essays — still met wording the cards had dropped. This is the first batch of the same pass on those pages: the essay and mastery page for `jesus-messiah-claim`, `god-crucified` and `virginbirth` (the three pairs with the most card-dropped sentences still standing word for word). None of the six files has a Macedonian or Spanish mirror.

An essay is the deep tier: the strongest objection is stated there at full strength and answered, once. The essays were not stripped of their steelman, their named critics or their honest concessions. A mastery page is compressed and memorised — its summary, flashcards, quiz texts, drill model answers and `ARG_PREMISES` (the rubric a reader is graded against, and the share-card text) were held to the card's standard.

| Pair | Pastor lens: essay | Pastor lens: mastery page | What changed |
|---|---|---|---|
| `jesus-messiah-claim` | NOT YET → with a word of guidance | NOT YET → with a word of guidance | Five concessions in our own voice that an evangelist shaped Jesus' words or scenes ("could be Luke's theology rather than Jesus' own words"; "the language … is Luke's"; "some judge that indirect form more original"; "Mark has certainly shaped the secrecy motif"; "may owe something to the evangelist's telling") stood in every tier, including the graded rubric; all are gone. "According to Mark — the earliest Gospel —" reads "According to Mark,". The trial-historicity doubt stands once in the essay (attributed, answered, and no longer the paragraph's last word) and is out of FAQ 1, the rubric, the quiz and a flashcard; on the mastery page "must be held with an honest caveat" (three times, once in a model answer) is gone and the doubt stands in the card's own sentence after the evidence. The scholarship section opens on Ehrman as a hostile witness, not on "the field is divided". Wrede's and Fredriksen's names are out of the descriptions, FAQ 2 and the rubric (each is stated and answered in its own section). The mastery page now names a defender: Michael F. Bird, in the certified card's sentence. |
| `god-crucified` | with guidance (bottom of the band → top) | NOT YET → with a word of guidance | Our own voice no longer says "One may judge Mark's framing to be theology rather than history" or "Nothing here claims that the prophet Isaiah … intended a cross". "…reach past that line, but the point is contested" ends at "line." (McGrath's reply still stated, with our reason). On the mastery page "one strong reading, not a consensus" stood six times and the gezerâ shāvâ caveat five times; each now stands once, where the claim is made. The free summary no longer carries the scope limits; the drill model answers no longer coach "the point is contested", name a dissenter the sceptic did not raise, or end on the limit. No doctrinal fence, orthonote or person/nature wording was touched. |
| `virginbirth` | NOT YET → with a word of guidance | NOT YET → with a word of guidance | The opening no longer frames the essay as "a modest case … not demonstrated like a theorem". "In places they pull against each other" and "each elaborated in its own way" are gone (the card's wording). "Need not reach all the way back to the event itself" is gone, including from the memorised conclusion. FAQ 1 no longer calls *betulah* "the specific word for virgin" (the essay's own body says otherwise) and now ends on the fulfilment: "…its full weight landed on a child named Immanuel in whom God really did come to be with us." The mastery summary ends on the confession ("And the virgin birth is true…"), not on "real weight, not proof"; three flashcards and a model answer no longer drill a concession; the Isaiah box ends on the creedal fence. |

Gate: two rounds. Round 1 (141 edits; thirteen read-only reviewers — argument, orthodoxy, neutrality and pastor on each pair, citations on all three): orthodoxy CERTIFIED CLEAN on all six files; citations STAMPABLE on all six, no error; argument STAMPABLE on all six; neutrality STAMPABLE on all six with two new WEAK findings; pastor — all three essays "with a word of guidance", all three mastery pages still NOT YET, narrowly, each blocked only by things a cut, a move or a verbatim port could fix. No round-1 edit needed a restore. Round 2 (one merged pass of 55 edits on five files): all seven confirmation reviewers pass; every tag confirmed by every lens; all three mastery pages cleared NOT YET. No third pass; what the lenses listed is PEW-14. Measured: 113 places changed across the six files; named defence / named dissent — `jesus-messiah-claim` essay 11 / 26 → 11 / 23 and mastery 3 / 23 → 4 / 20 (both still flagged; recorded debt), `god-crucified` 52 / 17 → 50 / 16 and 41 / 15 → 30 / 9, `virginbirth` 8 / 6 (unchanged) and 4 / 5 → 4 / 4.

What this batch taught. (1) **A mastery page needs its own pass, not the essay's.** The planners treated each mastery page as the essay's twin and fixed the shared sentences; the pastor lens then found the page-only material — flashcard prompts that ask for "the limit", model answers a reader is told are certified, the rubric — still drilling concessions. All three mastery pages were NOT YET after round 1 for that reason. Plan the mastery page from its memorised layer outward. (2) **Check twins across the pair before the gate.** Several round-1 findings were a cut made in the essay and missed on the mastery page (or the reverse): "must be held with an honest caveat", "Isaiah 7:14 does not work", "; it does not amount to proof", the descriptions naming Wrede. (3) **A cut can strand a heading, a label or a pronoun.** A row heading kept four scholars' names after the sentence describing them was cut (it then read as listing two of them among those who grant what they dispute); "they" lost "these strands"; "Two limits apply to every side" lost its sides. After cutting a sentence, read what pointed at it. (4) **When three lenses offer three different sentences for one gap, look for the certified card's.** FAQ 1 on Isaiah 7:14 had three candidates; the card's two sentences answered all three concerns. (5) **A pre-gate decline can be wrong in the other direction too:** two fix-propagations of corrections already gated on the same page were first declined as out of scope and then applied — corrections of error propagate; hedges do not.

Found in passing and logged separately (PEW-15): on ten mastery pages the offline fallback scorer refers to variables that the 2026-10-12 mastery rebuild (commit `6fcce766`) dropped, so it throws instead of scoring when the AI grader cannot be reached.

## What was fixed 2026-11-28 (PEW-6 batch 2: `titles`, `daniel70`, `john11` — essay and mastery page each)

Owner go-ahead 2026-11-27 ("Yes, start"). Same method as batch 1, with the batch-1 lesson built into the planner brief: plan each
mastery page from its memorised layer outward, and check every essay cut for its twin on the page. 146 round-1 edits; then two
fix passes. All edits are cuts, moves of existing sentences, or verbatim ports from the certified card, the essay or the same page.

| | Before | After (final round) |
|---|---|---|
| `library/titles.html` | NOT YET | HAND IT OVER WITH A WORD OF GUIDANCE |
| `ev-m-titles.html` | NOT YET | HAND IT OVER WITH A WORD OF GUIDANCE |
| `library/daniel70.html` | NOT YET | HAND IT OVER WITH A WORD OF GUIDANCE |
| `ev-m-daniel70.html` | NOT YET | HAND IT OVER WITH A WORD OF GUIDANCE |
| `library/john11.html` | NOT YET | **HAND IT OVER** |
| `ev-m-john11.html` | NOT YET | HAND IT OVER WITH A WORD OF GUIDANCE |

**Gate.** Round 1: argument, orthodoxy, neutrality and pastor per pair, citations across all three (13 read-only lenses). Round 2:
all 13 again on the fixed text. Round 3: five lenses on the last fix pass only. 0 HERESY and 0 DRIFT in every round; round 3
every lens STAMPABLE / CERTIFIED CLEAN on every touched file. The Fable lenses hit a usage limit and were re-run on Opus, so the
batch ran on one model family (A3 not met).

**What the rounds caught that a re-read would not have.**
- **An edit-script artefact.** Eight cuts on `ev-m-daniel70.html` removed `<p …>…</p` but left the closing `>` — eight
  visible ">" characters on the page. 174/174 tests passed over it. Three lenses caught it independently. A test is owed (PEW-18).
- **The famous day counts are off.** Three lenses computed from Julian Day Numbers that Anderson's span is 173,882 days and
  Hoehner's 173,884, not 173,880. The essay now reports the figure as theirs only, and its weekday-slip flag stands whole.
- **Two lenses disagreed on where one sentence belongs** (the Ehrman "he takes that horn" guard on john11). Argument and pastor
  wanted it after the dilemma, neutrality wanted it guarding FAQ 3. Both were satisfied by the same placement on all three surfaces.
- **A footnote moved onto our own sentence.** Cutting a hedge left Hengel's note 24 on our reply to Dunn; citations caught it.
- **A twin the card never got.** "Sacked and burned parts of the city" was corrected on the essay in October but survives on the
  `ev-s3` card (PEW-18 item 1).

Leftovers: `docs/content-backlog.md` PEW-18.

## What was fixed 2026-11-29 (PEW-6 batch 3: `respred`, `multiatt`, `phil2` — essay and mastery page each)

Owner go-ahead 2026-11-29 ("Start batch 3 now"). Planner brief now saved in the repo: `docs/pew6-planner-brief.md`.

| | Before | After (final round) |
|---|---|---|
| `library/respred.html` | NOT YET | HAND IT OVER WITH A WORD OF GUIDANCE |
| `ev-m-respred.html` | NOT YET | HAND IT OVER WITH A WORD OF GUIDANCE |
| `library/multiatt.html` | WITH A WORD OF GUIDANCE | WITH A WORD OF GUIDANCE (cleaner) |
| `ev-m-multiatt.html` | NOT YET | HAND IT OVER WITH A WORD OF GUIDANCE |
| `library/phil2.html` | WITH A WORD OF GUIDANCE | WITH A WORD OF GUIDANCE, near HAND IT OVER |
| `ev-m-phil2.html` | NOT YET | HAND IT OVER WITH A WORD OF GUIDANCE |

**Gate.** Round 1: 13 read-only lenses. Round 2: all five lenses across the six files. Round 3: four lenses on the last three
spans. 0 HERESY / 0 DRIFT throughout. Neutrality and pastor on Sonnet, the rest on Opus: cross-model dual consensus met.

**What the rounds caught.**
- **"In veiled terms" was wrong.** Mark 8:32 says Jesus spoke "plainly". The card had dropped the phrase; the essay and mastery page
  still carried it about fifteen times, including the graded rubric and a TRUE quiz chip. Propagated as a correction of error.
- **Rule 5 in our own voice.** Two respred drill answers conceded that the prediction "may well have been sharpened in the telling".
- **The owner's 2026-11-28 "if" ruling reached the phil2 conclusion.** The deity confession no longer sits inside "if Paul is quoting".
- **A tool defect of the session's own.** The plan reader dropped the closing ">" of 23 tags — a heading vanished, divs un-nested, a
  drill answer showed before Reveal. Four lenses caught it independently; a new test now fails on it.

Leftovers: `docs/content-backlog.md` PEW-19.

## What was fixed 2026-11-29 (PEW-6 batch 4: `christ-before-bethlehem`, `humanity`, `crucified-messiah` — essay and mastery page each)

Owner go-ahead 2026-11-29 ("Start batch 4"). The first batch stamped under the CI pastor gate (`tools/pastor-gate.mjs`).

| | Round 1 (pastor) | Final (round 2) |
|---|---|---|
| `library/christ-before-bethlehem.html` | WITH A WORD OF GUIDANCE | HAND IT OVER |
| `ev-m-christ-before-bethlehem.html` | NOT YET (Drill 3) | HAND IT OVER WITH A WORD OF GUIDANCE |
| `library/humanity.html` | WITH A WORD OF GUIDANCE | WITH A WORD OF GUIDANCE, near HAND IT OVER |
| `ev-m-humanity.html` | NOT YET | HAND IT OVER WITH A WORD OF GUIDANCE |
| `library/crucified-messiah.html` | HAND IT OVER | HAND IT OVER |
| `ev-m-crucified-messiah.html` | NOT YET | HAND IT OVER WITH A WORD OF GUIDANCE |

**Gate.** Round 1: 13 read-only lenses. Round 2: all five lenses across the six files. 0 HERESY / 0 DRIFT in both. Neutrality and
pastor on Sonnet, the rest on Opus: cross-model dual consensus met.

**What the rounds caught.**
- **A cut took a premise with it.** The humanity Hardest reply lost its homage/Shema excursus (matching card and essay) and with it the
  only sentence tying the earliest worship to deity. Fixed by porting the card's own sentence.
- **Coached doubt.** The christ-before-bethlehem Drill 3 model answer told the believer to say "And I'll be honest, each of those can be
  pushed on too". Cut.
- **A defender named with no footnote.** Moo, newly named beside the Colossians dispute, now carries footnote 12 (an authored citation;
  the work and his position confirmed by the citations lens).
- **An accuracy correction.** "the Jerusalem church of the 30s" became the card's "the earliest Aramaic-speaking churches".

Leftovers: `docs/content-backlog.md` PEW-20.

## What was fixed 2026-11-29 (PEW-6 batch 5: `earlycreed`, `jesuschar`, `uniqueness` — essay and mastery page each)

Owner go-ahead 2026-11-29 ("Start batch 5"). `hist_jesus` was held back because it has Macedonian and Spanish mirrors.

| | Before (planner) | Final |
|---|---|---|
| `library/earlycreed.html` | WITH A WORD OF GUIDANCE | WITH A WORD OF GUIDANCE |
| `ev-m-earlycreed.html` | NOT YET | WITH A WORD OF GUIDANCE |
| `library/jesuschar.html` | WITH A WORD OF GUIDANCE | WITH A WORD OF GUIDANCE |
| `ev-m-jesuschar.html` | NOT YET | HAND IT OVER |
| `library/uniqueness.html` | WITH A WORD OF GUIDANCE | HAND IT OVER |
| `ev-m-uniqueness.html` | NOT YET | HAND IT OVER |

**Gate.** Round 1: 13 read-only lenses. Round 2: all five lenses across the six files. Round 3: four lenses on the last two spans.
0 HERESY throughout. Neutrality and pastor on Sonnet, the rest on Opus: cross-model dual consensus met.

**What the rounds caught.**
- **Two doctrinal drifts, both older than this batch.** A mastery reply said the creed's "according to the Scriptures" "reads as the
  community scrambling to interpret what had happened"; and "a sceptic may *reasonably* doubt that Jesus predicted his death" put our
  voice behind the doubt. Both cut.
- **Our voice leaving room for invention (rule 5).** "Whoever first framed the claim, Jesus himself or the community…" and "the trial
  narrative dramatises…" — cut.
- **A critic attached to the wrong claim.** Crossley's tomb critique hung by "though" on Wright's account of Jewish *belief*; cut with
  its footnote (the tomb caveat stands once, answered, with Matthew 28:13–15 now cited).
- **A name with no introduction.** Cutting the concession-led openers left two drill answers starting on a bare "Mettinger"; the essay's
  description was ported in.

Leftovers: `docs/content-backlog.md` PEW-21.

## What was fixed 2026-11-29 (PEW-6 batch 6: `messianic-prophecy`, `typology`, `nt-use-of-ot` — essay and mastery page each, plus the earlycreed rubric)

Owner go-ahead 2026-11-29 ("Start batch 6"); the same day the owner said yes to both PEW-21 decisions (the earlycreed quiz should match
the card; the Acts 10 cut stands).

| | Before (planner) | Final |
|---|---|---|
| `library/messianic-prophecy.html` | WITH A WORD OF GUIDANCE | HAND IT OVER |
| `ev-m-messianic_prophecy.html` | NOT YET | WITH A WORD OF GUIDANCE |
| `library/typology.html` | WITH A WORD OF GUIDANCE | HAND IT OVER |
| `ev-m-typology.html` | NOT YET | WITH A WORD OF GUIDANCE |
| `library/nt-use-of-ot.html` | WITH A WORD OF GUIDANCE | HAND IT OVER |
| `ev-m-nt-use-of-ot.html` | NOT YET | HAND IT OVER |
| `ev-m-earlycreed.html` (rubric fix) | WITH A WORD OF GUIDANCE | HAND IT OVER |

**Gate.** Four rounds: 13 lenses; all five across seven files; four on five polish spans; four on the Sandmel-scope fix. 0 HERESY / 0 DRIFT
throughout. Neutrality and pastor on Sonnet, the rest on Opus: cross-model dual consensus met.

**What the rounds caught.**
- **A scholar mislabelled on a sibling page.** The typology card corrected Sandmel (literary dependence, not typology). The citations lens found
  the nt-use-of-ot essay still applying him to typology directly; the neutrality lens then found its mastery page never stated his scope. Both
  fixed by porting the card's clause; a Sandmel row now sits in `docs/scholar-labels.md`.
- **Our voice doubting Jesus' words.** A messianic-prophecy parenthesis left open that Jesus' reply to John could be "a later composition". It had
  been added by a neutrality fix on 2026-11-09; all four lenses ruled the reversal right (the paragraph claims only pre-Christian pedigree).
- **A sentence against John 5:46.** "We are not claiming Moses secretly foresaw Calvary" — cut from five places.
- **A retired framing.** The mastery page's Psalm 22 "public execution scene" was the retired crucifixion framing; cut.
- **Two lone ">" lines** left by whole-paragraph cuts — caught by the stray-markup test before any review.

Leftovers: `docs/content-backlog.md` PEW-22.

## What was fixed 2026-11-29 (PEW-6 batch 7: `jesus_as_god_nt`, `paul-divinity`, `worship-of-jesus` — essay and mastery page each)

Owner go-ahead 2026-11-29 ("Start batch 7"). All three are deity tier with no MK/ES mirrors.

| | Before (planner) | Final |
|---|---|---|
| `library/jesus_as_god_nt.html` | WITH A WORD OF GUIDANCE | HAND IT OVER |
| `ev-m-jesus_as_god_nt.html` | NOT YET | HAND IT OVER |
| `library/paul-divinity.html` | WITH A WORD OF GUIDANCE | HAND IT OVER |
| `ev-m-paul-divinity.html` | NOT YET | WITH A WORD OF GUIDANCE |
| `library/worship-of-jesus.html` | WITH A WORD OF GUIDANCE | HAND IT OVER |
| `ev-m-worship-of-jesus.html` | NOT YET | HAND IT OVER |

**Gate.** Round 1: 13 read-only lenses. Round 2: all five across the six files. Round 3: citations on two mechanical fixes. 0 HERESY /
0 DRIFT throughout; orthodoxy CLEAN on all six in both full rounds. Neutrality and pastor on Sonnet, the rest on Opus.

**What the rounds caught.**
- **A verbatim port that was wrong where it landed.** Footnote 19's "the argument above therefore leans on the Philippians hymn and on
  Marana tha" was copied into a mastery box about creation, where it did not follow; the argument lens rated it a BREAK. The box was cut.
- **A ported sentence that misparsed.** The card's "a confession he received … from a man who had been the movement's enemy" reads as Paul
  receiving the creed from an enemy; cut from the essay (the card still carries it).
- **A flat date on a study page.** The paul-divinity study page dated the creed "to within a few years" in its free summary, premise and
  graded rubric; it now carries the card's scoped date, as the owner approved for the creed page.
- **A defender with no source.** Moo was newly named on paul-divinity; his footnote and bibliography entry were ported from the sibling
  essay that already carried them.

Leftovers: `docs/content-backlog.md` PEW-23.

## What was fixed 2026-11-29 (PEW-6 batch 8: `hands` essay + mastery page with MK mirrors, and `ev-m-isaiah53`)

Owner go-ahead 2026-11-29 ("Start batch 8").

| | Before (planner) | Final |
|---|---|---|
| `library/hands.html` | WITH A WORD OF GUIDANCE | WITH A WORD OF GUIDANCE |
| `ev-m-hands.html` | NOT YET | WITH A WORD OF GUIDANCE |
| `ev-m-isaiah53.html` | NOT YET | HAND IT OVER |

**Gate.** Round 1: 9 read-only lenses. Round 2: all five across the three files. Round 3: all five on the isaiah53 propagation. Round 4:
argument, orthodoxy and neutrality on two wording fixes. 0 HERESY / 0 DRIFT / 0 BREAK throughout; orthodoxy CLEAN on all three in every round.
Neutrality and pastor on Sonnet, the rest on Opus. The Macedonian mirrors of `hands` were synced in the same commit and checked read-only by
orthodoxy and neutrality; they stay marked "AI-translated, pending native-Macedonian doctrinal gate".

**What the rounds caught.**
- **A ported reply with a missing premise.** The card's answer to McGrath ("…in an anti-idolatry argument, yields … a second divine power")
  landed on both hands pages without the card's sentence that 1 Cor 8:6 sits "in the middle of an argument against idolatry". All four lenses
  found it independently; the sentence was ported.
- **A free-summary caveat.** The hands study page opened its free summary with "Honest scope: any single line can be debated…" (pastor NOT
  YET); cut, as on six earlier pages.
- **A claim narrowed in one place and left broad in six.** "The earliest Jewish interpretation read the Servant as an individual" (open to
  Daniel 12:3's plural *maskilim*) became the card's "…to name the Servant…" in three copies; the meta description, three flashcards, the
  reorder exercise and the verdict box kept the broad form until rounds 2 and 3.
- **A charity line that named only one cause.** "Sincere and was sharpened under Christian persecution" now carries the page's fuller
  "rooted in Isaiah's own servant-Israel language" on every copy.

Leftovers: `docs/content-backlog.md` PEW-24.

## What was fixed 2026-11-30 (PEW-6 batch 9: `hist_jesus` and `jesus_claims`, essay + mastery page each, with the MK/ES essay mirrors)

Owner go-ahead 2026-11-29 ("Start batch 9").

| | Before (planner) | Final |
|---|---|---|
| `library/hist_jesus.html` | WITH A WORD OF GUIDANCE | HAND IT OVER |
| `ev-m-hist_jesus.html` | NOT YET | HAND IT OVER |
| `library/jesus_claims.html` | WITH A WORD OF GUIDANCE | HAND IT OVER |
| `ev-m-jesus_claims.html` | NOT YET | WITH A WORD OF GUIDANCE |

**Gate.** Round 1: 9 read-only lenses. Round 2: all five across the four files. 0 HERESY / 0 DRIFT / 0 BREAK throughout; orthodoxy CLEAN on
all four in both rounds. Neutrality and pastor on Sonnet, the rest on Opus. The four MK/ES essay mirrors were synced in the same commit where
the passage exists, and checked read-only by orthodoxy and neutrality; they stay marked as awaiting native review.

**What the rounds caught.**
- **Our voice entertaining church composition.** The jesus_claims tenants paragraph ended "if not, it shows how the earliest Gospel told his
  story" — the card had already dropped it. Pastor and argument both named it the one change to make; cut, footnote moved.
- **Half a port.** Flashcard 7 on the hist_jesus study page carried only "Tacitus's testimony is independent … in the sense that matters";
  without the card's first sentence (his channel may include interrogations of Christians) it read as a redefinition. Ported whole.
- **A cut that orphaned a "So".** FAQ 1 on jesus_claims reasoned from "the latest Gospel" to "not John" once the caveat in between was cut.
- **A superseded premise drilled.** The hist_jesus flashcard 1 and Drill 1 placeholder still drilled "executed under Pilate"; both now match
  the corrected premise the rubric grades.

Leftovers: `docs/content-backlog.md` PEW-25.

## What was fixed 2026-12-03 (PEW-6 batch 10, the last pair: `jesus-is-yahweh` essay + mastery page)

Owner go-ahead 2026-12-03 ("Start final batch"), after the Dunn label and pronoun were settled on 2026-11-30 (PEW-26).

| | Before (planner) | Final |
|---|---|---|
| `library/jesus-is-yahweh.html` | WITH A WORD OF GUIDANCE | WITH A WORD OF GUIDANCE |
| `ev-m-jesus-is-yahweh.html` | NOT YET | WITH A WORD OF GUIDANCE |

**Gate.** One round of five read-only lenses on the applied text; every lens passed both files (0 HERESY / 0 DRIFT / 0 BREAK), so no fix
pass was made. Neutrality and pastor on Sonnet, the rest on Opus.

**What the plan fixed.**
- **The rubric and share card ended on a list of limits.** `ARG_PREMISES[2]` closed with a parenthesis naming McGrath and four caveats;
  it now ends on the two-natures confession.
- **A scholar made to say what he does not hold.** The accordion introduced "a distinct, subordinate figure, not a person of the one God"
  as James McGrath's argument; his ledger row says he must never be filed with those who deny Jesus is God by nature. The lead-in is cut.
- **Five flashcards drilled limits**, and the Drill 3 model volunteered them unprompted.
- **The Dunn sentence** now matches the card on every tier and ends on our reply.

**This closes the essay and mastery layer:** all 26 Jesus-tab essays and all 27 mastery pages have been through the reader-in-the-pew
pass. Only `api/ask.js` remains. Leftovers: `docs/content-backlog.md` PEW-27.

## What was fixed 2026-12-03 (PEW-6, last item: the reader-in-the-pew block in `api/ask.js`)

Owner go-ahead 2026-12-03 ("Start api/ask.js"). The live AI's system prompt gained one block ("THE READER IN THE PEW — WHOSE VOICE BUILDS
THE CASE") and a fourth FINAL SELF-CHECK item. Nothing existing was removed or reworded.

**Gate.** Three rounds of read-only lenses (argument and orthodoxy on Opus; neutrality and pastor on Sonnet), one merged fix pass per round,
lens-supplied wording used verbatim. Final: orthodoxy CLEAN (0 HERESY / 0 DRIFT), argument sound, neutrality CLEAN, pastor HAND IT OVER.

**What the rounds caught.**
- **The ported dissent rule contradicted denominational neutrality** (argument BREAK; all four lenses). It now says the neutrality rule
  governs disputes between Christian traditions and no verdict is landed there.
- **"Scripture first" read as presentation order.** It now says the rule decides whose voice carries the case, not the order of evidence.
- **"Leave it out" invited hiding a real difficulty.** The rule now names what may never be cut and requires the answer to end on the reason
  the case still stands.
- **"Name a defender" invited a name from a guess.** Now: only if confident that scholar holds the view; otherwise the reason without a name.
- **The inspiration rule had only its prohibitions.** It now affirms that the Gospels faithfully report Jesus and allows "selected, arranged,
  translated and summarised".

**Not tested:** live model behaviour (only possible after deploy). Leftovers: `docs/content-backlog.md` PEW-28. **PEW-6 is complete.**

## What should stay

Retiring the probability figures and the *echad* argument; "even on the critics' date, Daniel predates Jesus"
(once the traditional view is stated beside it); the hostile-witness bench on `hist_jesus`; the three typology
controls and the "coherence, not probability" guardrail, said once; every `orthonote` fence; the Nicene and
Chalcedonian verdict sentences; the "In conversation" one-liners; and the free summaries, which are nearly
hedge-free. The Case, Plainly tiers are consistently the best writing on the site.
