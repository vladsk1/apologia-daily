# Trinity tab — pastor's-eye audit, 2026-12-07

**What this is.** The owner asked for the Trinity tab (`ev-s6.html`, 17 cards) to get the same read the Resurrection and Biblical
Reliability tabs got (`docs/audits/resurrection-tab-pastor-audit-2026-12-03.md`, `docs/audits/biblical-reliability-tab-pastor-audit-2026-12-06.md`):
a pastor deciding whether to hand each card to his congregation. Rule applied: `CLAUDE.md` → **READER-IN-THE-PEW RULE**. This file is
the work queue for the `TPEW-*` rows.

**How it was done.** Five independent read-only reviewers (Explore agents, `apologia-pastor` lens, Fable), 3–4 cards each, read every
tier of every card. `ev-s6.html` md5 `d6473c910112566e3de29394eab0a5bf` before and after. Line numbers are the reviewers' and approximate —
Grep the phrase before editing. Every proposed fix is a CUT, MOVE or verbatim PORT unless marked AUTHORED. The Trinity tab is
dual-consensus tier: no `orthonote` fence, creedal guardrail or heresy refutation is proposed for cutting.
**Not checked:** the paired essays cover to cover (targeted greps only — "not in the essay" must be confirmed before acting), any
primary source, the `ev-m-*` study pages, pocket cards, and the MK/ES mirrors.

**Headline.** No doctrinal error on any card. The shape is the familiar one: caveats repeated and placed in free tiers, verdict boxes
that end on the limit, "honest" used as a label, a few empty benches — plus accuracy items where a card carries facts its essay does
not (most notably `arg-trinity_islam`, whose central argument lives in `islam-eternalword.html` / `islam-tawhid.html`, not the paired
`trinity_islam.html`, and `arg-constantine_myth`'s "deathbed baptism, leaned Arian", found in no essay).
⚠ **Owner ruling still pending:** "arguably dominant" (of the inside-the-Shema reading) on `arg-shema` — PEW-13 item 3. Not touched.

## Measured on the day (before any fix)

| Measure | Figure | How measured |
|---|---|---|
| Cards rated HAND IT OVER / WITH A WORD OF GUIDANCE / NOT YET | 2 / 8 / 7 | reviewers' ratings |
| Named defence v named dissent (+ hostile witness) | 50 v 13 (+4) | `node tools/check-scholar-balance.mjs ev-s6.html` |
| Units flagged by the counter | 3 (philosophical_trinity REFRAIN, trinity_islam REFRAIN, constantine_myth BENCH) | same |

**Where the counter was wrong.** It misses the worst card (`ot_trinity` counts clean but carries "proof/prove" 33×, "hint(s)" 15×,
"in hindsight" 11×); Leftow (philosophical), Tuggy and Cartwright (relations) and Heiser (ot_trinity) are uncounted dissent;
`trinity_islam`'s flagged refrain is our verdict on the Muslim premise and should stay; `proto-trinitarian`'s Ehrman is scored as a
hostile witness where he is the objector.

## Ratings

| Card | Rating | Main reason |
|---|---|---|
| `arg-shema` | WITH GUIDANCE | "won't oversell echad/Elohim" ~8× incl. free key points; Bauckham "itself debated" ×2; ends on the McGrath limit |
| `arg-nt_trinity` | HAND IT OVER | no dissent or hedges; empty bench, accuracy items |
| `arg-ot_trinity` | NOT YET | script coaches "it doesn't prove the Trinity"; free FAQ opens "It may well be"; Case, Plainly ends on a caveat |
| `arg-jesus_as_god_nt` | WITH GUIDANCE | "grammar is debated" in free key point and Case, Plainly; "vocabulary came later" ×6 |
| `arg-holy_spirit` | NOT YET (cuts only) | three caveats said 4–5× each from the free summary; both verdict boxes end on the limit |
| `arg-early_church_trinity` | NOT YET | free timeline volunteers Justin's "another God — uneven language"; no defender named |
| `arg-philosophical_trinity` | NOT YET | Leftow + "a live, unresolved debate" in free key points; three refrains; verdict title is a caveat |
| `arg-analogies` | HAND IT OVER | one relabel |
| `arg-constantine_myth` | WITH GUIDANCE | Ehrman named, never answered; "concede freely" ×3; deathbed fact ×5 not in any essay |
| `arg-trinity_islam` | NOT YET | free list carries al-Ghazali's reply and ends "a contested philosophical claim, not a proof" |
| `arg-trinity_jw` | WITH GUIDANCE | verdict ends on an unanswered Holy Spirit limit; Greek jargon in free tier |
| `arg-trinity_mormons` | WITH GUIDANCE | "LDS contest the label" ×6; deep verdict ends on it |
| `arg-modalism` | WITH GUIDANCE | free Q&A opens conceding echad "an open question" |
| `arg-eternal_generation` | NOT YET | free Q&A hands John 5:26 to the JW reading; Case, Plainly ends on Grudem/Ware |
| `arg-relations` | WITH GUIDANCE | both verdict boxes end on the limit + filioque parenthesis; "not a diagram" ×5 |
| `arg-nicene_creed` | WITH GUIDANCE | free tier ends on the filioque disclaimer; "genuinely open… baptism" not the essay's wording |
| `arg-proto-trinitarian` | NOT YET | hedges in free/plain tiers; Constantine concession in plain tier; verdict ends "reports rather than settles" |

## Fix queue by card (reviewers' reports, condensed)

### Reviewer: cards 1-4 (Fable). Counter misses ot_trinity (proof/prove 33×, hint(s) 15×, in hindsight 11×, suggestive 8×, honest 9×; Heiser uncounted).
Ratings: shema WITH GUIDANCE ("won't oversell echad/Elohim" ~8× incl free key points; Bauckham "itself debated" ×2; ends on McGrath limit box) · nt_trinity HAND IT OVER (accuracy + empty bench) · ot_trinity NOT YET (script coaches "it doesn't prove the Trinity"; free FAQ opens "It may well be"; Case Plainly ends on caveat) · jesus_as_god_nt WITH GUIDANCE ("grammar is debated" in free key pt 1 + Case Plainly (×4); "creed vocabulary came later" ×6; verdict box ends on pointer)
### shema
1 L42 key points 2-3 retracted ("this does not prove plurality in God"; "not proof of plurality in God") CUT both; PORT Research Line 4 L131 ("Paul takes them and gives one to the Father and one to Jesus") as key point
2 L41 CUT "The same word counts one flesh… not from echad."
3 L60 "we should be honest: that argument proves less than people think" + L62 "So we won't oversell the grammar" CUT from Case Plainly; keep L85; trim L111, L122 dups
4 L88, L135 "(widely influential, though the divine-identity category is itself debated)" CUT both
5 L153-154 box: limit above establishes; "arguably dominant but genuinely contested" → PORT essay FAQ ~L251 ("We judge the inside reading the better one: Kyrios is the Septuagint's rendering of the divine name"); name Wright beside McGrath (essay L158). ⚠ "arguably dominant" is an OWNER-PENDING ruling (PEW-13 item 3) — do not add or remove until ruled.
6 L153 "This argument does not prove that; it clears the charge against it" move ahead of creedal sentence
7 L83 "within 25 years" vs L66, L131 "twenty years"; essay "roughly two decades" align
### nt_trinity
1 L319 ends "not a proof no thoughtful person could read otherwise" clause swap so "most faithful reading of the data" last
2 bench empty: PORT Hurtado (essay ~L149) into Line 5, Fee (essay ~L157) into Line 4
### ot_trinity
1 L413 In conversation "It doesn't prove the Trinity on its own, but…" + explain "On their own none proves a plurality within God" CUT both
2 L373 FAQ CUT "It may well be."; MOVE Heiser deep (already L459); CUT "The honest verdict: … the readings are debated … not a standalone proof"; end on Gen 1:27 sentence
3 L370 CUT "(the identity of the 'me' is debated)", "this reads as suggestive in hindsight, not a proof…", "again, suggestive in hindsight", "(in its first sense… not by itself a second person)"
4 L410 CUT closing para "These are hints, remember…" so tier ends L408 "this ground and no other"
5 L378 MOVE/trim "honest thing up front" para
6 CUT L388 "None of this yet amounts to three persons."; L400 "Taken alone it settles nothing."; L406 "That shows the texts were suggestive, not by itself…" (keep once deep)
7 L419, L470 "genuinely debated" (essay ~L158 none): CUT L470; L419 end on "rhymes with Father, Son, and Spirit"
8 L433-439 Line 1 wholly limit fold into verdict; L461, L472 CUT "not a knockdown proof", "not yet the doctrine" tails
9 L481 "arguably latent" → PORT essay ~L166 ("you do not legislate against an interpretation no one holds"); also L481 "two powers… appears to predate Christianity" claims more than essay ~L166 → PORT
10 L427-428, L490-491 limit first, creedal last; keep L422 Justin/Nicaea fence
### jesus_as_god_nt
1 L543 "held carefully, since the grammar is debated, and never leaned on alone" + L555 "We hold those carefully… alone" CUT; keep L576 (Wallace, ends "the floor is firm"); trim L592
2 L576 CUT "It is contested." (second sentence after "we will not pretend the grammar is uncontested.")
3 Fee parenthesis ×2 (L579, L634) CUT L634
4 "vocabulary came later" ×6 (L571,575,579,583,636,646): keep L579 + verdict; CUT/trim L571 "Here honesty matters, and it cuts in our favour"
5 L646 limit above L645; CUT "The full verse-by-verse case lives on the Jesus tab" as last line
6 "A determined reader can propose another reading" ×3 (L544,582,645) keep verdict only; L546 orthonote stays
Accuracy not found in essays (citations to check): shema "over 960 times", "over 2,500 times", "plural of majesty", "heavenly council"; nt_trinity Didache 7.1 dating + "two centuries before Nicaea" (L247,275), allon v heteros (L252,297), ekeinos, "single extended sentence" (L255); ot_trinity "pre-incarnate appearing of the Son" (L417,448); jesus_as_god_nt "Jerusalem church of the 30s" (L579, essay "Aramaic-speaking Judean church"), Rev 3:14 arche FAQ (L546), "standard of the last judgment" (L543,559,601), "nine or ten authors" drops "perhaps", Bauckham named 5× without work (scholar-labels fence).

### Reviewer: cards 5-8 (Fable). Counter off: Leftow dissent uncounted on philosophical (L1027,1072,1109); Sanders missed on analogies (L1233); early_church names no modern scholar (real empty bench).
Ratings: holy_spirit NOT YET (cuts only; three caveats ×4-5 from free summary; both verdict boxes end on limit) · early_church_trinity NOT YET (two cuts from guidance; free timeline Justin "another God — uneven language" unanswered; no defender) · philosophical_trinity NOT YET (Leftow + "a live, unresolved debate" in free key points; three refrains; verdict title + last sentence caveats) · analogies HAND IT OVER (one relabel)
### holy_spirit
1 "no single verse" ×5 (L697 free,724,735,739,802): CUT L697 "No single verse says 'the Spirit is God' in so many words;" and L724 two sentences "The New Testament's language… praying to the Spirit."; keep L735
2 "no prayer to the Spirit" ×5 (L699,724,736,739,802): keep L736; L699 CUT "and worth conceding honestly"
3 "a bare list does not prove it (1 Tim 5:21)" ×4 (L696,716,732,792): L696 CUT "A bare list alone would not settle it… but"; keep L732
4 verdict boxes L738→739, L801→802: MOVE limit para ahead of "Two loads carried…"
5 L720 Case Plainly "though Basil himself avoided the bare formula that the Spirit is God… (Gregory, Letter 58)" CUT from plain; PORT essay L182 into deep L733
6 "honest" adverbs L699,726,732,735,736,755,792 CUT; L761 "Conceding a weak argument up front…" CUT (coaching)
### early_church_trinity
1 L854 free CUT "(though Justin could also call him 'another God' — uneven language)"
2 L904 para ends "(His language still wobbled…)": MOVE mid-para (essay L169)
3 L906 "though several who signed would soon waver… not secure until 381" keep once + PORT essay Ayres attribution ~L171; L952 CUT dup "controversial even among the orthodox, given its checkered history"
4 empty bench: PORT essay Hurtado sentence ~L149-151 ("The late Larry Hurtado…") into Research Line 1 L917
Accuracy, not in essay (citations to check): Ignatius "c. 107" + "within a decade of last NT writings" (L900); Magnesians 6:1, 13:1, Ephesians 7:2, 9:1 quotes; "Eusebius of Caesarea, initially sympathetic to Arius, signed" (L907); Athanasian Creed c.500 block (L909-910); Gnostic gospels Q (L857); "eternally begotten" given as 325/381 text (L908); "Only 2… refused to sign the condemnation of Arianism" (L854) vs essay all but two signed creed.
### philosophical_trinity
1 L1027 free CUT "Critics from inside the tradition (Brian Leftow) argue the stronger versions drift toward tritheism — a live, unresolved debate." (orthonote in same bullet STAYS) and CUT "— the one closest to the tritheism line" there (keep L1070)
2 "coherent (if costly and contested)" ×3 (L1028,1122,1140): CUT paren at L1028, L1122
3 "whether any model fully succeeds is debated" ×3 (L1030,1129,1141): CUT clause at L1030; keep L1129
4 L1141 box ends "…remains a real debate among serious Christians." MOVE limit first, end "This is what we hold to be true: … three persons, one God."
5 L1138 verdict title "Coherent — which is not the same as proven": retitle (AUTHORED) or reuse L1063 "mystery is not the same thing as nonsense"
6 L1109 ends "…is exactly what its critics press." MOVE so ends on "Every orthodox account holds one undivided divine essence…"
7 L1072 "a genuinely live debate on both sides" keep only this one
Accuracy not in essay: "no parallel in Greek philosophy… Platonists… explicitly unequal" (L1030,1131); John of Damascus 8th c (L1076); "many Eastern Orthodox theologians reject specifically modern social formulations" (L1070); "well over sixteen centuries" (L1049); Craig "three distinct centres of self-consciousness" (L1071). Orthodoxy route: statue/bronze picture L1045-1047, L1096 plain tier "The Trinity works the same way" without essay's strict-identity caveat (essay L146).
### analogies
1 L1297 "honest limit" label over positive sentence: relabel or MOVE above L1296 so ends on "the singular advantage of being true" (essay L208)
Keep heresy fences L1221,1233,1287. citations: "partialism… church spent its first four centuries condemning" (L1199, term modern).

### Reviewer: cards 9-11 (Fable)
Ratings: constantine_myth WITH GUIDANCE (bench 0v1 Ehrman unanswered; "concede freely" ×3; deathbed fact ×5 not in essay) · trinity_islam NOT YET (two cuts from guidance; free list names al-Ghazali reply + ends "This is a contested philosophical claim, not a proof" ×3) · trinity_jw WITH GUIDANCE (verdict ends on unanswered Holy Spirit limit; Greek jargon free tier; three citations not in essay)
### constantine_myth (essay early_church_trinity.html)
1 L1385 Ehrman bench: PORT essay L179 "Ehrman explicitly rejects the Constantine myth—he knows the devotion is early" (hostile witness)
2 L1384 "parallelomania": PORT essay L203 (Sandmel; "even a skeptic like Bart Ehrman has dismantled the pagan-copycat thesis at length"); essay L147 Hurtado "mutation" into L1382; essay L207 "no mainstream historian of any persuasion holds…"
3 "Concede freely… Constantine did convene Nicaea" L1376,1388,1451 + "Concede the second freely" L1349,1397: keep L1388; CUT L1397 list item
4 L1349 free CUT "— reached through real development and uneven early language —"
5 L1360 Case Plainly CUT "— even though the fight over that one word dragged on for decades afterward"
6 L1388, L1451 MOVE "The history does not by itself prove that; it removes the charge of invention" ahead of "We hold that it was…"; relabel L1451 "The honest limit"
Accuracy: "baptized only on his deathbed and… leaned toward the Arian side" (L1348,1351,1360,1381,1419; 2 free) not in essay, "deathbed" 0 hits library-wide; Mithras "not even a triad but a single figure" (L1383,1439) not in essay; "Around 318" (essay 318-320), Ignatius c.107 (essay 107-110).
### trinity_islam (essay trinity_islam.html)
Counter's REFRAIN ("premise contested rather than proven", L1558,1563,1626) is our verdict on the Muslim premise — KEEP.
1 HIGH L1502 item 5 free CUT from "The strongest reply, developed by al-Ghazali…" through "This is a contested philosophical claim, not a proof."; CUT that sentence at L1617; keep L1557
2 L1502 item 4 free MOVE "Run this structurally, never as a word-match… a Muslim who knows the terms will say so" to deep only (at L1549, L1606)
3 L1548 explain CUT "— Ash'ari, Maturidi and Athari alike —" and "(for Ibn Taymiyya, eternal in kind though uttered by God when He wills)"
4 L1536 Case Plainly CUT "The Christian claim is not that Islam has no answer, but that the Trinity gives the most coherent one."
5 L1564, L1627 ends "Clearing the caricature does not end the disagreement…" MOVE above L1563 so ends "…vindicated by resurrection"
6 optional PORT essay L167 Bauckham
Keep: "a shared word, not a shared doctrine"; "an eternal attribute is not a divine person"; "Nor does the Christian call a creature God…"
Accuracy: essay lacks Mihna, kalam/kalima, Ibn Taymiyya, Athari/Maturidi, Al-Wadud, eternal-love argument, al-Ghazali reply (in islam-eternalword.html, islam-tawhid.html L165,177); research links L1609, L1620 point to trinity_islam.html → retarget; "ahad… unique in sense of incomparable" (L1552,1593), "an inference the Qur'an never states" (×5) not in essay (Surah 112); "never called Jesus walad Allah" (L1520) usage summary.
### trinity_jw (essay trinity_jw.html)
1 L1732, L1795 limit after verdict drops answer: PORT essay L223 "— the Spirit the New Testament speaks of as a person who can be grieved (Ephesians 4:30), lied to (Acts 5:3–4), and who speaks and sends (Acts 13:2), not an impersonal force —", MOVE above L1731 so ends "the Word is Creator, not creature."
2 L1677 item 2, L1678 free "anarthrous predicate nominative" ×2; "walk through the Greek together" contradicts L1709: PORT L1697 plain wording
3 L1717 script MOVE in L1709 doorstep question ("Why does Jesus accept being called 'my God'…")
4 L1763 CUT "he should be answered, not cited as conceding the orthodox point"
5 L1718 MOVE Colwell parenthesis ahead of Harner sentence
Accuracy: Wallace quote "The construction the evangelist chose… most concise way" (L1719) 0 hits; "F.F. Bruce likewise firmly rejected" (L1722,1761) 0 hits; "the only major Bible translation in the world" (L1680 free, L1761) 0 hits; Mantey 1974 in john11.html L180 fn13; Justin/Origen (L1729) from early_church_trinity.html. Route: L1727 "most modern interpreters… doubt" Prov 8 pre-incarnate person (Catholic/Orthodox read christologically).

### Reviewer: cards 12-14 (Fable)
Ratings: trinity_mormons WITH GUIDANCE (LDS-contest-label caveat ×6; free summary parenthesis; deep verdict ends on caveat) · modalism WITH GUIDANCE (close to hand over; free Q&A opens conceding echad "open question") · eternal_generation NOT YET (free Q&A volunteers JW/Unitarian reading of John 5:26; Case Plainly ends on Grudem/Ware caveat section; deep verdict ends "article of faith… not apologetic leverage")
### trinity_mormons
1 L1844 CUT "(Critics call the result henotheism; many Latter-day Saints contest the label, …)" (recurs L1895,1912,1921,1975; keep L1921)
2 L1895 script CUT "— which critics call henotheism rather than monotheism (a characterization LDS thinkers dispute)"
3 L1911-12 MOVE L1912 para above L1911 so ends on "a different account of God, and so a different Jesus"
4 L1975 box: limit first, "What it establishes" last (file-wide box pattern)
5 L1965 CUT "LDS thinkers harmonize this, so" (keep L1905)
6 L1848, L1963 CUT "the referent is debated" (essay L184 has no "debated")
7 L1902 leave
Accuracy: card "directly contradicts" vs essay "live conversation" (L204/210) → argument lens; not in essay: neuter hen/heis John 10:30 (L1848,1943), 2 Nephi 31:21 (L1904,1909,1965), "never canonized… later prophets taught" (L1897); citations: "(the Church's own wording)" one in purpose; "April 1844".
### modalism
1 L2028 CUT "— the ordinary numeral, which leaves God's inner complexity an open question. Even if we read it as absolute singularity," start at "Oneness of nature does not require oneness of person."
2 L2033 Case Plainly names David Bernard (opponent) LOW; optional CUT name
3 L2093 CUT duplicate "It does not dissolve the mystery." keep box L2156 + fence
Accuracy: Hippolytus Against Noetus, Origen Dialogue w Heraclides (L2025) not in essay; L2080 "By the third century, modalism had been condemned across the church" stronger than essay L146 → PORT L146; "emerging in 1913" vs essay L150 "around 1913–1916".
### eternal_generation
1 L2213 CUT "Taken by itself, John 5:26 can be read of the Son's mission…no single proof-text settles it." and "(Psalm 2:7 is, read plainly, the King's enthronement, and Proverbs 8:22 was Arius's own proof text; neither carries the case.)" (kept deep L2296-98)
2 L2244-2246 Case Plainly "One honest note before the deep dive" MOVE out (dup of Research Line 5 L2320); keep creedal sentence "the Son is coequal, coeternal…in no way inferior"
3 L2267 + L2330 box end on "Nor is it a piece of apologetic leverage…article of faith" — MOVE L2267 above L2266; reorder box
4 L2211 CUT "It marks the boundaries of what we know — not a complete description of the infinite divine inner life."
5 "like every analogy it breaks" ×4 (L2210,2234,2260,2287) keep L2234 + L2260, CUT parenthesis L2287
6 L2255 Psalm 2:7 para ends on limit; reorder or CUT (essay lacks the verse)
7 bench 0 modern defenders: PORT essay L195 (Ayres; Sanders The Triune God; Retrieving Eternal Generation)
Accuracy: not in essay: Psalm 2:7 + Origen "eternal today" L2255; Prov 8:22 "Arius's own proof text"; immutability Mal 3:6/James 1:17 (L2253-54,2264); "the greatest theologians have said so plainly" vs essay "the wisest defenders have always said so". Orthodoxy: L2256 Son "aseity" (essay L171 Craig objection) route. Athanasius 1.28 in fathers/athanasius-arians-discourse-1.html L205. Grudem/Ware Nov 2016 essay L187-191; Grudem 2020 edition L179.

### Reviewer: cards 15-17 (Fable). Counter blind on relations (Tuggy, Cartwright dissent uncounted; Emery, Vidu, Harrison uncounted). proto plain-tier Ehrman scored hostile witness but used as objector (L2697).
Ratings: relations WITH GUIDANCE (verdict boxes end on limit + filioque parenthesis; "not a diagram that dispels the mystery" ×5) · nicene_creed WITH GUIDANCE (free tier ends on filioque disclaimer; "genuinely open… baptism" not essay wording) · proto-trinitarian NOT YET (hedges/concessions in free+plain tiers; verdict ends "reports rather than settles")
### relations
1 L2416, L2479 verdict closes on "nor a proof that would compel a skeptic…" + filioque paren: MOVE limit above so ends on "'God is love' was true before there was anything else to love"
2 filioque "reports rather than adjudicates" ×3 (L2413,2416,2479): keep L2413, CUT the two parens
3 "rules for speech, not a diagram that dispels the mystery" ×5 (L2380,2403,2413,2416,2479): keep free + L2413; CUT L2403 clause + one verdict copy
4 L2469 LOW optional move
5 L2411 CUT "We take the objection at full strength."
### nicene_creed
1 L2531 MOVE filioque Q above homoousios Q so free tier ends "biblical in substance and technical only in form"
2 L2529,2557,2620 "leaves genuinely open questions — the filioque, baptism, church order — genuinely open" not essay; PORT essay L168 "Nor does the creed settle every later dispute… It draws the boundary lines of the faith, not every line within them." (creed confesses "one baptism")
3 "Takes no side" ×4 (L2531,2544,2554,2611); CUT Case Plainly "Apologia Daily takes no side on it — the deep dive simply lays out the honest history of both positions"
4 L2528 CUT iota aside from free tier ("A single Greek iota… unlike the Father)")
5 L2618 box title CUT "Not a proof —"
6 L2550 CUT "and honesty requires saying why it was contested even among the orthodox"
### proto-trinitarian
1 "much-discussed reading" ×4 (L2665 free, L2677 plain, L2709, L2750): CUT L2665, L2677
2 L2693 plain "even if the near-unanimity owed something to the emperor's pressure for unity" → MOVE to L2721 as port of essay L172 incl "The point here is only that the deity they affirmed was not the emperor's to invent"
3 L2685 plain ends "the church did not define the Spirit's full deity until later": PORT L2715 ending "The full deity of the Spirit is a conclusion the church rightly drew — and Paul's letters are where much of the evidence already sits."
4 L2695-97 plain "The reply, and the honest concession": retitle (AUTHORED) + CUT "Yes, the conceptual apparatus… states the doctrine whole"
5 L2729, L2786 verdict ends "reports rather than settles": MOVE fence para above so creedal sentence last
6 L2724 Bauckham "influential but contested", Dunn/McGrath, "Either way": PORT essay L180 "The high-devotion datum is firm; the sharpest framing of it is disputed,"
7 L2741, L2753 Research Lines 1,2 end on limit: MOVE above list; "does not prove it true" ×3 (L2728,2741,2785) CUT L2741
8 coordination caution ×3 (L2681,2712,2753): CUT L2681 "A caution keeps this honest — mere coordination in a list does not by itself prove equal deity."
9 "honest" ~10×: CUT from headings L2695, L2711, L2714
Accuracy: relations L2387, L2425 "the Son a little less eternal, the Spirit a little less in power" called tritheism (= subordinationism?) → orthodoxy; L2407 Gregory Orations "(380)" vs essay "in the 380s". proto L2706 "A century ago the history-of-religions school argued…" not in essay. Citations to check: Vidu "finest achievements"; Augustine 5.6, 5.12, 1.7; Harrison; Behr paraphrase; Gregory quote; Tertullian c. 210.


## What was fixed 2026-12-08 (TPEW-1, the whole fix queue in one batch)

All seventeen cards in one pass. Five read-only planners (one per card group) read card + paired essay in full and proposed
exact-match CUT > MOVE > PORT edits; a script asserted each OLD string once and each PORT verbatim in its essay; then three gate
rounds, every lens a read-only Opus Explore agent, `ev-s6.html` md5 checked before and after each round (unchanged by every
reviewer).

| Round | Edits | Lenses | Result |
|---|---|---|---|
| 1 | ~217 planner edits | citations, argument, orthodoxy, neutrality, pastor (cards 1–9 and 10–17 split) | 0 HERESY; orthodoxy DRIFT on `ot_trinity` (cuts left Gen 1:26, Proverbs 8 and the "two powers" texts stated more strongly than the essay allows) and on `eternal_generation` (the sun/radiance analogy fence cut); citations + neutrality blocks on the `ot_trinity` FAQ and the `trinity_islam` free tier; ~25 smaller requests |
| 2 | 21 merged fixes (fences restored or ported from the essays) | same five, whole tab | 0 HERESY; argument + neutrality NOT PASS on two strings I had authored for `trinity_islam` ("the Trinity gives the most coherent answer" without the essay's "not that Islam has no answer"; a Line 5 label reading the reply as defeated) and a shortened `ot_trinity` Line 2 port that promised more than it delivered |
| 3 | 6 fixes (essay sentence verbatim, or the OLD wording restored) | same five, narrow | all five PASS; orthodoxy CLEAN; 0 HERESY / 0 DRIFT / 0 BREAK / 0 WEAK |

| Measure | Before | After | How measured |
|---|---|---|---|
| HAND IT OVER / WITH GUIDANCE / NOT YET | 2 / 8 / 7 | **3 / 14 / 0** | pastor lens, rounds 1–3 |
| Named defence v named dissent (+ hostile witness) | 50 v 13 (+4) | 58 v 12 (+6) | `node tools/check-scholar-balance.mjs ev-s6.html` |
| Plain-tier dissent | — | 0 | same |
| Hedges | — | 28 (0.4/1k words) | same |
| Units flagged by the counter | 3 | 1 (`trinity_islam` REFRAIN: our verdict on the Muslim premise, said in the Deep Dive and in Line 5; kept) | same |

Registry: Lewis Ayres and Fred Sanders added to `tools/scholar-balance.json`; Ehrman recorded as a witness on `constantine_myth`
(he argues against the Constantine myth there).

**The de-hedging failure mode, again, and caught in round 1:** cutting the "taken alone it settles nothing" and "poetic
personification" fences from `ot_trinity`'s free tier left Gen 1:26 and Proverbs 8 standing as proofs — orthodoxy rated it DRIFT.
The fix was the essay's own fences, ported. **The port rule, again, in round 2:** both NOT PASS findings were strings I had
written; the essay sentence verbatim cleared them.

**Mirrors.** MK: 220 edits ported by four read-only workers, applied by script, then two read-only Opus mirror reviewers (cards
1–9, 10–17): both PASS, 0 blocking; three polish items applied (feminine agreement on the Gen 1:26 "chorus" sentence ×2; a dropped
negative particle ×2; the relations "Father, Son and Spirit who give, receive and indwell" made plural ×2, removing a faint
singular-subject reading). ES: 110 edits ported where the Spanish carries the passage (~34 skips where it has no counterpart, mostly the missing Research sections — the accepted structural lag); one read-only Opus mirror reviewer replayed every edit on HEAD (byte-identical) and checked every skip: NOT PASS on one non-genuine skip (`philosophical_trinity` free tier still said the doctrine is "lógicamente coherente", the claim the English withdrew), fixed with its own wording to match the English, plus two should-fix items. Older Spanish lag it found is logged in TPEW-1.

Declined on record: the pastor lens's round-1 request to cut the `shema` echad refrain conflicted with orthodoxy and argument (who
wanted the echad fences kept) — the summary copy stays.

## What was fixed 2026-12-08 (TPEW-2 batch 1: shema, nt_trinity, ot_trinity essays + study pages)

| File | Pastor lens | Main change |
|---|---|---|
| `library/shema.html` | HAND IT OVER | repeated concessions cut; scholarship paragraph ends on the FAQ-3 verdict; conclusion in card order |
| `ev-m-shema.html` | HAND IT OVER | memorised layer de-hedged; limit boxes end forward; "Where the argument really stands" ends on our verdict |
| `library/nt_trinity.html` | WITH A WORD OF GUIDANCE | 1 Cor 8:6 answer ported whole from `paul-divinity.html:178`; conclusion ends on "Either way, the councils…" |
| `ev-m-nt_trinity.html` | WITH A WORD OF GUIDANCE | short ports end on the FAQ-3 verdict or the anti-modalist "shared by Father and Son"; first citations + neutrality pass |
| `library/ot_trinity.html` | HAND IT OVER | "should stop" repeats cut; "Further texts" corrected; FAQ 2 opens "No." |
| `ev-m-ot_trinity.html` | HAND IT OVER | Gen 1:26 "carries no weight" restored in the graded model; duplicate cut |

Two rounds, five read-only Opus lenses each; round 1 0 HERESY / 0 BREAK, one DRIFT (the Gen 1:26 fence lost from a graded model answer — the TPEW-1 failure shape again, caught by orthodoxy, argument and neutrality together); round 2 all PASS. Leftovers: `docs/content-backlog.md` TPEW-2.

⚠ **The lesson, again:** a cut that removes the site's own "no" from a model answer leaves the scholar's warning standing in *his* voice, not ours. Before cutting a sentence that says "no" to a proof-text, check the reply still says it once in our voice.

## What was fixed 2026-12-08 (TPEW-2 batch 2: holy_spirit, philosophical_trinity, early_church_trinity essays + study pages)

| File | Pastor lens | Main change |
|---|---|---|
| `library/holy_spirit.html` | HAND IT OVER | "honest/candid/conceding" self-labels cut; the limit stated once, ending on Gregory's answer |
| `ev-m-holy_spirit.html` | WITH A WORD OF GUIDANCE | "Concede … cleanly" becomes the card's "It is true:"; fairness box cut; quiz hint now the certified "the full deity of the Spirit is a conclusion the church rightly drew from the convergence of the evidence (381)" |
| `library/philosophical_trinity.html` | WITH A WORD OF GUIDANCE | FAQ 2 fence moved beside the Social model; FAQ 3, Honest-State paragraph and conclusion end on the verdict |
| `ev-m-philosophical_trinity.html` | WITH A WORD OF GUIDANCE | free summary carries the whole ev-s6 tritheism fence; repeated "genuinely contested" endings cut; "Honest limit" → "The limit" |
| `library/early_church_trinity.html` | WITH A WORD OF GUIDANCE | McGrath's 1 Cor 8:6 reading answered by the certified nt_trinity sentences; the paragraph ends on our reading; FAQ "some bore the scars" |
| `ev-m-early_church_trinity.html` | WITH A WORD OF GUIDANCE | Constantine line now the card's "convened … pressed for unity, but he did not write the doctrine"; two limit boxes and the fairness box cut |

Two rounds, five read-only Opus lenses each; round 1 0 HERESY / 0 DRIFT, one BREAK (neutrality); round 2 all PASS. Leftovers: `docs/content-backlog.md` TPEW-2 items (8)–(12).

⚠ **The lesson:** half a port is not a port. The study page's free summary took only the first half of the ev-s6 orthonote ("not three gods, and not three independent, separable beings") and dropped its second half ("Every orthodox account holds one undivided divine essence; critics warn the stronger social versions drift toward tritheism"). Read alone, that turned a fence into a warm description of the Social model in our own voice. Port a fence whole, or not at all.

## What was fixed 2026-12-08 (TPEW-2 batch 3: analogies, trinity_islam, trinity_jw essays + study pages)

| File | Pastor lens | Main change |
|---|---|---|
| `library/analogies.html` | HAND IT OVER | unchanged (read in full by every lens; not re-stamped) |
| `ev-m-analogies.html` | HAND IT OVER | "Honest limit" labels become "Unique, not incoherent:" (ev-s6) and "One caveat for the chemists:" (essay); fairness box cut |
| `library/trinity_jw.html` | HAND IT OVER | "honest/candid" labels cut; BeDuhn answered in the same paragraph by the certified ev-s6 reply (the prologue places the Word on the Creator's side, 1:3) |
| `ev-m-trinity_jw.html` | HAND IT OVER | Colwell limit stated first and briefly, Harner and Wallace after it; 1:18 "the case in point", not the identical construction; the Spirit clause (Eph 4:30, Acts 5:3–4, Acts 13:2) in the verdict box and card 3 |
| `library/trinity_islam.html` | HAND IT OVER | h2 "The Reply"; self-labelling cuts; FAQ 3 ends on the bounded verdict (visible + JSON-LD) |
| `ev-m-trinity_islam.html` | WITH A WORD OF GUIDANCE | free summary is the ev-s6 port; key-move box ends on the sweeping-form claim, its Ash'ari scope sentence restored; concession openers and fairness box cut; card 7 "conceded is the category, not the conclusion" |

Two rounds, five read-only Opus lenses each; round 1 0 HERESY / 0 DRIFT / 0 BREAK; round 2 all PASS. Leftovers: `docs/content-backlog.md` TPEW-2 items (13)–(20).

⚠ **The lesson:** a scope sentence is a fence, not a hedge. Round 1 cut "Note the scope honestly: this bites against mainstream Ash'ari Sunnism … the Mu'tazila denied the uncreated Word …" as a caveat; argument and orthodoxy both asked for it back, because without it "take away the sweeping form of the objection" read as a claim about Islam as a whole. Cut the self-praise ("honestly"), keep the scope.

## What was fixed 2026-12-08 (TPEW-2 batch 4: trinity_mormons, modalism, eternal_generation essays + study pages)

| File | Pastor lens | Main change |
|---|---|---|
| `library/trinity_mormons.html` | HAND IT OVER | narrative-scenes reply opens on the certified "The scenes prove distinction…"; "honest" labels cut; conclusion keeps its scope, loses the repeated "live conversation" |
| `ev-m-trinity_mormons.html` | HAND IT OVER | free summary is the ev-s6 port (the "in effect tritheism" label goes with its fence); fairness box, Tuggy social-models concession and four "Honest limit" labels cut |
| `library/modalism.html` | HAND IT OVER | 17:24 limit moved before the 17:5 answer (no words changed); repeated mystery concession and FAQ opener cut |
| `ev-m-modalism.html` | HAND IT OVER | the "not the further puzzle" scope said once, before the verdict; mystery room and fairness box cut; flashcard 3 ends on the verdict |
| `library/eternal_generation.html` | HAND IT OVER | "honest/full strength" openers cut; "reports rather than adjudicates" once, at "takes no side" and FAQ 3 |
| `ev-m-eternal_generation.html` | WITH A WORD OF GUIDANCE | radiance fence kept, its mystery repeat cut; the EFS sentence cut from answers to a Jehovah's Witness; fairness box cut |

One round, five read-only Opus lenses; 0 HERESY / 0 DRIFT / 0 BREAK / 0 NOT YET; no fix pass. Leftovers: `docs/content-backlog.md` TPEW-2 items (21)–(28).

⭐ **Why one round was enough:** every addendum-5 lesson was in the planner brief (scope sentences are fences; renaming a label is not reducing a drumbeat; port a fence whole), the plans authored nothing but card labels and two capitals, and every cut came with the line where its claim still stands. The pastor lens's remaining guidance is all pre-existing text the batch did not touch.

## What was fixed 2026-12-08 (TPEW-2 batch 5: relations, proto-trinitarian essays + study pages; TPEW-2 COMPLETE)

| File | Pastor lens | Main change |
|---|---|---|
| `library/relations.html` | HAND IT OVER | Self-praise frames cut from the Tuggy/Cartwright reply; the concession itself kept. Duplicate filioque clause cut; "not ours to adjudicate" and fn 17 kept. |
| `ev-m-relations.html` | HAND IT OVER | P2 filioque box cut whole; neutrality kept at the glossary, accordion 6 and PROPS. Fairness box cut. Flashcard 10 ends on the certified "So the charge of incoherence does not succeed…". |
| `library/proto-trinitarian.html` | WITH A WORD OF GUIDANCE | Five self-praise labels cut. The out-of-scope coherence clause cut from the Ehrman reply. Ends on the confession, with the limit said once just above. |
| `ev-m-proto-trinitarian.html` | WITH A WORD OF GUIDANCE | Free summary ends on ev-s6:2648. Limit boxes end on ported reasons. Fairness box and the unseen model's critic list cut. Drill 3 no longer coaches "contested" or a closing doubt. |

Two rounds, five read-only Opus lenses.

- **Round 1:** 0 HERESY / 0 DRIFT / 0 BREAK / 0 NOT YET caused by the diff.
- **Fix pass** (three strings, all restores or same-page ports):
  - Flashcard 10 got back the true half of the Ehrman concession.
  - Drill 3 "on a reading that is influential though contested" became "on N. T. Wright's reading".
  - The relations P2 room got back HEAD's Plantinga sentence.
- **Round 2** on those strings: all five lenses pass.

Leftovers: `docs/content-backlog.md` TPEW-2 items (29)–(41).

⭐ **Lesson: cutting a concession-opener can take the true half of the concession with it.** The planned cut covered the whole of "Concede first: the apparatus is later than Paul, [coherence is debated], and no single verse states it whole". The coherence clause did have to go. The vocabulary grant did not, and the argument and pastor lenses both asked for it back. Cut the label and the out-of-scope clause; keep the grant that the reply answers.
