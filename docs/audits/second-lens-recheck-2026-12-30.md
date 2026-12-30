# Second-lens re-check of eight older book mines — 2026-12-30

> **STATUS UPDATE — 2026-12-30 (same day): the P1 rows are worked.** SL2-1…7, 10, 12–16, 18–20 are **DONE**, and SL2-9 and SL2-17 are done in part. The fixes went through three gate rounds with read-only agents (round 1: citations, argument, orthodoxy, neutrality, pastor; rounds 2–3: confirmation), synced to the Spanish and Macedonian mirrors, and closed with 0 HERESY, orthodoxy CLEAN, and argument + neutrality STAMPABLE. **Still OPEN:** SL2-8 (*Kyrios* — owner check), SL2-11 (priestly forgiveness — researched, wording needs its own gate round), SL2-9(f), SL2-17(c)–(f) (need the book page), all P2–P4 rows (SL2-21…35), and two rows the gates generated: **SL2-36** (Bauckham revised the "one exception which proves the rule" view in 2023 — `worship-of-jesus.html` still cites it as current) and **SL2-37** (pre-existing leftovers, scope frozen). The tables below are the findings as logged, not a live to-do list; `docs/content-backlog.md` is the live status.

**What this is.** The per-mine standard added on 2026-11-09 (CLAUDE.md → "THE PER-MINE STANDARD") requires two
independent read-only passes on every mine: an **error-hunter** ("where are we WRONG or WEAKER?") and an
**argument-upgrade** pass ("where does the source make our existing argument BETTER?"). Eight book mines predate
that standard and had only the single confirming pass of the reader who wrote the note. The owner asked
(2026-12-30) for the new checks to be run on all eight. Barnett (mined 2026-11-21) already had both passes and is
not included; Craig's *On Guard* is excluded because its note is a partial read (it needs a real re-mine, not a
second lens).

| Book | Note |
|---|---|
| Bird, *Jesus is the Christ* | `docs/book-research/jesus-is-the-christ.md` |
| Del Rosario, *Did Jesus Really Say He Was God?* | `docs/book-research/did-jesus-really-say-he-was-god.md` |
| Rydelnik, *The Messianic Hope* | `docs/book-research/messianic-hope-rydelnik.md` |
| Wright, *The Resurrection of the Son of God* | `docs/book-research/resurrection-son-of-god-wright.md` |
| McLaughlin, *Confronting Jesus* | `docs/book-research/confronting-jesus.md` |
| Bird, Evans, Gathercole, Hill, Tilling, *How God Became Jesus* | `docs/book-research/how-god-became-jesus.md` |
| Bauckham, *Jesus and the God of Israel* | `docs/book-research/jesus-and-the-god-of-israel.md` |
| Bowman & Komoszewski, *Putting Jesus in His Place* | `docs/book-research/putting-jesus-in-his-place.md` |

## How it was run (so the result can be weighed)

- **16 read-only `Explore` agents**, two per book, run in parallel on a clean worktree of `origin/main` at
  `5d3d3bac`. Error-hunter on **Sonnet**; argument-upgrade on **Fable** (cross-family; the notes were written on
  Opus). `git status` on the worktree was clean after all 16 finished: **nothing was changed.**
- **The books themselves were not re-read.** Each agent worked from the note's chapter map / leads as "what the book
  says", and was told to **ignore the note's own verdicts and "already covered" claims** and judge the live site
  itself. Findings that depend on the book's exact wording are marked **(needs the book page)**.
- Each error-hunter also ran the currency scan and skeptic red-team; each upgrade pass also ran the objection
  register and triangulation against the other research-note INDEXes.
- **Spot-check by the main session:** every quoted problem phrase behind the P1 rows below was grepped on the live
  worktree and confirmed present (2026-12-30), and the two footnote cross-references were checked against the
  footnote list. Three apparent hits were ruled out as legitimate contexts (`daily-quiz.html` "Christian scribes" is
  a wrong-answer distractor; `ev-m-hist_jesus.html` uses it in a skeptic's voice; `ev-m-sceptics.html` "rather than
  recant" is reporting Hegesippus as legendary).
- ⚠ **Claims from an agent's own knowledge are NOT verified** — Chariton's date (Persius / Tilg 2010), m. Sanhedrin
  7:5, the priestly-absolution point (Johansson, *JSNT* 2011), Endsjø 2009, Gabriel's Revelation, the Culver 1964
  attribution, Hurtado's review of Ehrman. Each such row says "verify" and needs `apologia-citations` before any edit.
- ⚠ **Macedonian / Spanish mirrors were checked only for a few findings.** Every fix to an `ev-s*` or `library/*`
  surface owes its mirror in the same commit (standing rule).

## Headline

**The single confirming pass missed real errors on every one of the eight books.** The rows the old mines shipped
are all live and mostly hold up; what the second lens found is mostly **drift** — a certified essay was corrected,
and a compressed surface (daily argument, tab card, mastery page, brief, answer page, pocket card) kept the old
wording. Three findings were each reached independently by three or four agents working on different books:

1. **The "Enoch exception" is denied on surfaces that siblings concede** (SL2-1). `daily-args.json` tells readers
   "no other figure satisfies even two", and `ev-m-hands.html` credits Bauckham with the *opposite* of what he
   argues — on a graded model answer.
2. **John 8:58 is tied flatly to Exodus 3:14** on cards, answers, the mastery page and the daily feed (SL2-2),
   while the certified `titles.html` and `jesus-is-yahweh.html` call that the weaker, contested tie.
3. **Ehrman is misstated in five places** (SL2-9) — including a live-AI brief that pins Bousset's Hellenistic
   "Kyrios cults" thesis on him, and a heading saying his Christology "grew, it did not erupt" (he stresses that
   it was early).

Two of the old notes' own "clean" verdicts were wrong: Rydelnik's note said the site never uses Genesis 3:15 for
the virgin birth (the `ev-s3` card does, SL2-21); the Wright note recorded an illustration on `appearances.html`
that is not on the live page.

**Rows logged: SL2-1 … SL2-35** in `docs/content-backlog.md` (20 P1, 8 P2, 6 P3, 1 P4 — counted from the rows as
written, 2026-12-30). Per the per-mine standard, **nothing has been fixed**: the rows await the owner's go-ahead.

---

## Findings by book

Tags: [②] error in ours · [③] weaker in ours · [④] missing · [⑤] hazard — ours is better (do not change). Each
finding names the backlog row that carries it. EH = error-hunter, UP = argument-upgrade.

### Bird, *Jesus is the Christ*

- [②] `daily-args.json:894` says 4Q521 lists "the very list Jesus gives John" — it lacks the lame, lepers and deaf (EH). → SL2-4
- [②] "nothing in their tradition" / "contrary to its entire tradition" / "rising from the dead as the sign of the Messiah" on `crucified-messiah`, `disciplesbelief`, `ev-s2`, `ev-s3`, `ev-m-crucified-messiah`, the `why-a-crucified-messiah` brief, `daily-args` — the messiah essay was narrowed on 2026-10-17, its twin was not (EH + UP). → SL2-3
- [②] `ev-s3.html:4407,4421` "the signs Isaiah tied to the anointed one" — Isaiah does not tie lame/lepers/deaf/dead to him (EH). → SL2-4
- [②] `ev-s3.html:668` Thomas "falls before him" — John 20 records no falling; the HARR-13 fix reached another card only (EH). → SL2-12
- [③] 4Q521 compressions drop the essay's "on the majority reading God performs the deeds" (essay FAQ, answer meta, mastery `ARG_PREMISES` + graded check, brief, daily-args) (EH). → SL2-4
- [③] `ev-s3.html:4378` "The pairing is there before Jesus" — antecedent cut (EH). → SL2-4
- [③] John 8:58 led by Exodus 3:14 on `ev-s3`, answers, daily-args (EH). → SL2-2
- [③] "Many men in that century were hailed as kings, and their causes died with them" — Bird's narrower datum (only Jesus and bar Kosiba hailed *Messiah*, AD 30–132) serves the argument better, and ours sits next to a `known-traps.md` ban (UP; needs the book page). → SL2-28
- [③] The "Messiah was a dangerous word" premise rests on John 6:15 alone; Josephus *J.W.* 6.312–13, Tacitus *Hist.* 5.13, Suetonius *Vesp.* 4.5 are unused site-wide (UP). → SL2-28
- [③] "Resurrection alone would not make a Messiah" rests on Bird alone; Wright *RSG* (already in our notes) is the second witness (UP). → SL2-28
- [③] `titles.html:191` (Rowe on Luke 2:11) never concedes Pss. Sol. 17.32 "the Lord Messiah" of a human king (UP). → SL2-28
- [③] Crucified-messiah card and brief lack the resurrection-is-not-messiahship step; `ev-s3.html:4421` drops "on Mark's account"; "credential" outruns the essay; anonymous "prophet of the kingdom" objection; John 10:24 unused (EH + UP). → SL2-28
- [④] "Jesus called Peter 'Satan' because he rejected the title" (Mark 8:29–33) is unanswered (EH; needs the book page). → SL2-28
- [④] "Elijah must come first / the hidden Messiah" (Justin *Dial.* 8.4, 49.1) is unanswered (UP). → SL2-28
- [②?] `messianic-prophecy.html:252` *TynBul* 43.1 pages "155–70" vs the note's "155–69" (UP; verify). → SL2-26
- [⑤] Do not port: Son of Man via 1 Enoch / 4 Ezra 13 (skirts `daniel7-figure-is-divine`); Christ titular nearly everywhere; Matt 16:18 rock reading (papacy); church as true Israel.

### Del Rosario, *Did Jesus Really Say He Was God?*

- [②] `answers/_data.json:278` Pilate *and Caiaphas* "confirmed epigraphically, right down to their titles and offices" — the ossuary has no title; `archaeology.html:161` hedges the identification. Also `daily-args.json:476–478` (EH + UP). → SL2-14
- [②] `daily-args.json:307` "three attempts to stone him" — two (John 8:59; 10:31) (EH + UP). → SL2-10
- [②] `ev-s3.html:666,754` a messianic claim "was not a crime. It tore no robes" vs certified `titles.html:143` "does not appear, on its own, to have counted" (EH). → SL2-10
- [②] `ev-s3.html:685` "Under oath before the high priest (Mark 14:61–64)" — the adjuration is Matthew 26:63 (UP). → SL2-10
- [②] `ev-s3.html:681,728` "the textbook definition of blasphemy" — the textbook (Mishnaic) definition is pronouncing the Name (EH; verify). → SL2-10
- [②?] "the priestly system could pronounce God's forgiveness" on `jesus_claims.html:153`, `ev-m-jesus_claims`, `ev-s3:679,715` — no source for priestly absolution; concedes more than needed (EH; verify). → SL2-11
- [③] `ev-m-jesus_claims.html` graded rubric / syllogism P2 rests on John's stones and the trial; the flashcard at :1033 already has the better Mark 2:7 + 14:63 form (EH + UP). → SL2-29
- [③] Compressed surfaces drop the essay's "if the trial saying is secure" condition (answer, daily-args, `ev-s3:666`) (EH). → SL2-29
- [③] The "a transmission route need not be sympathetic" premise lists only sympathetic routes (UP). → SL2-29
- [③] The Mark 2:9–12 healing-vindicates-the-claim plank sits on three compressed surfaces but not in the essay (UP). → SL2-29
- [③] Bock's "why blasphemy" sentence lives only on `titles.html`; port to `jesus_claims` (UP). → SL2-29
- [③] `ev-m-jesus_claims.html:552–557` the objector argues our side; rewrite as a real steelman (EH). → SL2-29
- [③] `pocket-cards` "The formal charge at his trial was blasphemy" — the council's verdict; the charge before Pilate was kingship (UP). → SL2-10
- [④] The prophet-announcing-pardon reply to Mark 2:5 (divine passive; Nathan, 2 Sam 12:13; Matt 9:8; John 20:23) is unanswered on all six surfaces (EH + UP). → SL2-29
- [④] The legal-definition objection to the trial (m. Sanh. 7:5; night trial) is unanswered (EH + UP; verify). → SL2-29
- [④] Other enthroned figures (1 Enoch, *Exagoge*, Matt 19:28, 1 Cor 6:2–3) are not met at `jesus_claims.html:175` (EH). → SL2-29
- [④] "You will see *the Son of Man*" is third person — two sentences owed at the trial (EH). → SL2-29
- [⑤] Do not import: "no parallel at all" for third-party forgiveness (we weigh 4Q242); demons/disease/death as deity planks; the Similitudes as fixed pre-Christian background; higher trial confidence; "share God's throne" unfenced; the −4…+4 scale; Nicodemus as a route. The `ev-s3` "final judge … a role Scripture reserves for God" line (687, 766, 1581, 1647) is the book's overclaim already on our card — check against Matt 19:28. → SL2-29

### Rydelnik, *The Messianic Hope*

- [②] `ev-s3.html:897` "Critics could argue that Christian scribes might have altered the Hebrew text" — the Masoretic text was copied by Jewish scribes (+ `ev-s3.es.html:893`, `ev-s3.mk.html:897`) (EH). → SL2-6
- [②] `daily-args.json:319,322` Psalm 22 "the manner of his death … pierced hands and feet, written a millennium before Roman crucifixion" — the framing the essay retired and the card dropped (PEW-11). Also check `speed-round.html` and `api/push.js` (EH). → SL2-5
- [②] *Betulah* as "the more precise word" in our own voice on `messianic-prophecy.html:157`, the brief (:1668), `ev-m-virginbirth`, `prophecy.html` fn, `pocket-cards`, `daily-quiz.html:549` — contradicts certified `virginbirth.html:153` (the 2026-11-01 Wenham fix never propagated) (EH + UP). → SL2-20
- [②/③] `ev-s3.html:2711` Genesis 3:15 "traditionally read as a hint at a birth without a human father" (+ ES/MK) — no certified essay makes it, and even this maximalist rejects it (Gen 16:10) (EH + UP). → SL2-21
- [②?] `typology.html:256`, `nt-use-of-ot.html:221` credit the four-category scheme to France and Blomberg; the note records Rydelnik crediting Culver (*BETS* 1964) (EH; verify). → SL2-25
- [③] `ev-s3.html:895` "Jesus **is** invoking the entire Psalm" — our essay hedges it (EH). → SL2-30
- [③] Isaiah 7:13–14's shift to plural "house of David" — the textual ground of the directly-messianic option is absent (UP). → SL2-30
- [③] Gen 24:16 / 24:43 — the same Rebekah is *betulah* and *ha-'almah* (UP). → SL2-30
- [③] Gen 49:10 quoted as ESV "until tribute comes to him", which hides the Ezek 21:27 echo the paragraph relies on; *shelloh* / 4Q252 (UP; verify primaries). → SL2-30
- [③] Gen 3:15 credited to Christian readers alone; pre-Christian Jewish individual reading (LXX *autos*, Targums) (UP; verify). → SL2-30
- [③] Acts 2:30–31 cut before "he foresaw and spoke about the resurrection of the Christ" (UP). → SL2-30
- [③] Nazarene "strand of prophetic expectation" never named (EH). → SL2-30
- [④] Psalm 110 Davidic authorship / "*adoni* is the human king" never defended (EH + UP). → SL2-30
- [④] 1 Pet 1:10–12; Gen 3:15 as snake aetiology; Num 24:17; *adoni* of the angel (Josh 5:14); Micah fn sourced to a web commentary (UP). → SL2-30
- [⑤] Do not: flip Isa 7:14 to direct-only; prefer messianic variants (Num 24:7, Ps 72:5, Ps 110:3); import the Rashi anti-Christian-motive account; port Daniel 7 as a divine figure (third book note carrying that retired claim); de-hedge Ps 22:16; read Micah 5:2's "days of eternity" as divinity (Micah 7:14).
- Side find: `ev-s3.html:889` lists "had no descendants of his own (v.8)" as an Isaiah 53 feature, against v.10. → SL2-27

### Wright, *The Resurrection of the Son of God*

- [②] `answers/_data.json:122,185` "rather than recant" / "refused to recant" — our own brief (:1751) concedes "no record of an offer to recant" (EH). → SL2-15
- [②] Brief `resurrection-predictions-of-jesus` (:1827) "Concede a great deal … 'after three days' likely owes its precision to hindsight" and "the majority critical position" — certified `respred.html:161,163` refuses that concession (UP). → SL2-16
- [②] `ev-s2.html:829` Wright "shows … resurrection meant one thing and one thing only: bodily, physical return to life" — he gives two referents (metaphorical and literal) (EH). → SL2-17
- [②] `disciplesbelief.html:253` pins Wright 372–398 for Jewish hope and pagan denial; those pages are Paul (EH). → SL2-17
- [②?] `emptytomb.html:224` the romances are "contemporary with or later than the Gospels" — Chariton is widely put before Mark (EH; verify). → SL2-17
- [②?] "Wright places this primitive tradition in the mid-30s" on eight surfaces; the note quotes him as "within the first two or three years after Easter" (EH; needs pp. 318–19). → SL2-17
- [②?] "he counts roughly seven" mutations — the note logs five at p. 476; seven is the Paul-only list (EH + UP; needs the page). → SL2-17
- [③] `uniqueness.html:249` pins and "highly probable" presented as Wright's wording (EH; needs the page). → SL2-17
- [③] *Pneumatikon* (1 Cor 15:44): the lexical point and Irenaeus/Origen as support for the "most widely held" reading; resolve `ev-m-earlycreed.html:537`'s flat form (UP). → SL2-31
- [③] `appearances.html:194` leaves the "Lukan boundary" objection standing; the fence is in Paul (1 Cor 15:8; 9:1; 2 Cor 12) (UP). → SL2-31
- [③] Failed-movement argument: nobody ever called James Messiah (EH + UP). → SL2-31
- [③] `respred.html:163` — Mark's "after three days" is the *untidy* phrase next to Hosea/creed "on the third day" (UP; needs the page). → SL2-31
- [③] Celsus mocks the Easter witness as a "hysterical female" (*Contra Celsum* 2.55) — observed, not inferred, embarrassment (UP; verify). → SL2-31
- [③] `ev-m-earlycreed.html:565` should port the "strange silence of Scripture" point (UP). → SL2-31
- [③] "Resurrection was a peripheral doctrine" (`postres:151`) jars with `disciplesbelief:147` (UP). → SL2-31
- [④] Greek bodily-return stories / Porter / Endsjø 2009 — and soften "not controversial" (EH + UP). → SL2-31
- [④] Crossan's "Cross Gospel"; Luke 24:39 vs 1 Cor 15:50; the history of the "spiritual-only" reading (2 Tim 2:17–18; Rheginos); Gabriel's Revelation; no "you too will rise" hope / non-radiant Jesus (EH + UP). → SL2-31
- Triangulation: "raised entails an emptied grave" on `emptytomb.html:196` rests on Wright alone — add a second source. → SL2-31
- [⑤] Do not import: "virtually certain" / "only adequate explanation"; Paul's seeing as ordinary bodily sight; the women "not acceptable as legal witnesses"; Wright's Festinger critique (ours has Kelly 2025); a flat "nobody believed in dying-and-rising gods"; James's unbelief as bedrock; Job 19 / Ezekiel 37 as proof-texts.

### McLaughlin, *Confronting Jesus*

- [②] `answers/_data.json:836` "The earliest writings make this explicit. John opens…" — John is the latest Gospel by our own essay; and "more than 250 years before Nicaea" fails for John (EH). → SL2-13
- [②] John 8:58 tied flatly to the Exodus name on answers (302, 836), `ev-s3` (295, 651, 664, 681), `jesus_claims:145`, `ev-m-jesus_claims` (349, 491), `daily-args:359`, `islam-jesusmuslim`, `ev-s6:552` (EH + UP). → SL2-2
- [③] Short legend answers rest on chronology alone; the book's content leg (resurrection as foundation, unexpected, women first) answers "legends can grow fast" (UP). → SL2-32
- [③] Holland *Dominion* "2–6" locator comes from this book's footnotes; *Dominion* was never opened and Holland has no `scholar-labels.md` row (UP). → SL2-32
- [③] Holland reached `equality.html` but not its card, mastery page or brief (UP). → SL2-32
- [④] "Is my suffering God's punishment?" (John 9:2–3; Luke 13:1–5) — no answer (UP; needs the pastoral lens). → SL2-32
- [④] Bridegroom strand (Hos 2; Isa 54:5; Mark 2:19–20; John 3:29) absent (EH). → SL2-32
- [④] "Jesus called a Gentile woman a dog" (EH); "Jesus married Mary Magdalene" (EH); Heschel's *Aryan Jesus* (UP); Luke 4 stopping before "the day of vengeance" (UP). → SL2-32
- [⑤] Do not port: ch. 8 penal-substitution framing and the unfenced dereliction cry; sexual-ethics material; reviving slavery through this book (owner-parked); the flat "~400,000 variants"; 1 Thess 1:9–10 as flatly "earliest".

### Bird et al., *How God Became Jesus*

- [②] Brief (:2793) makes Ehrman the descendant of Bousset's "drifted upward … through the Kyrios cults" thesis — Ehrman finds incarnation Christology before Paul; milder form at `paul-divinity.html:138` (EH). → SL2-9
- [②] `jesus_as_god_nt.html:202` + `ev-m` (526, 529, 1074, 1156) "the deity of Christ was a late arrival" — he dates *equality* late; this rephrases retired claim `ehrman-preexistence-is-late` (EH). → SL2-9
- [②] `postres.html:185,187` + `ev-m-postresurrection` "high Christology grew, it did not erupt" — backwards on speed (EH; verify Hurtado's review). → SL2-9
- [②] `ev-s3.html:1277` (+ `hands.html`) "the earliest figure is a *subordinate* divine being — a chief angel" — his earliest model is exaltation of the man (EH). → SL2-9
- [②] `pocket-cards` (+ json, `ev-m-jesuschar`) "a great moral teacher whose followers gradually exalted him … Ehrman" (EH). → SL2-9
- [②] `daily-args.json:295` Moses/Enoch "no other figure satisfies even two" (EH). → SL2-1
- [②] Stale footnote cross-references: `jesus_as_god_nt` fn 23 "(n. 17)" → 18; `early_church_trinity` fn 12 "(n. 13)" → 15 (UP; confirmed). → SL2-18
- [③] Mark 9:7 — the voice repeats at the transfiguration; no one is adopted twice — absent from every adoption context (EH + UP). → SL2-33
- [③] Ehrman's claim about Mark's *own* meaning is not met (UP; needs Ehrman's page). → SL2-33
- [③] Ebionites/Theodotians hold the opposite of the Christology Ehrman calls original — inference not drawn (UP). → SL2-33
- [③] Three live-AI briefs lack framing for the adoption verses, Ebionites, modalism-the-majority and the Acts 13:29 burial reply (UP). → SL2-33
- [③] `jesus_as_god_nt:184` / `early_church_trinity:189` never name the Enochic Son of Man (EH + UP). → SL2-33
- [③] `earlycreed:180` / `postres:203` "Ehrman's explanation is naturalistic" — he declines to rule on the visions (EH). → SL2-9
- [③] 1 Thess 3:12–13 ("the Lord" alone asked to act) (UP). → SL2-33
- [④] Tertullian-the-subordinationist; "Christ's deity bred anti-Judaism" (owner call; do not port Hill's death-toll reply); "heresy hunters suppressed diversity" (EH + UP). → SL2-33
- Triangulation: Ehrman's page refs on `early_church_trinity` are cited "as given in Hill" (advance manuscript) — verify against the published book. → SL2-33
- Side find: `early_church_trinity.html:189` "giving a recently crucified man the devotion their Scriptures reserved for Yahweh" — HARR-10 "crossed the line" family; orthodoxy look. → SL2-27
- [⑤] Do not port: "circular" for the pre-Pauline Rom 1:3–4 formula (Barnett, Wright, Fee notes all treat it as pre-Pauline); Mark 13:27 stated flatly; Ps 2:7 as typology in place of our Acts 4:25–27 argument; Daniel 7 "enthroned/worshipped".

### Bauckham, *Jesus and the God of Israel*

- [②] `ev-m-hands.html:700` (+ `ev-m-hands.mk.html:703`) graded model answer: "Bauckham argues that prostration before a superior is not the cultic worship reserved for God" — he says the Enochic Son of Man *will be worshipped* ("the one exception which proves the rule") (EH). → SL2-1
- [②] `ev-m-shema.html:1012` flashcard "Wisdom, the angels and Enoch receive no cultic devotion and redirect worship"; also :424 (UP). → SL2-1
- [②] `daily-args.json:295` (EH). → SL2-1
- [②] `jesus_as_god_nt.html:208` + `ev-m:812` "the Gospels can place on the lips of the dying Jesus" — the 2026-11-04 inspiration-safety reframe reached `god-crucified` and `ev-s3` but not here (UP). → SL2-19
- [②] `christ-before-bethlehem.html:195` credits a reply to Bauckham that `jesus_as_god_nt.html:237` says "is our own" (EH; needs the page). → SL2-22
- [②] `god-crucified.html:201` "This is why the Gospels record" — follows from nothing, and Luke/John omit the cry (EH). → SL2-19
- [②] *God Crucified* dated 1998 on `shema`/`ot_trinity`, 1999 on `god-crucified` (EH; verify). → SL2-26
- [③] `shema.html:186` answers Barker/Lang with Second Temple evidence without the "survived to the first Christians" step (EH). → SL2-24
- [③] `shema.html:176` credits the angel-refusal dossier to Hurtado and says "consistently" (UP). → SL2-24
- [③] McGrath's "sacrifice-only" line is met by "our judgment", not evidence; "calling on the name" is itself an OT worship idiom (1 Kgs 18:24–39 …) (UP). → SL2-35
- [③] `jesus_as_god_nt:206` states the Isa 52:13/6:1 link flat; `god-crucified` hedges it (UP). → SL2-35
- [③] `god-crucified:231` "without any appeal to Isaiah's vocabulary" next to Phil 2's Isa 45:23; Acts 2:33 / 5:31 as non-Johannine witness (UP; needs the page). → SL2-35
- [③] `god-crucified:255` — Mark tracks Psalm 22 through the Passion (15:24, 29, 36) (UP). → SL2-35
- [③] `hands.html:163` Seat collapses into Honors; Heb 1:13 absent site-wide (UP). → SL2-34
- [③] `hands.html:179` states Dunn's Wisdom objection and never answers it (UP). → SL2-34
- [③] `shema.html:172` — add 1 Cor 8:4 as the anchor (UP). → SL2-35
- [④] Moses enthroned in the *Exagoge* — answered in no served prose (EH + UP). → SL2-35
- [④] *Life of Adam and Eve* "Adam was worshipped" vs Phil 2; Enlightenment-category / late monotheism (Deut 32:8–9); the Stoic "all things" formula (UP). → SL2-35
- Side find: `ev-s3.html:470, 505, 572, 593` "unshareable" stated flat where `hands.html` was softened. → SL2-27
- [⑤] Do not re-harden: Word and Wisdom "not created" (ours concedes Sirach 24:8–9); creation "axiomatic"; the grand vizier "should be forgotten"; literature "uniformly monotheistic"; highest Christology "in all" NT writings; the Moltmann-leaning critique of Nicene theology.

### Bowman & Komoszewski, *Putting Jesus in His Place*

- [②] `daily-args.json:295` "no other figure satisfies even two" (EH). → SL2-1
- [②] `ev-s3.html:518,593` "five independent bodies of evidence, in five different New Testament authors" (+ ES/MK) — the five are categories, not authors (EH). → SL2-7
- [②] Answer `is-jesus-god-or-just-a-prophet` "twenty-seven documents by some nine or ten independent authors" all including Jesus in the divine identity — overstated (EH). → SL2-7
- [②] *Kyrios* as the Greek OT's rendering of YHWH stated flat on `hands:155` (+ orthonote), `nt_trinity:183`, `phil2:165`, `shema:156,172,184,251`, `proto-trinitarian:181` — certified `titles:183` and `jesus-is-yahweh:144` call it disputed; TPEW-14…19 cleared quick-read surfaces only (EH + UP). → SL2-8
- [②] John 8:58 → Exodus 3:14 flat (UP). → SL2-2
- [②] `hands.html:147` + `ev-m-hands:468` "the Christians he interrogated sang a hymn to Christ" — Pliny's dawn-hymn report came from former Christians (EH). → SL2-23
- [②?] Answer (:1013) "the NWT itself declines to render the very similar anarthrous theos in John 1:18 as 'a god'" — it prints "the only-begotten god" (UP). → SL2-34
- [③] `hands.html:185` + `ev-s3:507` lead against Ehrman with earliness, which our own mastery page says does not answer him (UP). → SL2-34
- [③] 2 Pet 1:1 rests on Sharp's rule alone; the in-letter control (1:11, 2:20, 3:18) is absent; separate it from Titus 2:13 (UP). → SL2-34
- [③] Seat: Mark 14:62 not on `hands.html` (EH + UP). → SL2-34
- [③] `hands.html:179` Dunn "full pre-existence appears clearly only in John" — reply never answers it (UP). → SL2-34
- [③] "Only God creates" has no OT text on `hands` (Isa 44:24; Rom 11:36 on `shema:174`) (UP). → SL2-34
- [③] `ev-m-hands` P1 promises doxology/omnipresence/unchangeableness with no text (UP). → SL2-34
- [③] `ev-s3.html:497` John 1:18 as "the most natural reading of the Greek" — it is a manuscript question (EH + UP). → SL2-34
- [③] `ev-m-hands:526` "worship is just homage" answered without Heb 1:6 (UP). → SL2-34
- [④] Rev 3:21 / 1 Chr 29:23 — believers and Solomon also sit on the throne (EH). → SL2-34
- [④] Col 2:10 / Eph 3:19 / Col 1:19 against our Col 2:9 use (EH + UP). → SL2-34
- [④] "Why does the NT so rarely call Jesus *theos*?" (UP). → SL2-34
- [③] `ev-s3.html:513` "850-page" — Kregel gives 896 (EH; web search). → SL2-26
- [⑤] Do not port: ch. 5 Daniel 7 *pelach*; "first four anarthrous *theos* mean God" (`nwt-identical-construction`); baptism and the Lord's Supper as honours reserved for God (HARR-9/10 trap — the note's "fine" verdict is out of date); a flat "angels are not prayed to"; Phil 2 as a hymn sung *to* Christ; the flat intermediate-figures rebuttal; Rom 9:5 "beyond reasonable doubt"; "could not sin" (intra-Christian). The NWT "[other]" count (4 vs 5): do not change ours without the book page.

---

## What was NOT checked

- The books themselves. Every "the book says" is the note's.
- Most paired essays were read through search hits rather than end to end by the agents; each agent's "not checked" list
  is summarised here: mastery quiz decks and drills were searched, not walked line by line; `pocket-cards.html`,
  `sources/*.json` and `daily-args.json` were keyword-searched; Macedonian/Spanish mirrors were opened only for a few
  findings.
- No primary source was fetched, except one web search for the Kregel page count and one for Hurtado's review.
- `api/push.js`'s generated copy (SL2-5) was not opened.
