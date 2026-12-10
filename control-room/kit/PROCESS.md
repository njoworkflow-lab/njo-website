# Process: control room, routing, briefs, QC, handoff, git, go-live

How the owner (Jalal, NJO Business Solutions) runs a premium website project with Claude and Codex. The rules were learned on earlier projects and apply to the NJO company website (repo `njoworkflow-lab/njo-website`, private). "Earlier project" marks an example from that work.

The house skills carry the current procedure: `njo-route`, `njo-brief`, `njo-qc`, `njo-handoff`, `njo-motion`, `njo-art-judge`. This file explains the reasoning behind them. Where a skill and this file disagree, the skill wins and this file is corrected.

---

## 1. The control-room model

One **control room** session plans, decides, writes briefs, routes work to the cheapest capable worker and checks quality. Other sessions and tools do the heavy execution. (`control-room/README.md`)

### The 12 lessons
1. The cost unit is an accepted result, not a token price. A cheap route that fails review costs more than a strong route that passes first time.
2. Long chats burn the most limit and lose the thread. Keep state in files so a fresh session starts cheap.
3. Separate the roles: lead (plans, decides, reviews), critic (challenges), implementer (builds), verifier (tests).
4. Effort is a cost dial: Medium by default, High for hard work, anything higher only when a measured test shows a gain.
5. Write a self-contained brief before delegating.
6. Delegate only bounded, checkable work. Ambiguous decisions stay in the control room.
7. Debate before building when a decision is expensive. A different model challenges the plan; its findings are evidence to check, not orders.
8. Verify independently. A worker's own "done" and its own tests are not proof.
9. Skills are versioned procedures, but each adds context. Install selectively.
10. Add a platform only when it owns a clear role: Claude for lead and review, Codex for building, the image tool for generated art.
11. Plan around the reset. Prepare 3–6 independent briefs before the weekly reset, then run them in parallel.
12. Keep secrets out of chats, prompts, screenshots and repos.

### Roles

| Role | Who | Model tier |
|---|---|---|
| Control room (lead) | Main Claude session | Mid tier at Medium by default; the strongest tier for scenes, the 3D stage, architecture, security, risky reviews and all design work |
| Readers | Subagents | Small or mid tier, set in `.claude/settings.json` |
| Implementer | Codex on the GitHub repo, or a Claude worker session | Its default coding model, or the mid tier at Medium |
| Critic | Codex, or a fresh Claude session | A different model from the author |
| Art judge | Control room with `njo-art-judge`, a fresh subagent as blind second judge | Strong tier |
| Verifier | Tests, GitHub Actions, live checks, a real browser, the owner's own phone and laptop | — |
| Owner | Jalal | Approves direction, tests as a visitor, says "merge" and says "go live" |

The exact model for each tier is kept in `njo-route` ("Accounts"), for the operator only. Model names never go into commits, PR text, code comments or visible copy.

### The loop for every piece of work
1. **Idea → decision.** Ask at most 2 questions; record the decision in `control-room/DECISIONS.md`.
2. **Route** with `njo-route` (§2).
3. **Brief** with `njo-brief` (§3), as a GitHub issue or as text for Codex.
4. **Execute.** The worker builds on a branch and opens a PR.
5. **Verify.** Tests and Actions run; visible changes are opened in a real browser; generated art goes through `njo-art-judge`.
6. **QC** with `njo-qc` (§4).
7. **Merge on the owner's word "merge"; deploy on his "go live"; log.** `njo-handoff` (§5) updates `STATE.md`.

### Owner rules for website design
- **No unattended runs on the website.** An unattended batch redesign was rejected and reverted on an earlier project.
- Design and creative work happens in the owner's control-room session on the strongest model at High, one scene or section at a time.
- Each scene or section gets a preview link and the owner's yes before any merge.
- No two sessions edit the same files: split work by lane. On an earlier project Codex first built only the parts with no design in them; later it did website fixes from very precise briefs.
- **Gates per staged section:** worker PR → control-room review → preview link → QA → simulation check where copy changed → owner's yes.
- **Gates for generated art:** scene plan → credit estimate → owner's yes → generate one batch → `njo-art-judge` on every file → only ACCEPTED files reach the owner.

### Saving limits
- The control room is for decisions, briefs and reviews. Heavy reading goes to subagents that return conclusions.
- Start a fresh session per phase; resume from `STATE.md`, not from chat.
- Send one complete message, not many small ones. Give file paths; don't paste whole files or logs.
- Workers default to the mid tier at Medium (the small tier for mechanical work). One task per worker session; close it when the PR is up.
- Big bounded implementation goes to Codex (a separate allowance). Review is cheaper than writing.
- Default effort Medium; High only for scenes, design, architecture or security.

### Codex setup
- **Now:** the owner opens Codex in his account and connects GitHub with access to the repo. The control room writes the brief (as an Artifact page with a copy button: see §3, "Codex task page"), the owner pastes it into Codex on the right repo, Codex opens a PR, the owner says "PR is up".
- **Also works:** the Codex CLI inside a Claude cloud session after a device login (the provider's domains must be allowed in the environment). Any plugin that delegates to Codex is inspected before it is installed.
- **Rules:** Codex never gets secrets and never merges or deploys. Every Codex PR goes through QC.
- **Codex cloud environment for websites:** Node 22 plus Playwright with system Chromium and a smoke script. If Codex claims it has no browser, check the environment first (on an earlier project a task wrongly assumed there was none).
- Turn on Codex code review on GitHub for the repo.
- Skip other platforms and free preview models. Add a platform only for a measured bottleneck.
- **Recheck before relying on anything:** plan limits, model availability, prices, Codex features, third-party skill repos.

---

## 2. Routing (worker, model and effort)

**Step 1: classify by four questions.**
- **Ambiguity:** if high, keep it in the control room until a decision is recorded.
- **Risk:** personal data (the contact form), keys, the live site, the domain, paid credits.
- **Size.**
- **Check:** can tests, Actions, a browser or the art judge prove it worked?

**Step 2: the routing table.** The current table lives in `njo-route`; the pattern behind it:

| Task | Worker | Model tier | Effort |
|---|---|---|---|
| A scene: art direction, prompts, layers, 3D objects | Control room, in the owner's session | Strongest | High |
| The 3D stage, transitions, scroll timelines | Control room | Strongest | High |
| Website design and creative | Control room, in the owner's session | Strong | High |
| Architecture or security | Control room | Strong | High |
| Final review of a risky PR | Control room | Strong | Medium |
| Planning, briefs, routine review | Control room | Mid | Medium |
| Build from an approved design; HTML/CSS/JS fixes, audits, screenshots | Codex | Its default | Medium (High for hard or new features) |
| QA suites, build scripts, workflows | Codex | Its default | Medium |
| Research | Research subagent | Mid | Medium |
| Copy in both languages | Control room drafts; a native editor reads before launch | Strong | High |
| Mechanical edits | Subagent | Small | Low |
| Reading many files for one answer | Explore subagent | Small | Low |
| Second opinion on a plan or risky diff | Codex as critic | — | High |

**Codex effort:** Medium by default; High for hard logic; one step higher only after a task failed twice at High; a lighter setting for small mechanical edits.

**Step 3: output, one line per task:** `Task → worker · model · effort · how it's checked · why this route`. Then write the brief.

**Rules:** never the top tier or the highest effort for routine work; never a whole project in one long chat; if a route fails review twice, move one step up and note it in `DECISIONS.md`; keep the "Accounts" section of `njo-route` up to date.

---

## 3. Briefs

A worker sees only the brief. If it needs the conversation to succeed, the brief is incomplete.

**Before writing:** the decision is in `DECISIONS.md`; the route is chosen; read only the files the worker needs, so the brief names exact paths and facts.

**After writing:** for Codex, give the owner an Artifact page with a copy button and say exactly where to paste (repo, branch), or post it as a GitHub issue and give the number. For a Claude worker, pass it as the prompt and set the model. Tell the owner in one line what comes back and how it will be checked.

**Quality tests:** could a stranger do it with only this text? Is every check observable (replace "looks good")? Is it one PR? Split anything bigger into parallel briefs.

### Codex task page (how the owner receives a brief)

The owner cannot open `.md` files, so every Codex brief reaches him as **one private Artifact page per brief**. On edits, republish to the **same URL** so he keeps one link. Fields, in this order:
1. **What this does**, in one line.
2. **Where to paste:** Codex → repo `njoworkflow-lab/njo-website` → start from branch `<branch>`, with a direct link to Codex and to the repo.
3. **Model and effort line**, labelled "for the operator only" (never in commits or PR text).
4. **The brief** in a `<pre>`, with a **Copy** button.
5. **What comes back** (a PR on branch `codex/<name>`) and **how it will be checked** (QC passes, preview link).

Clipboard access can be blocked inside the artifact frame, so the Copy button falls back to a select-all textarea:

```html
<pre id="brief">…the full brief…</pre>
<button type="button" id="copy">Copy brief</button>
<textarea id="fallback" readonly hidden style="width:100%;min-height:40vh"></textarea>
<script>
  document.getElementById('copy').addEventListener('click', async (e) => {
    const text = document.getElementById('brief').textContent;
    try { await navigator.clipboard.writeText(text); e.target.textContent = 'Copied'; }
    catch {
      const t = document.getElementById('fallback');
      t.value = text; t.hidden = false; t.focus(); t.select();
      e.target.textContent = 'Select all is on: long-press and copy';
    }
  });
</script>
```

### Reusable Codex brief template

The working template is in `njo-brief`. This longer form is for precise fix lists. Save briefs in `control-room/briefs/<short-name>.md`. Fill every section.

```markdown
# <Title of the task>

**Repo:** njoworkflow-lab/njo-website
**Branch:** create `codex/<short-kebab-name>` from the latest `main` (NOT from <branch to avoid>).
**PR target:** a PR into `main` (or into `<preview-branch>` when stacking on unmerged preview work).
**Model:** <model>, **<Medium|High>**   ← operator instruction only; never put this in commits or PR text.

**Never merge, deploy or publish.**

Read `AGENTS.md` first (and `<qa/README.md or another README>` where relevant).

## Objective
<1–2 sentences: what changes for the visitor or owner.>

## The rule (owner)
<Quote the owner's rule that governs this task, if any.>

## Source of truth
<Audit or plan file, with row counts, e.g. "111 rows; 18 MISSING + 16 WEAKENED; all must be done".>

## Context
- `<path>`: <what it is for>
- Facts copied in: <current behaviour, numbers, names. Never "see the chat".>
- Inputs to read but not change: <paths>
- Background only, never treat as live: <paths>

## Do (fix exactly these items, nothing else)
1. `<file>` ~line <n>: <exact change, e.g. change `grid-template-columns:1fr` to `minmax(0,1fr)`>.
   Verify: <observable check, e.g. "no timers running after 60 s idle on a 412 px viewport">.
2. ...
(Use a table for multi-value changes, e.g. contrast fixes with exact hex values.)

## Build
Build with `<build command>` (no overrides). Commit the rebuilt files. A second build must change nothing (idempotent).

## Don't touch
- Protected logic: <list>.
- <The 3D stage, scene timelines, shaders or other sensitive areas>.
- Art: never generate, redraw, recolour or replace a picture, a 3D object, a video or the logo. Use only approved files.
- Secrets: never add, print, log or commit a key.
- Anything not listed above. No new dependencies unless stated.
- If blocked, stop and report instead of guessing.

## Checks (put results in the PR)
- All `AGENTS.md` checks.
- Before/after screenshots or console proof per item, at the relevant width and language.
- No new console errors. Build is idempotent.
- No horizontal scroll at 360 px (low-end Android), 390 px (iPhone) and 1440 px (desktop).
- Screenshots at 390 and 1440 px in both languages.
- Reduced motion shows stills and every word is readable.
- Test command passes: `<command>`.

## Never
- Merge, deploy, publish, delete branches, change settings, touch the hosting or the domain.
- Add secrets or submit the real contact form.
- Change site code in a test-only PR (report bugs, don't fix them there).
- Copy any file, picture, text or code from another website.
- Invent facts, clients, results or guarantees: write `[CONFIRM: …]` and say "needs the owner's real data".
- Put AI model names in commits or PR text.

## Return (in the PR description)
- What changed and why, item by item.
- Checks run, with output (pass/fail table).
- The worst remaining problems, with screenshots.
- Anything not done or uncertain, as an honest limitations note.
```

### AGENTS.md for the site repo (pattern)
- Describe the build, the generated outputs, and the rule "edit sources, never generated files by hand".
- **Checks before a PR:** (1) build in a disposable copy and serve it locally; (2) every sitemap page returns 200 with the right `lang`, a canonical link, an `<h1>` and JSON-LD, and `robots.txt` and `llms*.txt` load; (3) browser check in every language: no JS errors, no failed assets, no horizontal scroll at 360 px (low-end Android), 390 px (iPhone) and 1440 px (desktop); (4) results in the PR.
- **Always:** a new branch with a PR to main; touch only what the task names; keep languages in step.
- **Never:** merge, delete branches, deploy, publish, change repo settings, open secret files, add dependencies or a manifest unless told, or put model names in commits or PRs.
- **Build-time overrides** that switch features off are only for disposable builds outside the working copy. Never commit generated files built with a feature switched off.

---

## 4. The QC gate (six passes)

Nothing merges until every pass that applies succeeds. A fix re-runs that pass and every pass after it. Read the diff and the brief; read other files only when a pass needs them. The working checklist is `njo-qc`; the passes:

1. **Scope:** the change does what the brief asked and nothing else. No unrelated files, surprise dependencies or debug leftovers. Every numbered owner note the work covers is ticked in the plan file.
2. **Evidence:** every fact, number or date matches `brand/identity.md` and has its source; no invented statistics, clients, testimonials or quotes; anything illustrative is labelled; a client's name, logo or case has that client's approval on record; a real person's name or photo has consent on record; unconfirmed items are still `[CONFIRM: …]` and not in the built page.
3. **Standard:** content follows `brand/identity.md` (voice, banned words, allowed claims); the look follows `brand/visual-world.md` and `DECISIONS.md`; motion follows `njo-motion`; no generic AI phrasing; both languages say the same thing, each written natively.
4. **Art** (anything with pictures, clips or 3D): every generated file has an ACCEPT sheet from `njo-art-judge` and the owner's approval recorded; nothing is taken from the studied reference site; the set is consistent.
5. **Safety:** no secret in the diff, logs or test output; no real personal data in fixtures; the contact form sends only what it shows, to the recorded destination, with the approved consent wording; outside services are only those in `DECISIONS.md`; every typeface, picture and library has its licence recorded; protected behaviour unchanged without a recorded decision; tests pass and new behaviour has a test; no cost increase without a decision; no payment field anywhere.
6. **Live check** (on the preview link, and again after launch, before telling the owner it's done): the build or deploy workflow is green; phone and desktop work in both languages, no horizontal scroll, no console errors; budgets hold; reduced motion and a failed 3D start show stills; the contact form is sent once end to end and arrives.

**Output:** a table `Pass | Result (PASS/FAIL/n/a/pending) | Finding`, then **"Verdict: merge / fix first / reject"** with the exact fixes. A worker's own "done" or its own tests are not evidence; check them. A "merge" verdict still waits for the owner's word "merge".

**Merge discipline:**
- Evidence is required: tests or Playwright screenshots at 390 px and 1440 px, both languages.
- **Check every worker PR against a baseline run on `main`.** Classify every failing test as pre-existing or new. Never weaken a test to make it pass.
- Merge only a PR that passes QC, has the owner's word, and cannot lock visitors out or change live behaviour the owner hasn't seen.
- A step that fails twice is logged and skipped.
- Update `STATE.md` after every merge.
- **Large evidence PRs:** merge the text files only; keep images in an archive branch (on an earlier project one PR carried 68 MB in 352 images). Never merge a QA PR that would publish hundreds of MB of reports with the site.

---

## 5. Handoff, STATE and DECISIONS

A new session must be able to continue from files alone.

**Start of every session:** read `control-room/STATE.md` first. For bigger tasks, read `control-room/README.md` once.

**Handoff steps** (`njo-handoff`):
1. Read `STATE.md` and the last 10 lines of `DECISIONS.md`.
2. Update `STATE.md`. Keep it under 80 lines; replace stale lines rather than appending forever. Sections:
   - **Live now:** what is deployed, with PR links.
   - **In flight:** open PRs, Codex tasks, image-generation batches (job IDs, which scenes) and sessions, who has each, the branch, what comes back.
   - **Next:** 3–6 tasks, each with its route.
   - **Waiting on the owner:** content, permissions and answers still missing.
   - **Open decisions:** what waits on the owner, with the options.
   - **Watch:** facts to verify, licences, costs and credits to measure.
3. Append to `DECISIONS.md`, one line per decision: `YYYY-MM-DD · decision · why · alternatives rejected`.
4. Commit both files on the working branch and push.
5. Tell the owner in 2 lines what's saved and the exact sentence to start the next session (e.g. "Read control-room/STATE.md and continue with the next task").

**Rules:** no keys, tokens or personal data in these files; facts only, no narration; reversed decisions are marked `superseded by <date>`, never deleted.

**When to hand off:** end of session; before the chat gets long; when the owner says "save", "continue later" or "near my limit"; after a merge.

**Owner rules said in chat go into STATE or DECISIONS.** Examples from an earlier project: no fabricated names or links; simulated panels labelled simulated; one plain disclosure line instead of an "Example" chip on every card.

**Runbook log format** for long runs: `time · step · result`, appended.

---

## 6. Git rules

- Work on a new branch and open a PR to `main` (or to the stated preview branch). Workers never merge, delete branches or change settings.
- **Designated branch:** each Claude session develops on the branch it was assigned (e.g. a `claude/<name>` branch) and pushes there. Never push to another branch without permission. Never push unreviewed work to `main`.
- **Commit and push at every milestone.** Cloud containers restart and uncommitted work is lost. Update STATE after each merge or milestone.
- **Network retries:** retry a failed push or fetch a few times with backoff before reporting failure.
- Edit sources, never generated files by hand. The build must be idempotent.
- **Merge conflicts in generated files:** don't hand-merge build output. Resolve conflicts in the source files, re-run the build and commit the fresh output. Confirm a second build changes nothing.
- Keep evidence images out of merges. Track only QA source plus a small text summary.
- Reference screenshots and downloaded study material are never committed.
- Commit messages and PR text never contain model names.

---

## 7. Go-live checklist

1. All open owner decisions are resolved and recorded in `DECISIONS.md` (stack, hosting and domain, where enquiries land, analytics, claims wording).
2. **Facts come from the owner:** numbers, cases, clients, team, company details. Nothing invented. Every `[CONFIRM: …]` item resolved or kept off the page. Company details verified against the public register.
3. **Legal:** Terms and Privacy drafted, reviewed by NJO's lawyer, in every language; footer links and a consent line on the contact form. See `GUARDRAILS.md` §8.
4. **QC passes 1–5 PASS** on the PR into `main`, and **the QA smoke is green** (or, if the owner explicitly chose ship-then-QA, the minimum bar below).
5. **Content audit** done: every existing element KEPT, KEPT (reworded) or MOVED; nothing MISSING or WEAKENED without a recorded decision.
6. **Owner checks on real devices:** he scrolls the whole page on his phone and laptop; scenes are smooth; videos play on a phone (Chrome and Safari); a native speaker reads each language; a real-iPhone check (simulated WebKit can crash).
7. **Secrets hygiene:** every key ever seen in screenshots was rotated.
8. **Cost guard:** every paid service behind the site has a monthly spend limit and email alerts.
9. **Media and licences:** final high-quality assets in (e.g. full-quality sources with 720p web copies); every typeface, picture, video and library has its licence recorded.
10. **Merge:** only on the owner's word "merge".
11. **Go live:** only on the owner's word "go live". For a change to a site that is already live: back up first and wait for the backup to finish; install at a quiet hour; watch with light checks, one at a time; roll back on any server error.
12. **After go-live (QC pass 6):** build/deploy workflow green; every sitemap page returns 200 with lang, canonical, h1, JSON-LD; phone and desktop work in both languages, no horizontal scroll; the contact form arrives.
13. **Post-launch QA brief to Codex:** extend the suite to all new pages and flows; fix known findings (tap targets ≥ 24 px, 44 preferred; listener leaks; CLS ≤ 0.1; mobile LCP); deliver a pass/fail table per page × language × viewport.
14. **Handoff:** update `STATE.md` (Live now, with PR links), append decisions, commit and push. Close superseded PRs. Delete temporary branches only with the owner's say-so.
15. **Weekly:** glance at Claude, Codex and image-credit usage; note anything unusual in STATE.

**Ship-then-QA (only on the owner's explicit say).** Record it in `DECISIONS.md` with the date. The merge still requires: the owner's yes on the preview link; build or deploy green; no JS errors; no horizontal scroll at 390 px; both languages render; no payment fields; no secrets in the diff. Send the full QA suite plus the post-launch fixes brief to Codex the same day, and track it in `STATE.md`.

---

## 8. Hard rules to carry over

- Keys live only in the hosting's configuration or GitHub → Settings → Secrets and variables → Actions. Never in chat, code, logs, commits or screenshots. Rotate any key that leaks. Local env files are never committed.
- Protected behaviour changes only with a recorded decision.
- Commits, PR text and public code comments never contain model names.
- Copy follows the brand voice; generic AI phrasing is a defect; legal points are business risk with the fix.
- Both languages in step.
- Nothing is copied from the studied reference site. No client material from any other project enters the repo.
- Generated art: estimate first, the owner's yes, every file judged with `njo-art-judge` before anyone sees it, never the image tool's website-builder, deploy or publish features.
- Third-party skills are installed as manual-only copies with commits and licences listed in `.claude/skills/THIRD-PARTY.md`. Don't stack workflow packs.
- **Issue tracker:** GitHub issues via `gh`, or the GitHub MCP tools when `gh` is missing. `/to-spec` turns a discussion into a spec issue, `/to-tickets` splits it into Codex-ready issues, `/grill-with-docs` before big builds (records terms in `GLOSSARY.md`, decisions in `docs/adr/`).
