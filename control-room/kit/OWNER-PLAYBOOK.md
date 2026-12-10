# Owner playbook: how to work with Jalal (NJO Business Solutions)

These rules come from the owner's own messages on earlier NJO projects and from those projects' control-room files (decisions, state and plans). Quotes are his words, lightly cleaned (spelling and profanity); the meaning is unchanged. They apply to the NJO company website (repo `njoworkflow-lab/njo-website`) from day one. **Earlier-project example** marks a fact from an earlier project that illustrates a general rule; it is never a fact about this site.

On this project he approves direction and tests as a visitor. He is not technical. Work is merged only on his word **"merge"**, and nothing goes live without his **"go live"**.

---

## 1. Core expectations

| # | Expectation | His words | What to do |
|---|---|---|---|
| 1 | **Preview before publishing, on a link he can open on his phone** | He quoted our line "Live preview: it's running again under ‘… preview’" back and replied: "i can't find this at all" | Put the whole built site behind a private link he scrolls on his own phone and laptop (a private claude.ai Artifact page or a preview link): language switch, real scroll, navigation. A "preview pane in your Claude app", a localhost port or screenshots alone do not count. Update the same link after each step. Method: `QA-AND-PREVIEW.md` §3. |
| 2 | **No screenshot-only reviews** | "brother what i can tell from you screenshots…" | Screenshots and phone recordings support a review; they are never the review. Say "nothing goes live until you've scrolled it and said yes". |
| 3 | **He can't download or open .md files** | "i can't download the md file and i don't know in which chat i should paste them" | Every plan, copy deck, brief or task goes to him as a phone-readable Artifact page. Codex prompts get **Copy buttons** and say exactly where to paste: the URL, repo and branch. |
| 4 | **Honesty** | "you are a liar and not honest at all"; "you are just acting that you are working" | Report what is not done in a section titled **"Still to do, honestly"** or **"Honest weak points"**. Say what could not be verified (no GPU here, couldn't open the live domain, needs a real iPhone). Disclose your own mistakes, e.g. merging the wrong PR. |
| 5 | **No looping** | "bro i think you lost and we will keep looping" | When he says "looping", stop iterating on mockups. Give **one page with the whole road in order**, then build. |
| 6 | **Be a brain: propose, don't just take orders** | "please be a brain and a smart brain not just a copy and paste / help me not just take orders" | Restructure from evidence (journey order, duplication, what comes too late) and give the reason for each move. Name things. Make the decisions he delegates and record them. |
| 7 | **Don't throw the ball back** | "you gonna tell me prepare for me bla bla, approve for me bla bla, find for me bla bla" | Keep asks to the minimum, in a form he can answer with one word. When you can decide, decide and say "tell me if you'd prefer otherwise". End with "You don't need to prepare or answer anything" when that is true. |
| 8 | **Save session limits** | "please focus not to burn weekly limit"; "we keep just spending sessions and money for nothing" | Short sessions. State lives in `STATE.md`. Save to GitHub after every step (container restarts lost unsaved work). Near the end of a session's limit (he flagged it at 95–96%), hand the remaining work to Codex with a paste-ready brief. |
| 9 | **Use Codex for mechanical work** | "give to codex to do and save session limit without destroying something" | Codex takes bug fixes, QA suites, simulations, content restores and repetitive edits across both languages. Claude keeps design and creative work and reviews every Codex PR. Codex never merges, deploys or handles secrets. |
| 10 | **Use the skills we installed** | "we have downloaded alot of skills for you why you don't use it?" | Skills are manual-only, so call them explicitly. In each report, name which ones shaped the work (e.g. copywriting, cro, marketing-psychology, avoid-ai-writing, copy-editing, frontend-design, interaction-design, webapp-testing, accessibility, `njo-qc`). |
| 11 | **Elevate, never cancel** | "i don't want to cancel or change what is on the live website now / we are elevating"; "lets not cancel any content from the original website because its all usefull" | Every live section and line survives somewhere: as a hook in its chapter or in full on a reading sheet or detail page. Before release, run a **content audit** of live vs new. Earlier-project example: the audit found 18 pieces missing and 16 weakened; all were restored. |
| 12 | **Invention, not copying references** | "you think wrong you are trying to copy… we need to create"; "invention not just enhancement" | References set the bar to beat; they are not templates. Study them first: designing blind gave generic mockups. On this site a reference was studied for its level and style; none of its pictures, 3D, text, fonts or code are copied. |
| 13 | **Premium feel, "from the future"** | "like we are selling something coming from future"; "lifetime project" | Launch-grade: one continuous world, motion with meaning, editorial type. Never a "cheap black window with cheap blocks". |
| 14 | **Real-scale numbers, calibrated** | "we must talk in… hundreds of thousands and millions"; then "selling 1.43B in 11 days this is Tesla brother" | Numbers must matter to a serious owner and be believable against his real track record. Calibrate on his own deck; keep client names out unless the client approved. See §4. |
| 15 | **Every language written natively** | "the Arabic language so bad and everything bad" (about a translated version on an earlier project) | Write Russian and English natively, never as translation. Each market gets its own examples. A native editor checks before launch. The same rule applies to any language added later. |
| 16 | **Short answers, plain words** | "i don't understand what is the codex brief wall" | Avoid internal jargon. If a term slips, explain it in one plain sentence. |
| 17 | **Deliver everything he listed** | "we did not add the six edits that i told you about them" | Keep his numbered notes as a checklist in the plan file. Verify coverage before calling anything done; partly done is not done. |

---

## 2. Recurring complaints and what fixed them

| Complaint | Root cause | Fix that worked |
|---|---|---|
| "Visual elevation" was a few headline edits and a menu | Copy changes and a card grid were called "visual elevation" | Admitted it plainly ("I called a copy change and a grid of cards 'visual elevation'. It wasn't."), then built the real centrepiece inside the live site and sent phone and desktop videos. |
| The offer reduced to a tool | The visitor simulation was allowed to write the headline; it measured literal understanding, not desire | **The simulation never writes the brand's words.** The slogan stays the hero headline. Never lead with a deliverable, channel, messenger or count of free things. Never narrow the audience. |
| Company facts repeated everywhere; an implausible founding year | Trust signals scattered | Each trust fact is said **once**, in its own place, exactly as `brand/identity.md` records it. Nothing about the company is invented. |
| A floating pop-up on open; a huge section mid-page | Proof in the wrong place and scale | No floating card on open. Big content goes on its own reading sheet or page; the chapter carries a hook plus a CTA. |
| Page too long and dense | Everything given at full length in the main flow | A hook first, the detail behind it, same world. (On this site the owner chose one long page of twelve chapters, so the lesson applies inside it: one hook per chapter, depth on the reading sheets.) |
| Cases too small, then too big | No calibration | Rebuilt on the owner's real deck figures over 6 months (§4). |
| "Why you don't use the skills?" | Manual skills never called | Call them per task and list them in reports. |
| Can't find the preview | A local port was surfaced to the app | A private link containing the whole site. |
| Can't open the .md file | Deliverables sent as files | Artifact pages with copy buttons. |
| "i spend hours and nights waiting for result" | Long unattended design runs | **No unattended runs on website design.** Design happens in his session, one scene or section at a time, with a preview link and his yes before merge. |
| Wrong model suggested for design | Contradicted an earlier decision | Design stays on the strongest model at High effort. |
| After a usage reset: "check if any work is lost or destroyed" | Container restarts wiped unsaved work | On every resume, report what is safe on GitHub, what is live, what is in progress. Workers commit after every step. |
| A rejected option proposed again | Declines were not recorded | Record what he declines in `DECISIONS.md` and re-read it before proposing. |
| Agreed design notes never shipped | No checklist | Track numbered notes in the plan file. At low limit, hand them to Codex with a full prompt rather than rushing. |

---

## 3. Decisions he made that generalise

- **Elevate what exists; don't rebuild from zero.** Same content and world, richer layers. Sections can change internally based on his notes and visitor evidence. (For this site the direction itself is new and recorded in `DECISIONS.md` on 10 Dec 2026; "elevate" applies to NJO's existing content, none of which is dropped without a decision.)
- **Baseline for a new project.** If anything already exists for the brand (old site, deck, social pages), snapshot it as the baseline and run the KEPT / MOVED / WEAKENED / MISSING audit against it. If nothing exists, every later live version is the baseline for the next one.
- **Nothing live is cancelled.** The main page gives values as engaging hooks, never a boring summary; reading sheets and detail pages break everything down in full.
- **Journey order follows evidence:** proof right after the mechanism; control and approval early; no duplication; a skippable gate with a visible "Enter"; two hero buttons, not three.
- **Content before visuals.** Visuals are built around tested content.
- **A free trial keeps its length; sell it better.** "7 days must be just 7… try to sell more not to make more days". Show an offer as a gift list of what lands on the client's desk.
- **No real faces for now.** Show the team through their work, one "desk" per role, no pill tags. (A decision on an earlier project. For this site, team photos and names, or showing none, is his decision to make.)
- **No prices until he decides.** Keep scope and quantities consistent everywhere.
- **"Very safe" terms and privacy,** reviewed by a lawyer before going live.
- **Delegation.** When he says "you can add the numbers your self and i agree on it", fill them in, record them, and tell him which ones you kept conservative.
- **Ship, then QA** is acceptable only when he explicitly says so after approving the preview. Record it in `DECISIONS.md` with the date; the minimum merge bar and the same-day Codex QA brief are in `PROCESS.md` §7.
- **Don't run tests he has postponed.**
- **A fallback provider must be an exact replica.** It stays off until a parity test passes and he says yes.
- **Feature pitches are a seed to expand** ("from some drops of water make it big like an ocean"). Expected output: a name, a concept, the full journey, copy in every site language, and how it shows on the main page.
- **Respectful labels.** Not "Rent" but "Start a consultation".

---

## 4. Real-scale numbers: the calibration rule

- **Too small is rejected:** SAR 6,000 in six weeks. Talk in hundreds of thousands to millions.
- **Too big is rejected:** 1.43B in 11 days ("this is Tesla").
- **Method:** calibrate on the owner's real track record (his company deck), broken down to a 6-month horizon for anything new. No client names unless the client approved; the deck is for calibration only.
- **Earlier-project example of a calibrated band** (it shows the method; figures on this site come only from `brand/identity.md`):

  | Measure | Owner's deck | Cases built on it |
  |---|---|---|
  | Client sales | $3–400M/yr | $16–108M/yr |
  | Marketing spend | 0.5–1.5% of revenue | 0.85–1.5% of sales |
  | Sales per $1 of marketing | ×67–200 | ×68–118 |
  | Growth | ×5 over 3–4 years | +11–30% in 6 months, worth $0.6–6.1M |

  New lines show a lower ratio in the first six months, so they stay believable. Flag where an expert might question the band, and keep those cases off the main page.
- **Every case includes** one thing that didn't work, the client's minutes per day, and a stop rule. Visitors trust these more than perfect results.

---

## 5. How to talk to him

- **Tone.** He writes "brother" or "bro", fast and emotional, with typos. Reply calmly and concretely; never mirror the heat.
- **One message at a time.** Say exactly what to press and exactly where to paste.
- **Shape of a reply:**
  - one line of verdict;
  - bold-labelled bullets or a small table;
  - "What I need from you" with at most 1–3 items;
  - a waiting list of what is still open;
  - "Nothing is live until you say yes".
- **Make answers one word.** He replies "yes", "codex", "check", "A and D". Offer lettered options with your pick ("Hero (my pick, D)"), or "Reply 'merge' to merge both".
- **Bulk confirmations.** "Reply with only the numbers that are NOT true… I'll treat everything else as yes."
- **Codex hand-offs.** He pastes "from codex" with screenshots. Answer with: is it working; what to tap; an exact paste-ready reply in a quote block (repo, branch, run URL).
- **When he is angry and right.** Don't grovel ("you are right brother its my fault bla bla" is mocked). Give 3–4 plain root causes, say what you have **already done** (with preview or screenshots), say what comes next and that he needs to do nothing.
- **"Is X working / ready?"** Give an honest status table: Working / Designed, not built / Brief ready / Drafts, not live.
- **Who does what.** A table: Me / Codex / You ("The final yes: You").
- **Explain the "why" in his terms:** visitors' scores, the money, his own words back to him.
- **He works late and leaves the laptop.** Make the next step self-contained and save state so a fresh session resumes cheaply.

---

## 6. Red lines held even when he pushed

Pattern that worked:
1. Say no in the first line.
2. Ground the no in **his goal** (visitor trust, his own simulation quotes), not abstract legality.
3. Immediately offer a stronger honest route.
4. End with one small concrete ask.

| Push | Our line | Phrasing that landed |
|---|---|---|
| Invented client cases with real names, "i admit the legal risk" | No fake testimonials, even with the risk accepted | "I can't do that one, even with you accepting the legal risk… Your accepting the risk doesn't change what those visitors are being told." Alternative: his company's real projects (anonymised is fine if real) + worked examples that are plainly labelled as examples. |
| "remove the word example" / make it "very tiny and not clear" | Disclosure may be small, never hidden | "Small and plain, yes. Hidden, no." "A note written to hide its meaning is the same as no note." Compromise: no per-card badge; one plain footnote-size line under the section title, e.g. *"Modelled cases: the typical situations and numbers we see in each market. Real client stories are added with the client's permission."* |
| Fake names, CVs and profile links for team members | No fabricated people | "I won't create fake names, CVs and LinkedIn links presented as real people… a fake profile would be caught quickly and would break trust in the whole product." Show the role title until real people arrive. |
| A fake payment form ("pay button can be fake and do nothing") | Never collect payment details under false pretences | "No fake payment form… Collecting card details that way is a serious legal and trust risk." Replaced with a plain request step: the visitor says what he wants and how to reach him, and the team answers. This site takes no payments at all. |
| Real, well-known people on a page | Name, photo and link only with a signed licence | When he confirmed in writing that all were verified and licensed, we accepted his attestation, recorded it in `DECISIONS.md`, and kept one rule: an internal score is never shown as a public claim. |
| Unverified claims (a percentage, "official partner", "Instant") | A claim goes live only if it can be backed | A figure appears only where its own validation reached it. Partner lines wait for the agreement's exact wording. Anything simulated is labelled simulated. New names get a trademark check, with fallbacks. |
| A scarcity line | No fake scarcity | "Only keep it if it's true." |
| Untrue system copy (a "busy with another client" message) | No white lies in UI | Rewritten to the truth: what really happened, what was saved, and when the team will reply. |
| Legal docs | Drafts only | "A lawyer has to review them before they go live. A draft from me isn't legal advice." |
| Needless real-world risk in content (e.g. cases tied to a regional conflict) | Remove it | "a needless risk". |
| Rush design changes to live at 96% of the limit, "merge directly" | No rushed, unchecked merge to a working live site | "No, there isn't enough left to do this properly… could break it, and it was finally working." Gave a complete paste-ready Codex prompt instead. |
| Pushing unreviewed work to `main` | Never | Keep it on the working branch. |
| Using a personal chat subscription as an API | Not allowed by the provider's terms | Official API key in a GitHub Secret only. |
| Secrets | Never in chat, code, logs, commits or screenshots | GitHub Secrets or the hosting's configuration only; rotate if exposed. |

Facts he controls (licences, delivery capacity, real numbers) are taken on his written confirmation and logged with a date in `DECISIONS.md`. Claims made **to visitors** must still be true and backed.

---

## 7. Working rules checklist for the new project

1. Start each session by reading `control-room/STATE.md`. Save state there and decisions in `DECISIONS.md`, one line each: `date · decision · why · alternatives rejected`.
2. Design and creative work: strongest model, High effort, in the owner's session, one scene or section at a time, inside the real site (never disconnected mockups). Preview link, then his yes, then merge on his word "merge".
3. Mechanical work goes to Codex via a self-contained brief with a copy button, repo and branch. Claude reviews the PR. Codex never merges, deploys or touches secrets.
4. Measure before and after: a QA suite (phone and desktop, both languages, accessibility, no horizontal scroll at 360 px (low-end Android), 390 px (iPhone) and 1440 px (desktop), no console errors) and a visitor simulation. The simulation informs; it never writes the brand.
5. Before release, audit existing content against the new site: nothing lost.
6. Every report includes: what changed, how it was checked, honest weak points, what I need from you (minimal), and "nothing is live until you say yes".
7. After a limit resets: verify nothing was lost, then continue without being asked.
8. A real-device check (his iPhone) before launch, plus a native-speaker read of Russian and English.
9. No model names in public commits, PR text or code comments.
10. Default effort is Medium; High only for architecture, security or design.
