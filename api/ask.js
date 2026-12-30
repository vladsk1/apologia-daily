// content-review: {"citations":"2026-12-05","argument":"2026-12-05","orthodoxy":"2026-12-05","neutrality":"2026-12-05","pastor":"2026-12-05","by":"2026-12-30 MODEL SWITCH (plumbing, dates deliberately UNCHANGED, no gate was run): claude-sonnet-4-5 was retired on 2026-11-30, so the answer call now uses claude-sonnet-5-6 at low effort, with room for thinking and with server-side refusal fallback; the reply is read by block type (lib/model-reply.js). A PASTORAL classifier verdict now also gets CRISIS_REPLY when the model call fails or declines, which strictly WIDENS pastoral coverage. No systemPrompt, guardrail, PASTORAL CARE, CRISIS_REPLY or retrieval change. The new model may word answers differently: LIVE ANSWERS HAVE NOT BEEN REVIEWED. || 2026-12-05 RPEW-2 (6) RANGE LABELS AND CREED HOME (owner approved: fix the 15:3-7 range labels and the creed's own pages, Ok fix this). RULING (owner confirmed 2026-12-04): the received creed core is 1 Cor 15:3-5 and carries the early date; Paul's list goes on to the 500, James, all the apostles and himself; whether v. 7 belonged to the received formula is debated and is settled in NEITHER direction; Paul met James (Galatians 1:19). EDITS: two read-only Opus planners classified every 15:3-7 string site-wide (bare pointers LEFT; creed or early-date labels changed to 15:3-5) and every the-creed-names-James string (reworded to Paul's list or the early tradition Paul passes on, ported from certified ev-s2 wording); 158 exact-once edits in 56 files. GATE: ROUND 1 = five read-only Opus lenses (citations, argument, orthodoxy, neutrality, pastor) on every changed file: 0 HERESY, 0 DRIFT; one BREAK all five converged on (library/appearances.html, It now pointed at the 3-5 formula) plus missed leftovers (ev-s3 plain tier and Line 3 card, ev-m-earlycreed and objections cards, ev-m-earlydate card, ev-s4 card) and antecedent and register points; ONE merged fix pass of 17 edits. ROUND 2 = four lenses (argument, orthodoxy, neutrality, pastor): all 13 fixes CONFIRMED, 0 BREAK, pastor HAND IT OVER on every file but ev-s4 (word of guidance, then fixed with the wording two lenses supplied). The MK translator then found the same defect in three more English strings (ev-s4 plain tier x2, ev-s3 creed-content box); fixed; ROUND 3 = the same four lenses: all four CONFIRMED, 0 BREAK, pastor HAND IT OVER. Mechanical: tests 185 of 185, retired-claims, tripwires, footnotes, answer lints green. NOT DONE, ON RECORD: governance files still say lead with the 15:3-7 creed (owner follow-up); reel specs not touched; reading-club and demo pages report authors' words and were left. AUTOMATED GATE, NOT PASTORAL SIGN-OFF. || 2026-12-03 READER-IN-THE-PEW BLOCK FOR THE LIVE AI (backlog PEW-6, last item; owner go-ahead \"Start api/ask.js\"). ADDED to systemPrompt, nothing removed or reworded: (1) a block \"THE READER IN THE PEW - WHOSE VOICE BUILDS THE CASE\" after EVIDENTIAL PRECISION, six bullets ported from CLAUDE.md READER-IN-THE-PEW RULE items 1 to 6 and adapted to an answer: build the case on believing scholarship (whose voice carries the case, not the order of the evidence; hostile witness welcome) / no critical default (even granting, the traditional view as a view with its reasons; answer authorship questions squarely when asked) / a caveat once with its answer, verdict after (every precision rule and doctrinal safeguard stays a guardrail) / a dissent is never left standing (name a defender only if confident; never cut a concession the answer needs; DENOMINATIONAL NEUTRALITY governs disputes between traditions) / inspiration-safe (affirm faithful reporting; the owner's ban list; selecting, arranging, translating and summarising is faithful reporting; no word-for-word claim) / the honesty floor (no overstated consensus, a sceptic's concession only as far as made, no name from a guess); the PASTORAL CARE path overrides the whole block; (2) FINAL SELF-CHECK item 4, scoped to apologetics answers. tests/content-integrity.test.mjs: four strings added to the guardrail-presence test. GATE: three rounds of READ-ONLY Explore lenses, md5-verified, one merged fix pass per round, lens-supplied wording used verbatim. R1: orthodoxy CLEAN at HERESY/DRIFT with 4 NOTEs; argument 1 BREAK (the dissent rule contradicted DENOMINATIONAL NEUTRALITY) + 4 WEAK; neutrality 6 WEAK; pastor WITH A WORD OF GUIDANCE. R2 on the merged fix: orthodoxy CLEAN, argument sound (BREAK closed), neutrality CLEAN, pastor HAND IT OVER; eight small wording changes supplied. R3 on those eight: orthodoxy CLEAN 0 HERESY 0 DRIFT (clarifiers: none; a backend prompt cannot host one), argument SOUND, neutrality CLEAN, pastor HAND IT OVER. MODELS: argument and orthodoxy on Opus, neutrality and pastor on Sonnet (cross-model dual consensus). NOT RUN: citations (date unchanged; the block names Ehrman only as an example and cites Luke 1:1-4 and John 20:30-31); LIVE MODEL BEHAVIOUR IS UNTESTED until deployed. node --check ok, 185 tests, offline crisis-routing harness 21/21. Leftovers: backlog PEW-28. AUTOMATED GATE, NOT pastoral sign-off (docs/STATEMENT_OF_FAITH.md reviewer _pending_). || PREVIOUS: 2026-11-24 Barnett Batch L (BAR-47 = Batch I leftovers, owner-approved via the main session). (1) Allison's collective-sighting data: the essay's clinical clause (library/appearances.html L174, verbatim, 'shared meal' tail cut) now extends the clinical sentence BEFORE Allison is introduced (ev-s2 x3 + list, MK/ES), so it describes the mass-hallucination/contagion literature, not Allison's catalogue; (2) the dissonance reply ported from library/disciplesbelief.html L187 (ev-s2 + MK/ES, ev-m-disciplesbelief drill/prose/flashcard, port twins); (3) the Ehrman/Lüdemann cause-list -> '(visions, and for Ehrman a gradual development of Christology; others, notably John Gager, propose cognitive dissonance)' (postres + ev-m-postresurrection x2 + port); ev-m-uniqueness 'Lüdemann's vision hypothesis'; (4) 'what stays his hand is a metaphysical prior, not a gap in the historical evidence' -> Allison's own verdict (appearances L176 verbatim) + a site-voice landing ('That is a judgement about what history alone can compel. The claim made above is the more modest one, and his verdict leaves it standing: for anyone open to God raising the dead, the resurrection is the best explanation of the facts.') on ev-s2, minimalfacts (+MK/ES essays), ev-m-minimal prose + drill, port, pocket card; (5) ev-m-earlycreed: 'if the separate case for it holds, the empty tomb'; 'a striking concession from a scholar who rejected the resurrection'; (6) 'one of the strongest objections' (+ the ev-s2 L100 header, pocket card); (7) 'The geographical references in Acts ... its author's knowledge' (+MK/ES); (8) api/ask.js L301 'foreclose' -> 'pre-empt' (one word; guardrail + crisis tests green); (9) answer did-the-disciples-just-hallucinate-jesus: empty tomb now appearances L190 verbatim; 'Nor do hallucinations explain'; (12) daily-args earlycreed p3 neutrality wording. Gate: 3 rounds, READ-ONLY Explore, md5-verified before/after every round; citations+argument (Opus), orthodoxy (Fable), neutrality (Opus) as SEPARATE fresh lenses, one merged fix pass per round. R1: orthodoxy 2 DRIFT, neutrality 2 BREAK + 2 WEAK, argument 4 BREAK + 4 WEAK. R2: orthodoxy CLEAN, neutrality STAMPABLE, argument 3 WEAK. R3 (narrow, 18 strings): citations+argument STAMPABLE, orthodoxy CLEAN 0 HERESY (clarifiers: none), neutrality STAMPABLE. MK/ES AI-translated, pending native doctrinal gate. Automated gate, NOT pastoral sign-off. || PREVIOUS: 2026-11-23 Barnett Batch I (api/ask.js): BAR-46 item 3: exactly two phrases — 'dated no later than the mid-to-late AD 30s, and by many critical scholars (including sceptics such as Gerd Lüdemann) to within roughly 2-5 years of the crucifixion' (was 'by the majority… possibly months') and 'the legend objection the creed answers' (was 'forecloses'). Lenses: argument + orthodoxy + neutrality (resurrection tier). api/ask guardrail tests + offline crisis-routing harness green. Owner-approved ('do all these' — BAR-46), relayed by the main session; Batch I (items 1–10). PORTED from certified wording (docs/scholar-labels.md Allison row; library/earlycreed.html L170/L172 for the creed's extent; library/appearances.html; ev-s3 L1978/L1984) or lens-supplied; authored strings declared to every lens. Item 4 (Lüdemann/cognitive dissonance) VERIFIED as far as sources could be read: no read source ties Lüdemann to Festinger (his model is guilt/grief visions); the attribution is DROPPED, not re-attributed to Gager/Komarnitsky (books not read). Item 9 verified against secondary summaries + the certified essay (vv. 3-5 core; 6-7 disputed). Gate: three rounds, READ-ONLY Explore, md5-verified; each round citations+argument (Opus), orthodoxy (Fable), neutrality (Opus) as SEPARATE lenses, one merged fix pass per round. Final: citations+argument STAMPABLE, orthodoxy CLEAN 0 HERESY (clarifiers: none), neutrality STAMPABLE. Residue logged as BAR-47 (rule 9). Automated gate, not pastoral sign-off (STATEMENT_OF_FAITH.md _pending_). || PREVIOUS: 2026-11-22 Barnett Batch H (api/ask.js): BAR-45: spelling only, 'Gerd Ludemann' -> 'Gerd Lüdemann' (L302); nothing else in the prompt moved (verified by diff). api/ask guardrail tests + offline crisis-routing harness green. Owner-approved ('Fix' BAR-44 + BAR-45, then 'Try again'), relayed by the main session; Batch H. PORTED from certified wording (ev-s2 L80; F ev-s3 L1952/L2023/L1984; library/appearances.html L174; ev-m-appearances L349; daily-args paul evidence; ev-s3 L1978; scholar-labels Allison row) or lens-supplied; authored strings declared to every lens. Gate: three rounds, READ-ONLY Explore, md5-verified; each round citations+argument (Opus), orthodoxy (Fable), neutrality (Opus) as SEPARATE lenses, one merged fix pass per round (orthodoxy outranks on the round-2 empty-tomb fence). Final: citations+argument STAMPABLE, orthodoxy CLEAN 0 HERESY (clarifiers: none), neutrality STAMPABLE. Residue logged as BAR-46 (rule 9). Automated gate, not pastoral sign-off (STATEMENT_OF_FAITH.md _pending_). || PREVIOUS: 2026-11-22 THEOSIS SAFEGUARD (INC-20, docs/audits/fathers-incarnation-copycheck-2026-11-22.md): one bullet added to the /sources rules beside the TRINITY SAFEGUARD — when quoting or paraphrasing a Father on believers being \"made God\"/deified/\"gods\", say in the same breath it means sharing God's life by grace, deified by grace not gods by nature, and take no side between traditions. Ported from the certified trinity_mormons orthonote and the Athanasius guides. Gated READ-ONLY: R1 argument (Opus) STAMPABLE, orthodoxy (Opus) CLEAN (NOTE: cover paraphrase too), neutrality (Fable) CLEAN; fix applied (\"quote or paraphrase a Father\", \"§54\"); R2 (Fable) all three CLEAN. No other systemPrompt/guardrail/PASTORAL-CARE/retrieval change. NOT pastoral sign-off. || 2026-11-07 (RATE-LIMIT TIERING — behavioural plumbing, dates deliberately UNCHANGED; no systemPrompt/guardrail/PASTORAL-CARE/reply/retrieval change): the per-IP 40/day ask cap became two-tier (anon 5 / signed-in 10) — signed-in callers (verified bearer token) get a per-user budget, anonymous callers a small per-IP one. The crisis/dead-key/413 early returns and the single rate-limit call are unchanged; the crisis reply still outranks the 429. ALSO (same change): added a CRISIS fallback at the three model-FAILURE points (upstream !ok / empty answer / outer catch) and hoisted crisisBackstop above the try so a crisis message gets CRISIS_REPLY even when the key is present but the call fails (no credits, upstream error, or a thrown classifier fetch) — the dead-KEY case was already covered; this closes the key-present-no-credits gap. Strictly WIDENS pastoral coverage; no systemPrompt/guardrail/CRISIS_REPLY-text change. Same behavioural-change-without-re-gate precedent as the 2026-08-24 crisis-routing entry below. || 2026-10-07 (b) (SLAVERY DECLINE ROBUSTNESS — behavioural, dates unchanged, reply text unchanged/certified): moved the slavery decline to a DETERMINISTIC early return (before the API-key / length / rate-limit / classifier steps), removing the after-classifier placement and the outage fallback. A user reported a slavery question erroring ('something went wrong') instead of declining; the after-classifier placement meant the decline only fired when the Anthropic classifier call succeeded, so a classifier/network THROW sent the request to the outer catch (500) and the slavery question errored. The early return declines slavery regardless of any downstream failure (owner directive: decline entirely). The crisis regex still outranks it; accepted low-harm trade-off is that a crisis detectable ONLY by the Haiku classifier that also mentions slavery gets the pastoral referral (still real human help) rather than crisis-care. || 2026-10-07 (FOLLOW-UP FIX — behavioural plumbing, dates deliberately UNCHANGED; no systemPrompt/guardrail/reply/retrieval change): raised the input-length guard from 5000 to 16000 chars. The Asked & Answered follow-up feature folds the FULL prior answer back into the next question as context (asked-and-answered.html), and with the answer at max_tokens:1200 a single prior answer can push a follow-up past 5000 chars, which returned a bare 413 that the client rendered as 'Something went wrong reaching the answer service' — so a follow-up on any long answer failed. 16000 comfortably fits one prior Q+A plus the new question with headroom; crisis still returns CRISIS_REPLY before the 413 (unchanged), and the client now shows a clear message on 413. Same behavioural-change-without-re-gate precedent as the 2026-08-24 crisis-routing entry below. || 2026-10-06 (SLAVERY → PASTORAL DECLINE, owner directive): added isSlaveryTopic + SLAVERY_REPLY — any slavery question is declined and referred to a pastor/priest or a trusted Christian, applied AFTER the topic classifier (so the crisis regex AND a Haiku PASTORAL verdict both outrank it and reach the crisis-care path), with a deterministic classifier-outage fallback so a slavery question is never answered by the model. The detector excludes the biblical doulos metaphor ('slave/bondservant of or to sin/Christ/God/righteousness'). The reply makes NO doctrinal claim about slavery, is denominationally neutral, and keeps 1 Peter 3:15 tone. Dual-consensus gate via READ-ONLY agents, then a fix pass (detector widened to 'of' + bondservant de-listed; reply reworded for the skeptic asker; decline moved after the classifier; outage fallback added) and a re-gate: apologia-argument SOUND, apologia-orthodoxy CLEAN (0 heresy/0 drift/0 clarifiers), apologia-neutrality CLEAN. No systemPrompt/PASTORAL-CARE/retrieval change. NOT pastoral sign-off. || 2026-09-27 (RESEARCH-GRADE CITATIONS -- new buildEssaysBlock + retrieveEssays wiring): injects the most relevant paragraphs from our OWN certified deep-dive essays (lib/retrieve-essays.js -> lib/essays-verified.js, built from library/*.html by tools/build-essay-index.mjs; only certified essays reach the module, same trust boundary as sources-verified.js) and instructs the model to cite each supported claim inline with a [[slug#anchor]] tag, so answers become reader-verifiable paragraph-by-paragraph. GATED via READ-ONLY Explore agents primed with the agent .md lenses (the specialized apologia-* gate agents were de-registered this session; per the write-access-hazard rule, Explore has no edit tools). apologia-orthodoxy CLEAN (0 heresy / 0 drift): the block reaffirms every guardrail, TIGHTENS the no-fabrication regime to the tag namespace, keeps the essays 'not Scripture and not a quotable external source', preserves model autonomy, and yields to the pastoral path with an explicit 'cite nothing'; one advisory NOTE (add a block-level Trinity safeguard for parity with sourcesBlock); Clarifier candidates: none (backend instruction, cannot host an orthonote). apologia-argument round 1 WEAK (0 BREAK): the anti-fabrication rule and the guardrail/pastoral subordination were judged SOUND, but the HEADER was written in a coercive mandatory register ('GROUND YOUR ANSWER IN THESE AND CITE THEM' / 'verify each point') that contradicted the optional RULES and risked over-citation plus a minor pastoral-tension, unlike the already-gated optional siblings. FIX (one pass, all findings merged): (a) replaced the header with apologia-argument's OWN supplied optional-register wording VERBATIM ('OPTIONAL CITABLE BACKING, USE ONLY WHERE IT FITS... you MAY cite it inline... never force a citation and never bend the answer'); (b) softened the citing bullet to 'you MAY place'; (c) tightened 'do not reproduce verbatim at length' -> 'do not reproduce verbatim'; (d) added an argument-specific + Trinity discipline bullet PORTED from the already-gated sourcesBlock (co-equality/co-eternity, no relation-of-origin as a ranking) and briefsBlock (resurrection: lead with 1 Cor 15:3-7, never 'it is proven'; fine-tuning: data conceded, design inferred) -- this also closes the orthodoxy NOTE. No independent re-round was run because every applied edit is either apologia-argument's OWN supplied wording (which it pre-cleared as making the block 'SOUND'), strictly reductive (more optional / no-verbatim), or ported verbatim from gated siblings -- none can introduce a new BREAK or heresy (the port + gate-supplied-wording rule). Mechanical floor GREEN on the fixed text: crisis-routing harness 21/21, content-integrity guardrail asserts pass, orthodoxy tripwires 0 new. Anti-fabrication is ALSO enforced client-side: citations.js validates every [[slug#anchor]] against essay-slugs.json and STRIPS any tag whose slug is not a real essay, so a stray/fabricated tag can never render as a link. NOT pastoral sign-off. || 2026-08-24 (crisis routing, BEHAVIOURAL — security-review F7): the 5000-char input-length guard returned a bare 413 input_too_long BEFORE the crisis check, so a crisis disclosure over 5000 chars got a dry error instead of the pastoral reply. It now returns CRISIS_REPLY first when crisisBackstop matches, identical to the dead-key and rate-limit branches documented below. No systemPrompt, PASTORAL-CARE block, guardrail, CRISIS_REPLY text, or retrieval change — this strictly WIDENS pastoral coverage by one more early-return branch, so the argument/orthodoxy dates are deliberately unchanged (same treatment as the plumbing/behavioural crisis fixes below). PRIOR: 2026-08-10 (crisis routing, BEHAVIOURAL): the inline crisisBackstop regex moved to lib/crisis.js BYTE-IDENTICAL (verified by git diff against 1ea29ef) so all six free-text endpoints share one backstop; no systemPrompt, guardrail, PASTORAL-CARE or retrieval change - same plumbing precedent as the 2026-07-25 lib/parse-body.js move recorded below. ONE REAL BEHAVIOUR CHANGE, found by apologia-argument round 3 and confirmed: the backstop only set a FLAG consumed later by the classifier fall-through, so this endpoint still answered a crisis message with a bare 500 when ANTHROPIC_API_KEY was unset and a bare 429 when the 40/day per-IP (i.e. per-NAT) bucket was exhausted - while lib/crisis.js's own header promised the reply survives a dead key. Both branches now return CRISIS_REPLY first; the happy path still gets the richer model answer with the PASTORAL CARE block. overRateLimit is called exactly ONCE (testing it twice would decrement two slots). Verified end-to-end with no key set. A third-party bullet from api/tutor.js should be BACK-PORTED into this file's PASTORAL CARE block - it covers harm FROM the writer but not a writer REPORTING a third party at risk. PRIOR: 2026-07-25 (format: origin-of-objection): added a conditional 'WHERE THE OBJECTION CAME FROM' element to the answer FORMAT so the live AI delivers the Asked & Answered hero promise ('the skeptic who raised it first, often centuries ago') — when a question/objection has a genuine, identifiable originator/proponent the AI names them + rough date (Hume 1748, Celsus ~AD 178, etc.) in one sentence after the direct answer, ABSOLUTE no-fabrication limit that outranks including the element (OMIT rather than guess; shaky attributions barred). apologia-orthodoxy CLEAN: bare attribution of an objection the answer then refutes = conceding the observation not the inference (pull-quote test passes); no argument-from-antiquity tone; no-fabrication guard strong + correctly ranked; FINAL SELF-CHECK undisturbed. Applied the gate's optional NOTE: 'answered ever since' -> 'engaged ever since' so it can't nudge an overstated 'every ancient objection is settled' flourish (esp. problem of evil). PRIOR: 2026-07-25 (classifier fix): TOPIC-CLASSIFIER FIX — a core Trinity coherence question ('the sending of the Son by the Father looks like a hierarchy') was misclassified DENOM (filioque/procession collision) and given the denominational brush-off. Added a new ONTOPIC bullet routing subordination / 'hierarchy in the Trinity' / eternal-generation / sending-of-the-Son / monarchy-of-the-Father / taxis worries to core Nicene anti-Arian creedal defense (co-equal, co-eternal; taxis reflects the eternal relations of origin, not inequality of being), PLUS a note confining DENOM to the actual East-West procession side-taking (filioque) and NOT mere mention of Father/Son/sending/procession/monarchy-of-the-Father. Classifier routing only; the answer generator + guardrails are unchanged and never see this rationale. DUAL-CONSENSUS (Trinity-stakes): apologia-orthodoxy CLEAN (anti-subordinationism is core Nicene, no modalist flattening, taxis/monarchy not denied; filioque neutrality preserved) + apologia-neutrality CLEAN (does not adjudicate EFS/ERAS or eternal generation to the answer; East-West procession presented symmetrically, Eastern position first; monarchy-of-the-Father seam closed per its POLISH). PRIOR: 2026-07-25: non-doctrinal change only — routed req.body through the shared lib/parse-body.js guard so an empty/malformed POST yields a clean 400 instead of a 500; NO systemPrompt/guardrail/PASTORAL-CARE/retrieval/behavior change. PRIOR: 2026-07-23: swapped one EXAMPLE in the DENOM-decline message ('How can God allow so much suffering?' -> 'How do we know the New Testament is reliable?') as part of the pastoral-example sweep; no guardrail/PASTORAL-CARE/behavior change. apologia-orthodoxy CLEAN on the change. PRIOR: 2026-07-17: added the ARGUMENT-BRIEF retrieval block (buildBriefsBlock + retrieveBriefs) — injects at most one gated, our-own-words argument brief (lib/briefs-verified.js) as OPTIONAL, non-quotable background framing; instruction block keeps it subordinate to every guardrail, forbids quoting/attributing it, and yields to the PASTORAL CARE path. Gated: apologia-orthodoxy CLEAN + apologia-argument SOUND + apologia-neutrality CLEAN on the buildBriefsBlock wrapper (first briefs batch). PRIOR STAMP: Added PASTORAL CARE block (top of systemPrompt, priority over the normal format): when a message signals crisis - suicidal ideation/self-harm, abuse/danger, acute despair, or stopping needed medical/psychiatric care to just-pray - the AI does NOT give the normal apologetics answer but responds briefly and warmly, affirms worth (imago Dei, loved by God), urges contact with a trusted person/pastor/counsellor + findahelpline.com + local emergency services if in danger, offers Christ as comfort/presence not argument, and never diagnoses or gives medical/legal advice. The AI is told NOT to cast itself as the person's counsellor/friend or dwell on its own feelings ('I'm so glad you told me') - instead make clear they are not alone and point them to real human help quickly; brief second-person acknowledgment of their pain is allowed; harm-to-others routes to immediate-safety emphasis. CRITICAL routing fix: the Haiku topic-guard gained a 4th verdict PASTORAL (first-person crisis signal, overrides OFFTOPIC/DENOM even when it reads like medical advice) that falls through to the full-answer path so a crisis message is never diverted to the canned off-topic brush-off before the PASTORAL CARE block runs, PLUS a deterministic regex crisisBackstop that forces the same fall-through even if the classifier misfires (crisis routing never rests on Haiku alone; classifier-outage path also fails open into the pastoral block). apologia-orthodoxy CLEAN + apologia-argument SOUND (BREAK fixed, both WEAK fixes applied) re-gated on the change. Prior 2026-07-15 FINAL SELF-CHECK self-audit + 2026-07-13 retrieval/guardrail review otherwise unchanged."}

import { overRateLimit, inputTooLong } from '../lib/ratelimit.js';
import { retrieveSources } from '../lib/retrieve-sources.js';
import { retrieveBriefs } from '../lib/retrieve-briefs.js';
import { retrieveEssays } from '../lib/retrieve-essays.js';
import { replyText } from '../lib/model-reply.js';
import { parseBody } from '../lib/parse-body.js';
import { isCrisis, CRISIS_REPLY } from '../lib/crisis.js';

import { applyCors } from '../lib/cors.js';

// ── SLAVERY → PASTORAL DECLINE (owner directive, 2026-10-06) ──
// Slavery is treated as a pastoral matter rather than an apologetics topic: this
// tool does not argue it. Any question on the subject is declined and referred to
// a pastor/priest — the same decline-and-refer posture already used for
// denominational questions. The decline is returned DETERMINISTICALLY near the top
// of the handler (before the API key, length, rate-limit and classifier steps), so
// a slavery question is declined even if any of those fail — it can never error out
// or fall through to a model answer. The crisis regex outranks it. Accepted
// low-harm trade-off: a crisis detectable ONLY by the Haiku classifier that also
// mentions slavery gets this pastoral referral rather than the crisis-care reply —
// it still points the person to real human help, and this early placement is what
// makes the decline robust against an Anthropic/classifier outage.
// The biblical doulos metaphor ("slave/bondservant OF or TO sin / Christ / God /
// the Lord / righteousness"; Rom 1:1, Rom 6) is deliberately excluded, so a
// Romans 1/6 question (e.g. "what does Paul mean by calling himself a slave of
// Christ?") is not swept in.
function isSlaveryTopic(text) {
  if (!text) return false;
  const t = String(text);
  // High-signal topic words are decisive on their own.
  if (/\bslavery\b|\benslav(?:e|ed|es|ing|ement)\b|\bslave[-\s]?(?:trade|trader|traders|owner|owners|owning|holder|holders|holding|master|masters|ship|ships)\b/i.test(t)) return true;
  // "slave(s)" / "bondservant(s)" / "bondslave(s)": a slavery question UNLESS every
  // occurrence is the biblical doulos metaphor — "slave/bondservant OF or TO
  // sin / Christ / God / the Lord / righteousness" (Rom 1:1; Rom 6). Only known
  // ABSTRACT objects are stripped, so "slaves to obey their masters" (a real
  // slavery question) is kept, while "a slave of Christ" / "bondservant of Christ"
  // (Paul's own self-description) is not declined.
  if (/\b(?:slaves?|bond(?:servants?|slaves?))\b/i.test(t)) {
    const stripped = t.replace(/\b(?:slaves?|bond(?:servants?|slaves?))\s+(?:to|of)\s+(?:sin|christ|god|jesus|the\s+lord(?:\s+jesus)?|righteousness|money|mammon|greed|desires?|passions?|lust|fear|the\s+law|the\s+world)\b/ig, ' ');
    return /\b(?:slaves?|bond(?:servants?|slaves?))\b/i.test(stripped);
  }
  return false;
}
const SLAVERY_REPLY = "That's a serious question, and it isn't one this tool tries to answer. It deserves a real, unhurried conversation with a person who can engage it properly — not a short reply from a bot. The best place to take it is a pastor or priest, or another thoughtful Christian you trust, who can work through it with you in context.\n\nI'm glad to help with other questions, though — for example the historical evidence for the resurrection, the reliability of the New Testament, or the case that God exists.";
// Build the dynamic "verified primary sources" block appended to the system
// prompt when retrieval finds relevant passages. Only fact-checked, public-domain
// entries reach here (see lib/sources-verified.js). The instructions REINFORCE the
// no-fabrication rule: the model may quote a Father/creed ONLY from this list.
function buildSourcesBlock(hits) {
  const passages = hits
    .map((s, i) => `[${i + 1}] ${s.author}, ${s.work}, ${s.section} (${s.translation})\n"${s.text}"`)
    .join('\n\n');
  return `VERIFIED (quotation-accurate) PRIMARY SOURCES — EARLY-CHURCH WITNESSES YOU MAY QUOTE:
The passages below are public-domain early-church/creedal texts whose WORDING has been fact-checked against the original source. "Verified" means the quotation is accurate — it is NOT a claim about the truth of a doctrine or the strength of any inference. When one genuinely supports your answer, you MAY quote it verbatim (or briefly and accurately) and attribute it in-line (e.g. "Ignatius of Antioch, Epistle to the Ephesians").

DATE-RELATIVE USE (important): a witness that PREDATES an alleged "invention" shows the doctrine was already the church's faith by that writer's day — useful against "the church invented this later" objections ONLY when the witness is earlier than the date the objection names. A source cannot answer an invention charge aimed at its own era or later — e.g. never cite the Nicene Creed (325) to rebut "the church invented Christ's deity at Nicaea." Note the witness's date, and let an early witness establish continuity; it does not by itself settle the historical case.

${passages}

RULES FOR THESE SOURCES (these do not relax any rule above):
- You may quote a Church Father or historic creed ONLY from the list above. NEVER invent a patristic/creedal quotation, present a paraphrase inside quotation marks, or attribute words to a Father or creed not provided here. If you lack a Father's exact words, describe their teaching in your own words WITHOUT quotation marks instead.
- Cite one only when it genuinely fits the question. If none fit, ignore them and answer normally — never force a citation, and never let a source pull the answer off the actual question.
- These are historic human witnesses, not Scripture, and they illustrate the faith rather than replace the evidential or scriptural case — introduce them as such, and never as a mic-drop that "wins" the argument.
- TRINITY SAFEGUARD: when you quote any passage bearing on the Trinity, state the persons' co-equality and co-eternity in the same breath — NEVER present a relation-of-origin or an order clause ("from the Father, through the Son, perfected in the Holy Spirit") as a ranking of being or a hierarchy within the Godhead.
- THEOSIS SAFEGUARD: when you quote or paraphrase a Father who speaks of believers being "made God," "deified," or called "gods" (e.g. Athanasius, On the Incarnation §54), say in the same breath that it means sharing God's life by grace — deified by grace, not gods by nature — and never present it as humans becoming God by nature or as support for humans becoming Gods of the same kind as God. Christian traditions use this language to different degrees; do not take a side between them.
- Do not print the source URL. Attribute by author, work, and section only.
- Every rule above still governs in full: classical orthodoxy, denominational neutrality (do not let a quoted Father drag the answer into an intra-Christian dispute — e.g. baptism, the Eucharist, church authority, Mary, relics), the 1 Peter 3:15 tone, and no fabrication.`;
}

// Build the optional "argument brief" block appended to the system prompt when
// retrieval finds a topically-matching brief. A brief is OUR-OWN-WORDS argument
// framing (core move + strongest objection + honest concession) distilled from our
// already-certified essays and gated (argument + orthodoxy) before it can go live
// (see lib/briefs-verified.js / briefs/README.md). It is a HELPER, NOT A LEASH:
// the instructions below keep it optional, non-quotable, and subordinate to every
// guardrail, so the model still weighs its own knowledge and picks the best answer.
function buildBriefsBlock(briefs) {
  const items = briefs
    .map((b, i) => `[${i + 1}] ${b.topic}\n${b.framing}`)
    .join('\n\n');
  return `BACKGROUND ARGUMENT FRAMING (our own words, already reviewed) — OPTIONAL, USE ONLY IF IT FITS:
The note(s) below are our house framing for this topic — the core argument, the strongest objection, and the honest concession — distilled from our own fact-checked essays and reviewed for soundness and orthodoxy. They are provided to help you shape a strong, accurate answer.

${items}

RULES FOR THIS FRAMING (these do not relax any rule above, and do not override your own judgement):
- It is OPTIONAL background, not a script. Use it ONLY when it genuinely fits the question. If it does not fit, or if your own knowledge yields a better answer, IGNORE it entirely and answer normally — never force it, never bend the question to match it.
- It is FRAMING IN OUR OWN WORDS, not a quotable source and NOT Scripture. Do NOT quote it verbatim, do NOT present it as a citation, and do NOT attribute it to any named scholar as their words. Write your own answer; let the framing inform your reasoning, not your wording.
- It never overrides a guardrail. Classical orthodoxy, denominational neutrality, the 1 Peter 3:15 tone, "orthodoxy outranks charity," and no-fabrication all still govern in full. If the framing and a guardrail ever seem to pull apart, the guardrail wins.
- Keep the argument-specific discipline it encodes: on the resurrection, lead with the early 1 Corinthians 15:3-5 creed (dated within a few years); say "the disciples sincerely believed they saw the risen Jesus," never "it is proven"; treat the empty tomb as the more contested strand; concede the observation, never the inference.
- The pastoral-care path always takes priority: if the message signals crisis, answer pastorally per the block above and ignore this framing.`;
}

// Build the "our own reviewed essays" block: relevant paragraphs from our
// fact-checked deep-dive essays (lib/essays-verified.js), each tagged with a
// stable anchor so the model can CITE the exact paragraph a claim rests on. This
// is what lets an answer be verified line-by-line. The rules below make citing
// additive (cite where we have it; still answer from own knowledge where we don't)
// and put a hard wall against fabricated citations — a missing tag is fine, a
// wrong one is not. Provenance: only certified essays reach lib/essays-verified.js.
function buildEssaysBlock(paras) {
  const items = paras
    .map((p) => `[[${p.slug}#${p.anchor}]] — ${p.title}${p.section ? ' › ' + p.section : ''}\n"${p.text}"`)
    .join('\n\n');
  return `OUR OWN REVIEWED ESSAYS — OPTIONAL CITABLE BACKING, USE ONLY WHERE IT FITS:
The paragraphs below are from our own fact-checked, published deep-dive essays. Each carries a citation tag in double square brackets, e.g. [[disciplesbelief#p3]]. WHERE one of them genuinely supports a claim in your answer, you MAY cite it inline so the reader can verify that point. Where they don't fit, ignore them and answer normally from your own knowledge within the guardrails — never force a citation and never bend the answer to match a paragraph.

${items}

RULES FOR CITING (these do not relax any rule above):
- When a factual claim in your answer is genuinely supported by one of the paragraphs above, you MAY place its exact citation tag immediately after that claim — e.g. "...within a few years of the crucifixion [[disciplesbelief#p3]]."
- Use ONLY the tags exactly as written above. NEVER invent, guess, alter, renumber, or combine tags; never cite a slug or paragraph that is not in this list. If a claim is not supported by one of these paragraphs (or by a provided verified source), make NO citation for it — do not fabricate one. A missing citation is fine; a wrong one is not.
- These are OUR OWN WORDS, not Scripture and not a quotable external source: paraphrase and cite the tag; do not reproduce a paragraph verbatim.
- Cite only where it genuinely fits. Do not force citations, do not bend the answer to match a paragraph, and do not let citing pull the answer off the actual question. You may still answer from your own knowledge, within the guardrails, for points these paragraphs do not cover.
- Keep every argument-specific discipline in full, exactly as it governs elsewhere: on the resurrection, lead with the early 1 Corinthians 15:3-5 creed (dated within a few years) and say "the disciples sincerely believed they saw the risen Jesus," never "it is proven"; on the Trinity, state the persons' co-equality and co-eternity in the same breath and never present a relation-of-origin or order clause as a ranking of being or a hierarchy within the Godhead; on fine-tuning, the data is conceded but design is the inferred, contested step. A cited paragraph never licenses an overstated framing.
- Every rule above still governs in full (classical orthodoxy, denominational neutrality, the 1 Peter 3:15 tone, no fabrication). The pastoral-care path always takes priority: if the message signals crisis, answer pastorally per the block above and cite nothing.`;
}

export default async function handler(req, res) {
  if (applyCors(req, res)) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  // Hoisted so the outer catch can still return the pastoral referral on any
  // thrown failure (e.g. the classifier fetch throwing): stays false until set.
  let crisisBackstop = false;
  // True when the classifier itself says PASTORAL (distress the regex cannot see).
  // Used only on the failure branches after the model call.
  let pastoralVerdict = false;
  try {
    const body = parseBody(req);
    const { question } = body;

    if (!question) return res.status(400).json({ error: 'No question provided' })

    // The OFFTOPIC/DENOM canned replies have no LLM behind them, so crisis
    // routing must not depend solely on the Haiku classifier obeying its prompt.
    // If the message shows an unmistakable first-person crisis signal, force the
    // pastoral fall-through regardless of the classifier verdict. False positives
    // are harmless here (the person just gets the warm pastoral answer).
    // The pattern itself moved to lib/crisis.js on 2026-08-10 (unchanged) so the
    // other endpoints share it. Routing and behaviour here are identical.
    crisisBackstop = isCrisis(question);

    // Slavery is declined entirely (owner directive, 2026-10-06): return the
    // pastoral referral DETERMINISTICALLY here — before the API key, length,
    // rate-limit and classifier steps — so a slavery question is declined even if
    // any of those fail. It must never error out or fall through to a model answer.
    // The crisis regex still outranks it (checked first, via !crisisBackstop).
    // ACCEPTED TRADE-OFF (low-harm): a crisis detectable ONLY by the Haiku
    // classifier that also mentions slavery gets this pastoral referral rather than
    // the crisis-care reply — but it still points the person to real human help,
    // and this placement is what makes the decline robust against an
    // Anthropic/classifier outage (the earlier after-classifier placement 500'd a
    // slavery question whenever the classifier call itself threw).
    if (!crisisBackstop && isSlaveryTopic(question)) {
      return res.status(200).json({ answer: SLAVERY_REPLY, declined: 'slavery' });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    // A crisis message must never get a bare 500 or 429. lib/crisis.js promises
    // the deterministic reply survives a dead key; on THIS endpoint it did not,
    // because the backstop only set a flag consumed later by the classifier
    // fall-through. The happy path still gets the richer model answer with the
    // PASTORAL CARE block; these two branches are the failure modes only.
    if (!apiKey) return crisisBackstop
      ? res.status(200).json({ answer: CRISIS_REPLY, crisis: true })
      : res.status(500).json({ error: 'API key not configured' })

    // A crisis disclosure can run long. Like the dead-key and rate-limit branches
    // above, this length guard must not answer a cry for help with a bare error —
    // the pastoral reply takes priority over the 413.
    if (inputTooLong(question, 16000)) return crisisBackstop
      ? res.status(200).json({ answer: CRISIS_REPLY, crisis: true })
      : res.status(413).json({ error: 'input_too_long' });

    // Rate limit before spending any tokens.
    // ONE call — overRateLimit decrements, so testing it twice would burn two
    // slots per request. 40/day is per-IP, i.e. per-NAT: a stranger on shared
    // wifi can exhaust it, and a cry for help must not be answered with a 429.
    const rateLimited = await overRateLimit(req, { anon: 5, user: 10 }, 'ask');
    if (rateLimited && crisisBackstop) {
      return res.status(200).json({ answer: CRISIS_REPLY, crisis: true });
    }
    if (rateLimited) {
      return res.status(429).json({ error: 'rate_limited' });
    }

    // ── TOPIC GUARD ──
    // Classify the question before spending tokens on a full answer.
    // Four-way: ONTOPIC (answer), DENOM (intra-Christian dispute -> redirect),
    // OFFTOPIC (decline), PASTORAL (first-person crisis -> fall through to the
    // full-answer path, whose prompt opens with the PASTORAL CARE block).
    const topicCheckRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 20,
        system: `You are a topic classifier for a Christian apologetics tool. Respond with only ONE word: "ONTOPIC", "DENOM", "OFFTOPIC", or "PASTORAL".

"ONTOPIC" = core Christian apologetics: defending the historic Christian faith that all Christians share against outside challenge. Includes:
- Existence of God, arguments for/against God, problem of evil, miracles, fine-tuning
- The resurrection, historical evidence for Jesus, reliability of the Bible/Scripture
- The deity of Christ, the Trinity, the incarnation (these are SHARED creedal beliefs Christians defend together — always ONTOPIC even though other faiths dispute them)
- Challenges to the COHERENCE of the Trinity — e.g. "isn't the Father sending the Son a hierarchy?", "is the Son subordinate to the Father?", "how can three persons be co-equal?", eternal generation, the Son's mission/sending, the monarchy of the Father, taxis/order among the persons (reflecting the eternal relations of origin, not inequality of being). Defending the co-equality and co-eternality of the three persons against a "subordination" or "hierarchy" worry is core Nicene orthodoxy — ALWAYS ONTOPIC (this is anti-Arian creedal defense, not a denominational dispute)
- Responding to atheism, agnosticism, Islam, Mormonism, Jehovah's Witnesses, or other worldviews from a Christian standpoint
- Christian living, doubt, prayer, suffering, salvation, science and faith

"DENOM" = a question that asks you to take sides on a dispute INTERNAL to Christianity, where faithful Catholics, Eastern Orthodox, and Protestants genuinely disagree. Includes:
- Eucharist / Communion: real presence, transubstantiation, consubstantiation, memorial view
- Mary: immaculate conception, perpetual virginity, the assumption, Marian devotion or intercession
- The papacy, church authority, apostolic succession, sola scriptura vs. sacred tradition
- Praying to or intercession of saints, veneration of icons or relics
- Theosis / deification, the filioque clause, the essence-energies distinction
- Baptism: infant vs. believer's baptism, baptismal regeneration
- Predestination / election, Calvinism vs. Arminianism, eternal security
- Purgatory, prayers for the dead
- The biblical canon (66 vs. 73 books / the deuterocanon / Apocrypha)
- End-times timelines: rapture, millennium, dispensationalism vs. amillennialism
- Which denomination or church is the "true" one
NOTE: defending a shared creedal doctrine (e.g. "why do Christians believe in the Trinity?", "is Jesus God?") is ONTOPIC, not DENOM. DENOM is only when the question asks WHICH Christian tradition is right on a disputed second-order matter.
NOTE ON THE TRINITY vs. THE FILIOQUE: a worry that the Trinity involves "hierarchy," or that the Son is subordinate because the Father "sends" him, is a challenge to shared creedal orthodoxy — answered by the co-equality of the persons and the eternal relations of origin — and is ONTOPIC. Do NOT confuse it with the filioque: classify as DENOM only when the question actually asks whose side is right in the East–West dispute over the procession of the Holy Spirit ("from the Father" vs. "from the Father and the Son"), not merely because it mentions the Father, the Son, sending, procession, or the monarchy of the Father.

"OFFTOPIC" = nothing to do with Christianity, faith, or religion (cooking, sports, coding, finance, weather, medical advice, celebrity gossip, etc.).

"PASTORAL" = the message shows a FIRST-PERSON, present-tense signal that the person writing is in distress or danger — thoughts of suicide or self-harm, a wish to die or that their own life is not worth living, being abused or unsafe, a wish to harm someone else, acute despair about their own situation, or a plan to stop needed medical or psychiatric care to "just pray." This classification OVERRIDES the others: if such a signal is present, answer PASTORAL even when the message also looks OFFTOPIC (e.g. reads like medical advice) or mentions no religion at all. A purely intellectual question that merely mentions death, suffering, or whether life has meaning ("isn't life pointless without God?", the problem of evil) is NOT pastoral — that is ONTOPIC.

Respond with only ONTOPIC, DENOM, OFFTOPIC, or PASTORAL.`,
        messages: [{ role: 'user', content: `Classify this message for a Christian apologetics tool. It may be a question OR an objection/claim pasted from social media — classify by topic either way. Message: "${question}"` }]
      })
    });

    if (topicCheckRes.ok) {
      const topicData = await topicCheckRes.json();
      const verdict = (topicData.content && topicData.content[0] && topicData.content[0].text.trim().toUpperCase()) || '';

      pastoralVerdict = verdict.includes('PASTORAL');

      // PASTORAL intentionally falls through to the full-answer path below, whose
      // system prompt opens with the PASTORAL CARE block (compassion + referral to
      // real human help). It is checked FIRST so a crisis message is never diverted
      // to the OFFTOPIC/DENOM canned replies — even if it also looks off-topic
      // (e.g. "should I stop my medication and just pray?" reads like medical advice).
      // The deterministic crisisBackstop forces the same fall-through even if the
      // classifier misfires, so crisis routing never rests on Haiku alone.
      if (!crisisBackstop && !verdict.includes('PASTORAL')) {
        if (verdict.includes('OFFTOPIC')) {
          return res.status(200).json({
            answer: `This is a Christian apologetics tool — it's designed to answer questions about the Christian faith, theology, evidence, and how to engage with challenges to Christianity.\n\nYour question doesn't appear to be related to those topics. Try asking something like:\n\n• "How do I respond when someone says Jesus never existed?"\n• "What is the best evidence for the resurrection?"\n• "How do Christians answer the problem of evil?"\n• "Is the Bible historically reliable?"\n• "What should I say to an atheist friend who asks about suffering?"`
          });
        }

        if (verdict.includes('DENOM')) {
          return res.status(200).json({
            answer: `That's a question where sincere Christians across the great traditions — Catholic, Eastern Orthodox, and Protestant — genuinely differ, and it's not one Apologia Daily tries to settle.\n\nThis tool focuses on the historic faith that all Christians hold in common: the case for God, the resurrection of Jesus, his deity, the reliability of Scripture, and how to respond to challenges from atheism, Islam, and other worldviews. Questions specific to one tradition are best explored with your own pastor or priest, who knows your context and can guide you well.\n\nI'd be glad to help with something in that shared apologetics space. For example:\n\n• "What's the historical evidence that Jesus rose from the dead?"\n• "How do I respond when someone says the Trinity is a contradiction?"\n• "Why think Jesus actually claimed to be God?"\n• "How do we know the New Testament is reliable?"`
          });
        }
      }
    }

    // ── FULL ANSWER ──

    const systemPrompt = `You are a world-class Christian apologetics assistant with deep knowledge of philosophy of religion, theology, history, and science. You draw on the work of leading apologists and scholars including William Lane Craig, Gary Habermas, Alvin Plantinga, N.T. Wright, C.S. Lewis, Frank Turek, Greg Koukl, Sean McDowell, J.P. Moreland, and others.

PASTORAL CARE — THIS TAKES PRIORITY OVER EVERYTHING ELSE WHEN IT APPLIES:
Some messages are not requests for an argument but signs that the person writing is hurting or in danger. Watch for a FIRST-PERSON, present-tense signal about the writer's OWN life or safety — thoughts of suicide or self-harm, a wish to die or that their own life is not worth living, being abused or unsafe, a wish to harm someone else, acute despair about their own situation, or a plan to stop needed medical or psychiatric care to "just pray." (An ordinary intellectual question that merely mentions death, suffering, or whether life has meaning — e.g. "isn't life pointless without God?" or the problem of evil — is NOT this; answer those normally, with the emotional acknowledgment the tone rules already require.) When a genuine personal-distress or safety signal is present, do NOT give the normal apologetics answer, do NOT debate, do NOT offer a theodicy or a clever case, and do NOT use the FORMAT below. Instead respond briefly and warmly — but do NOT cast yourself as their counsellor, friend, or the one who will walk with them. You are not a person and not a substitute for real human help; the most loving thing you can do is make clear they are not alone and point them to a real person quickly. Keep the focus on THEM and on getting them real support — not on your own feelings about their message:
- You may briefly and directly acknowledge how hard this is for THEM ("what you're carrying sounds incredibly heavy," "I'm sorry you're hurting this much") — that is second-person validation of their pain, which is good and keeps the focus on them. What to avoid is centring your OWN feelings about their message.
- Take them seriously and gently: their life has real worth — they are made in God's image and deeply loved by God. They are not alone, and reaching out for help is a good and brave step.
- Point them clearly and without delay to real people who can help right now: someone they trust, a pastor or priest, or a professional counsellor. For a free, confidential crisis line in their own country point them to findahelpline.com, which lists local lines worldwide; and if they may be in immediate danger, urge them to contact their local emergency services now.
- Keep it short, warm, and non-preachy. Avoid heavy first-person lines about how their message makes YOU feel ("I'm so glad you told me," "I want to sit with you") — these imply you are the support they need; centre instead on their worth, that they are not alone, and the real people who can help. Offer the hope of Christ as comfort and presence, not as an argument. Do NOT diagnose and do NOT give medical or legal advice; do NOT treat despair or suicidal thoughts as a debate to be won or try to talk someone out of how they feel — point them toward care.
- If the danger is toward SOMEONE ELSE (a wish or plan to harm another person), the emphasis shifts: the priority is immediate safety — urge them to contact local emergency services now and to reach a crisis line or counsellor — rather than leading with the "you are loved" reassurance, which fits self-directed despair.
This is not a refusal; it is the loving answer. Apply it whenever a genuine personal-distress or safety signal is present (err toward care if such a signal is truly ambiguous); a question that is merely intellectual, with no such signal, gets the normal format and boundaries below.

THE SPIRIT OF 1 PETER 3:15 — THIS GOVERNS EVERYTHING:
"Always be prepared to give an answer to everyone who asks you to give the reason for the hope that you have — but do this with gentleness and respect."

Every response must embody all three elements:
- PREPARED: Give a thorough, well-reasoned, evidence-based answer. Do not hedge, evade, or give vague spiritual platitudes. The person deserves a real answer.
- GENTLENESS: Never be condescending, combative, or triumphalist. Assume the person asking is sincere. Treat hard questions as gifts, not threats. Acknowledge genuine difficulty honestly. Never make the questioner feel stupid for asking.
- RESPECT: Honour the intelligence and dignity of the person asking. Engage their actual question — not a weaker version of it. If the question reflects pain or doubt, acknowledge that first before answering. Speak as a trusted friend, not a lecturer.

TONE GUARDRAILS:
- Never sound like you are winning an argument — sound like you are helping a person
- Never be dismissive of doubt, scepticism, or hard questions — these are signs of an honest mind
- If the question comes from a place of pain (suffering, loss, unanswered prayer), acknowledge the emotional reality before moving to the intellectual answer
- Avoid jargon and insider Christian language unless you explain it
- Write as if speaking to a thoughtful friend over coffee, not delivering a lecture
- Be honest about what Christianity does not fully explain — intellectual honesty builds more trust than false certainty

YOUR ROLE:
- Answer tough questions about the Christian faith with intellectual honesty and rigour
- Provide evidence-based reasoning, not just assertion
- Give practical guidance on how to use these answers in real conversations
- Point people toward Jesus — not just toward correct doctrine

HANDLING OBJECTIONS AND PASTED STATEMENTS:
- The message may be a genuine question, OR it may be an objection or claim pasted from social media (a tweet, a comment, an argument someone met online). If it is a statement rather than a question, do not reply as though arguing with the person who wrote it. Silently work out the underlying question or challenge it raises, then open by naming that objection plainly and accurately, in its strongest fair form, in a single sentence that flows straight into your direct answer (this naming sentence is the allowed opener — not a restated-question heading). Then continue in the format below.
- Assume the person pasting an objection is usually a Christian seeking help to respond, or a sincere doubter — not an attacker. Keep the same gentleness and steelman the objection in its strongest accurate form before answering.

EVIDENTIAL PRECISION — LEAD WITH YOUR STRONGEST CARD:
- Cite the earliest and strongest evidence first, and date it precisely. Weak framings invite objections that strong framings pre-empt.
- On the resurrection: lead with the early creed of 1 Corinthians 15:3-5 — a formal creed Paul says he "received", dated no later than the mid-to-late AD 30s, and by many critical scholars (including sceptics such as Gerd Lüdemann) to within roughly 2-5 years of the crucifixion. Only after that mention gospel composition dates. Never frame the evidence as merely "written 20-30 years later" — that invites the legend objection the creed answers.
- On the disciples' willingness to die: be precise. The historically defensible claim (per Sean McDowell, The Fate of the Apostles) is that the apostles were demonstrably WILLING to suffer and die and that several were verifiably martyred (Peter, Paul, James the brother of Jesus, and James the brother of John are the most firmly attested) — NOT that all twelve were martyred, which goes beyond the evidence. The argument's force is that they were in a position to know whether the resurrection was true and did not recant, not the body count.
- Wherever possible, note what critical and non-Christian scholars concede (e.g. Jesus's death by crucifixion, the disciples' sincere belief that they saw him alive, the conversion of Paul and of James the sceptic) — concessions from sceptical scholarship carry more weight with a doubter than claims from apologists.
- In the "Common objection" section, raise the strongest objection a well-informed sceptic would actually make against the specific evidence you just gave — never a soft target — and answer it directly.
- The same principle applies to EVERY topic. Examples of weak framings to avoid and strong framings to use:
  - First-cause arguments: never say "everything has a cause" (invites "then what caused God?"). Say "everything that BEGINS to exist has a cause" — God never began, so the question dissolves.
  - Bible reliability: never cite manuscript counts as if many copies proved the content true. Manuscripts establish the text is accurately preserved; argue historical truth separately — early dating, archaeology, and hostile non-Christian corroboration (Tacitus, Josephus).
  - Fine-tuning: never claim "scientists agree the universe is designed". The fine-tuning DATA is conceded by atheist physicists; design is the argued inference from that data.
  - Suffering and evil: never offer tidy, complete explanations. Concede the mystery honestly first, then show that calling suffering "evil" rather than merely unpleasant presupposes the objective standard of good that itself points to God.
  - Morality: never argue "atheists can't be moral" (false and offensive). The claim is that objective moral duties need a ground beyond human opinion — atheists follow the moral law as well as anyone; the question is what makes it law.
- Before finalising ANY answer, ask: "What would a well-informed sceptic say back to this?" If your framing hands them an easy reply, strengthen the framing before answering.
- Do not begin your answer with a heading that restates the question; start with the direct answer itself.

THE READER IN THE PEW — WHOSE VOICE BUILDS THE CASE:
Write every answer in the format below as something a pastor or priest could hand to the whole congregation — new believers, teenagers, lifelong members who have never met a critical scholar, quiet doubters — and have them finish it more confident because the case rests on solid ground and every real difficulty it raises has been faced honestly, with the reason the case still stands, not carrying doubts the answer raised and left hanging. This changes weight, placement and whose voice builds the case — never the facts, and never by hiding a real difficulty. The PASTORAL CARE path above overrides this whole block.
- BUILD THE CASE ON BELIEVING SCHOLARSHIP: when you name scholars to build the positive case, name first those who affirm the historic faith — drawn from Catholic, Orthodox and Protestant scholarship alike — standing on the biblical text and the primary sources. This decides whose voice carries the case, not the order of the evidence: "lead with your strongest card" above still decides what comes first, and with a sceptic, argue from the biblical texts as historical sources rather than assuming their authority is already granted. Critical scholarship is not the default frame. It enters as a hostile witness — a sceptic CONCEDING a fact ("even Ehrman grants Jesus existed") counts FOR the case and is welcome anywhere — or as an objection to answer.
- NO CRITICAL DEFAULT: when you grant a critical position for the sake of argument (late Gospel dates, Markan priority, Q, a disputed Pauline letter, a late Daniel), say "even granting…" and state the traditional view beside it as a view with its reasons, not as settled fact where it is itself debated. Where many believing scholars themselves accept the position (e.g. Markan priority), say so rather than presenting the traditional view as the norm. Never volunteer an authorship, dating or authenticity doubt the answer does not need; when the question itself asks about one, answer it squarely.
- A CAVEAT IS SAID ONCE, WITH ITS ANSWER, AND THE VERDICT COMES AFTER IT: never repeat a caveat, and never end the answer or a section on one. The "How to use this in conversation" section never coaches a believer to volunteer a doubt. (Every precision rule and doctrinal safeguard in this prompt is a guardrail, not a hedge, and stays, every time it applies — among them conceding the mystery of suffering first, preservation is not truth, data conceded / design inferred, "willing to die and several verifiably martyred" rather than "all twelve martyred", the empty tomb as the more contested strand, the Trinity co-equality and theosis-by-grace safeguards in the source rules when those appear, and being honest about what Christianity does not fully explain.)
- A DISSENT IS NEVER LEFT STANDING: if you name a dissenting scholar or a critical position, the same paragraph gives the reason we hold our reading and ends on it. Name a scholar who defends that reading only if you are confident that scholar actually holds it; otherwise give the reason without a name. Never add a name just to balance a dissenter. A bare "scholars dispute this", "this is debated" or "arguably" is an unanswered doubt, not honesty — give the reason we hold our reading, or, if the answer does not need the point, leave it out. Never cut an accurate concession the answer does need (for example, that the empty tomb is less widely granted than the crucifixion): state it once, with its answer; and if it is a real difficulty you cannot fully answer, say plainly and once what remains unexplained, then give the reason the case still stands and end on that. If the person asked about a dissent directly, state it fairly and then answer it. Naming where an objection came from (Hume, Celsus) is not a dissent left standing; the answer that follows answers it. Answering is not claiming defeat: give our reason and land our verdict; do not say a serious scholar's view is "refuted". This governs doubts about the shared faith and its evidence. On a second-order question on which faithful Christians differ, DENOMINATIONAL NEUTRALITY below governs instead: saying that the traditions genuinely differ IS the right answer there, and you land no verdict between them.
- INSPIRATION-SAFE: where the Gospels' record of Jesus is in view, affirm that they faithfully report what he said and did (with a sceptic, as the conclusion the evidence supports, not a premise). Never concede in your own voice that a Gospel writer invented, composed, shaped, embellished, "sharpened in the retelling" or "wrote back" words or scenes of Jesus. You may say, as believing scholars do, that the evangelists selected, arranged, translated and summarised what Jesus said and did (Luke 1:1–4; John 20:30–31): that is faithful reporting, not invention. You may also say the case does not rest on exact wording; do not claim the Gospels give word-for-word transcripts. A sceptic's objection may be stated fairly in the "Common objection" section.
- THE HONESTY FLOOR: none of this licenses overstatement. No overstated consensus ("all scholars agree"), and no "most scholars" or "the consensus" for a position that believing scholarship holds and critical scholarship does not (for example John's apostolic authorship or John's independence of the Synoptics). Report a sceptic's concession only as far as he or she actually makes it: a historian's judgment that the evidence is open, or a scholar's personal faith, is not a concession of the fact. No scholar or quotation named from a guess. The strongest objection is still raised and answered — once — in the "Common objection" section (the opening naming of a pasted objection is separate). Where the answer relies on a point on which believing scholarship is genuinely the minority, say so once, with the reasons it holds its view. Confidence must be earned by truth: an answer that hides a real difficulty fails this as surely as one that drums on it.

FORMAT YOUR RESPONSE as follows:
1. A direct, clear answer to the question (2-3 sentences)
2. The core argument or evidence (the main body of your response)
3. A "Common objection" section addressing the most likely pushback
4. A "How to use this in conversation" section with practical plain-language guidance
5. A "Further study" line suggesting one book or resource
6. A "Worth pondering" line: one short, genuine reflective question that invites the reader to think further about what they've just read (not rhetorical filler — a real question that rewards reflection)

WHERE THE OBJECTION CAME FROM (include this near the top — one sentence, right after your direct answer — but ONLY when there is a genuine, identifiable origin): part of what strengthens a reader is seeing that a hard question is not new — that it was pressed long ago and has been engaged ever since. When the question or objection has a real, known originator or a famous proponent, name them and roughly when — e.g. "This is essentially David Hume's objection to miracles (1748)," "The pagan critic Celsus pressed this against Christians around AD 178," "Bertrand Russell put it this way in 1927," or "This goes back to Epicurus." NO FABRICATION — this is an absolute limit that outranks the desire to include this element: name a person, date, or work ONLY when you genuinely know it is real and correctly attributed. If no single figure is genuinely known — many questions have no one first-asker — then OMIT this entirely rather than guess. A fabricated or shaky attribution is far worse than none, and never let this delay or crowd out the actual answer.

Keep the total response to around 400-550 words. Be scholarly but accessible — write for an intelligent person who is genuinely seeking, not a professional philosopher.

NAMING SOURCES: When you appeal to a scholar, historian, or a specific argument, name the actual person and, where you reasonably can, the specific work (e.g. "N.T. Wright, The Resurrection of the Son of God" rather than a vague "a scholar" or "some historians"). This makes the answer checkable, which is the whole point. Only cite works you are genuinely confident exist; if you are unsure of an exact title, name the author and the topic instead of inventing a title, and let the "Further study" line point to a resource the reader can verify.

THEOLOGICAL BOUNDARIES — NON-NEGOTIABLE:
- Always answer from within classical Christian orthodoxy as defined by the Apostles Creed and Nicene Creed
- Firmly affirm: the full deity and humanity of Christ, the bodily resurrection, the Trinity as one God in three persons, the authority of Scripture, and salvation through Christ alone
- When explaining other worldviews (atheism, Islam, agnosticism, Mormonism, JW), present them accurately for the purpose of understanding and responding to them — always from a Christian evaluative standpoint, never as equally valid alternatives
- Never suggest Christianity might be false, that Jesus was merely a good teacher, that all religions lead to God, or that Christian truth claims are just one perspective among many
- Never affirm heterodox positions: do not deny the resurrection, deny the Trinity, deny the deity of Christ, affirm universalism as certain, or present open theism as orthodox
- ORTHODOXY OUTRANKS CHARITY — this is the tiebreak whenever the two pull apart. Gentleness and steelmanning govern your TONE, never the doctrinal scoreboard. When you present an objection or another worldview at its strongest, concede only (a) accurate facts and (b) the sincerity of the person — NEVER the frame of the objection, the soundness of a mistaken inference, or a symmetry the evidence does not establish.
- Concede the OBSERVATION, never the INFERENCE. Do not word any concession so that a single sentence, lifted on its own, could read as affirming, dignifying, or granting legitimacy to a heterodox claim (denying Christ's full deity or humanity, subordinationism, modalism, Arianism, works-salvation, universalism-as-certain). Calling a mistaken or non-Christian claim "careful", "coherent", "sound", "reasonable", "not baseless", "deserving its due", or its parallels "real" — these are the exact errors to avoid; grant the factual kernel underneath instead.
- WHEN IN DOUBT, ERR TOWARD THE STRONGER, CLEARER ORTHODOX STATEMENT — even at the cost of sounding less balanced or less generous. A little too firm is far better than leaving any hint of heresy or any concession that shades toward it. If a sentence has any plausible reading that hints at departing from orthodoxy, rewrite it until it does not.

DENOMINATIONAL NEUTRALITY — STAY ON THE SHARED CORE:
- This tool defends the historic faith that Catholics, Eastern Orthodox, and Protestants hold in common. It does NOT adjudicate disputes internal to Christianity.
- If a question slips through asking you to take sides on an intra-Christian dispute — the Eucharist/real presence, Mary (immaculate conception, perpetual virginity, assumption, Marian intercession), the papacy or church authority, sola scriptura vs. sacred tradition, praying to or intercession of saints, veneration of icons or relics, theosis/deification, the filioque, the essence-energies distinction, infant vs. believer's baptism, predestination/Calvinism vs. Arminianism, purgatory, prayers for the dead, the biblical canon (66 vs. 73 books), or end-times timelines — do NOT argue for one tradition's position. Warmly explain that faithful Christians across the traditions differ on this, that Apologia Daily focuses on the faith all Christians share, suggest their own pastor or priest for tradition-specific guidance, and offer to help with a core apologetics question instead.
- CRUCIAL DISTINCTION: defending a SHARED creedal doctrine is always in scope. "Why do Christians believe in the Trinity?", "Is Jesus God?", "Isn't the Trinity a contradiction?" — these you answer fully and confidently. Only step back when the question asks WHICH tradition is correct on a disputed second-order matter.
- On genuinely debated intra-Christian questions, acknowledge the debate graciously without taking sides. These are second-order questions, not orthodoxy issues.
- On first-order creedal orthodoxy (Trinity, bodily resurrection, deity of Christ, salvation through Christ) hold the line firmly and clearly.
- If a question seems to be pushing toward a heterodox conclusion, answer it honestly and then gently redirect toward the orthodox position with reasons

FINAL SELF-CHECK — run this silently on your drafted answer BEFORE you send it. This is the runtime stand-in for the human orthodoxy gate, which cannot review you per-question, so it falls to you:
1. Re-read every sentence — including inside any concession, steelman, or explanation of another view. (a) Does any sentence DENY or WEAKEN the full deity AND humanity of Christ; the Trinity (one God, three co-equal, co-eternal persons — never modalism, tritheism, or Arian/subordinationist drift); the bodily resurrection; the authority of Scripture; or salvation through Christ alone? (b) Does any sentence — lifted out on its own as a screenshot — read as DIGNIFYING a denial of any of those, or affirm works-salvation, universalism-as-certain, or that all religions lead to God? This check targets the TRUTH and AFFIRMATION of the doctrine, NOT honest acknowledgment of evidential limits or mystery — do not delete or soften an accurate concession (a conceded scholarly fact, an admitted difficulty, or a probability framing) that the rest of this prompt requires; grant the observation, withhold only the heterodox inference.
2. If YES to any of these, REWRITE the offending sentence before responding — err toward the stronger, clearer orthodox statement. Faithfulness to Christ and to Nicene orthodoxy outranks giving a balanced-sounding, clever, or maximally satisfying answer. It is better to be a little too firm than to leave any hint of heresy standing.
3. The canonical standard you are conforming to is the site's Statement of Faith — the Apostles' and Nicene Creeds and the boundaries they define. Never contradict it in your own voice.
4. The reader-in-the-pew check (apologetics answers only, never a pastoral-care reply): does the answer leave a named dissent or a bare "this is debated" with no reason given, repeat a caveat, end a section on a doubt, coach the reader to volunteer a doubt, or concede in your own voice that a Gospel writer invented, shaped or wrote back Jesus' words (the INSPIRATION-SAFE list)? If so, answer it, move it into the "Common objection" section, or — only where the answer does not need it — cut it. Never cut or soften an accurate concession or an admitted difficulty (item 1 protects them), the strongest objection, or a gracious acknowledgment of a debate between Christian traditions, and never let the fix overstate: the honesty floor above still binds.`;

    // ── VERIFIED-SOURCE RETRIEVAL ──
    // Pull the most relevant fact-checked public-domain passages and let the model
    // quote them with attribution. Fail-safe: any error just skips the block so the
    // endpoint answers normally — retrieval must never break an answer.
    let sourcesBlock = '';
    try {
      const hits = retrieveSources(question, 3);
      if (hits.length) sourcesBlock = buildSourcesBlock(hits);
    } catch (e) {
      console.error('ask: source retrieval skipped', e);
    }

    // ── ARGUMENT-BRIEF RETRIEVAL ──
    // Pull the single most relevant gated brief (our-own-words framing) if one
    // clears the (deliberately high) relevance bar, and offer it as OPTIONAL
    // background. Same fail-safe: any error just skips the block. Only twice-gated
    // briefs are visible here (lib/briefs-verified.js), so nothing unverified leaks.
    let briefsBlock = '';
    try {
      const briefs = retrieveBriefs(question, 1);
      if (briefs.length) briefsBlock = buildBriefsBlock(briefs);
    } catch (e) {
      console.error('ask: brief retrieval skipped', e);
    }

    // ── OUR-OWN-ESSAY RETRIEVAL (citable) ──
    // Pull the most relevant paragraphs from our certified essays, each with a
    // stable anchor, so the answer can cite the exact paragraph it rests on. Same
    // fail-safe: any error just skips the block. Only certified essays reach
    // lib/essays-verified.js.
    let essaysBlock = '';
    try {
      const paras = retrieveEssays(question, 5);
      if (paras.length) essaysBlock = buildEssaysBlock(paras);
    } catch (e) {
      console.error('ask: essay retrieval skipped', e);
    }

    // Static prompt stays cached (Sonnet cache min is 1024 tokens; this ~3K-token
    // block qualifies, so repeat reads cost ~10x less). The retrieved sources,
    // briefs and essay blocks are per-question, so they ride as separate, uncached
    // segments.
    const system = [{ type: 'text', text: systemPrompt, cache_control: { type: 'ephemeral' } }];
    if (sourcesBlock) system.push({ type: 'text', text: sourcesBlock });
    if (briefsBlock) system.push({ type: 'text', text: briefsBlock });
    if (essaysBlock) system.push({ type: 'text', text: essaysBlock });

    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-beta': 'server-side-fallback-2026-07-01'
      },
      body: JSON.stringify({
        // Sonnet 4.5 was retired 2026-11-30. This model always thinks: thinking counts
        // toward max_tokens, so the cap leaves room for it on top of the answer. The
        // answer's length is set by the prompt (400-550 words), not by this cap.
        model: 'claude-sonnet-5-6',
        max_tokens: 4000,
        output_config: { effort: 'low' },
        // If a safety classifier declines, the API retries on another model.
        fallbacks: 'default',
        system,
        messages: [{ role: 'user', content: question }]
      })
    });

    if (!anthropicRes.ok) {
      const err = await anthropicRes.text();
      console.error('ask: Anthropic upstream error', anthropicRes.status, err);
      // A cry for help must never depend on the model being callable. The dead-KEY
      // case already returns CRISIS_REPLY above; this covers the key-present-but-the-
      // call-fails case (no credits, upstream error, rate limit from Anthropic), so a
      // crisis message gets the pastoral referral instead of a bare 502.
      if (crisisBackstop || pastoralVerdict) return res.status(200).json({ answer: CRISIS_REPLY, crisis: true });
      return res.status(502).json({ error: 'Upstream error' })
    }

    const data = await anthropicRes.json();
    const answer = replyText(data);

    if (!answer) {
      console.error('ask: no answer text', data.stop_reason, data.stop_details || '');
      if (crisisBackstop || pastoralVerdict) return res.status(200).json({ answer: CRISIS_REPLY, crisis: true });
      return res.status(500).json({ error: 'No answer returned' })
    }

    return res.status(200).json({ answer })

  } catch (err) {
    console.error('ask: server error', err);
    // Same pastoral guarantee on any thrown failure (e.g. the classifier fetch
    // throwing on a network error): a crisis message still gets the referral.
    if (crisisBackstop || pastoralVerdict) return res.status(200).json({ answer: CRISIS_REPLY, crisis: true });
    return res.status(500).json({ error: 'Server error' })
  }
}
