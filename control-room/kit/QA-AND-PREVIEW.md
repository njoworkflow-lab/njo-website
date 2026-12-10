# QA, visitor simulation and private preview

Three tools that keep website work honest: an automated QA suite, a synthetic visitor simulation for copy and offers, and a private preview the owner scrolls on his own phone and laptop before anything merges. The patterns were learned on earlier projects and apply to the NJO company website. "Earlier project" marks an example from that work. Commands and file names below are the pattern; the real ones are added to `CLAUDE.md` → Commands when the suite exists.

---

## 1. QA suite pattern (smoke per PR, full matrix nightly)

### Structure
- A dev-only `qa/` folder with its own `qa/package.json`: Playwright (pinned to an exact version), `@axe-core/playwright` and Lighthouse CI. Node 22.
- Nothing in `qa/` may load into the site or change the build output.

### Commands (pattern)
```sh
npm ci --prefix qa --no-audit --no-fund
(cd qa && npx playwright install --with-deps chromium webkit firefox)
npm --prefix qa run self-test
npm --prefix qa run smoke
npm --prefix qa test          # full matrix
bash qa/run.sh                # install all three engines, check the harness, run full
QA_FILTER=chromium--iphone-13--en npm --prefix qa test
QA_WORKERS=1 npm --prefix qa run smoke
QA_STRICT_FPS=1 npm --prefix qa test
npm --prefix qa test -- --resume   # resume unfinished audits, evidence preserved
```

### CI (`.github/workflows/qa.yml`)
- Pin the runner image (e.g. `runs-on: ubuntu-24.04`). Don't use `ubuntu-latest`: on an earlier project it moved to a newer release, the pinned Playwright no longer supported it, and CI never ran.
- `concurrency`: a newer run cancels its predecessor.
- Read-only permissions. Nothing merges, deploys, publishes or notifies search engines.

### PR smoke
- One job: Chromium at 1440×900 and iPhone 13 (390×844, DPR 3), each in every language (2 languages = 4 cells).
- Every cell must produce results for interaction, console/network, layout and axe, plus the real entry interaction (enter the page the real way, no bypass).
- Also checks the build and all sitemap pages. Missing coverage fails.
- A 15-minute command deadline inside a 20-minute job cap. A timeout is a failure. No automatic retries of known findings.

### Full matrix
- `workflow_dispatch` plus nightly. Nightly runs start only once the workflow is on the default branch.
- 3 engines (Chromium, WebKit, Firefox) × 6 profiles (1440×900, 1280×720, 1024×768, iPhone 13, Pixel 7, low-end Android 360×740 with 4× CPU throttle and Fast 3G) × 2 languages = 36 cells, one job per engine and profile, up to 6 concurrent.
- An engine that cannot launch is a failed run, not a green one.
- Earlier-project example of what to avoid: the local full run took 23 hours, and the workflow ran every job with a 360-minute timeout on every PR. Keep PRs on smoke only.

### Gates

| Check | Rule |
|---|---|
| Console / network | JS errors, HTTP ≥ 400 and real asset failures fail. `net::ERR_ABORTED` and aborted third parties are reported separately. Unknown endpoints fail. |
| Visibility | Scroll into view, wait for `transitionend`/`animationend` up to 1.5 s, require opacity ≥ 0.9. Never force reveals. Check both normal scrolling and a fresh jump. |
| Scroll-driven scenes | Scrolling forwards then back returns every scene to the same state, with no jump. Every chapter is reachable from the chapter list and by keyboard. |
| Reduced motion and fallback | With reduced motion, and with the 3D layer failing to start, every chapter shows its still and every word is readable. Every animation stops. |
| No scripts | All copy is present in the HTML with scripts turned off, in both languages. |
| Smoothness | p5 ≥ 45 fps desktop (30 low-end), max frame ≤ 200 ms. Enforced only on real GPU hardware or with `QA_STRICT_FPS=1`; software renderers are INFO only. |
| Lighthouse | CLS ≤ 0.1; desktop LCP ≤ 2.5 s; mobile LCP ≤ 4.0 s and TBT ≤ 600 ms. |
| Memory | Open and close every dialog 5×, 10 scroll round trips, ≥ 5 min. DOM nodes and listeners grow < 20%; heap ≤ 30%; no WebGL context loss; no texture or geometry leak. |
| Touch targets | < 24 px fails (WCAG 2.2 AA). 24–43 px is a warning ("advice: 44 px"). |
| Axe and layout | Serious or critical axe issues fail, as do AA contrast failures, overlap, overflow and broken controls. |
| Visual | One screenshot per chapter and per reading sheet in each cell; pixelmatch threshold 0.25; changed pixels ≤ 2%. Scene screenshots are taken at fixed scroll positions with ambient motion frozen, or they are left out of the pixel diff and checked by eye. |
| No payments | No page has a payment input. The contact form is the only data entry. |

Where `njo-motion` sets a different budget for this site, `njo-motion` wins.

**The cloud test browser has no graphics card.** It proves that a 3D scene is correct; it never proves that it is smooth. Smoothness is confirmed by the owner on his phone and laptop before a scene is called done.

### Isolation and safety
- A fail-closed router mocks the form endpoint and the bot check, and blocks other external traffic, WebSockets and service workers.
- Never submit the real contact form from the suite: no test enquiry reaches the team. No credentials needed.
- Retries: `QA_RETRIES=0..2`, default 0. Each retry is a fresh browser; only the final attempt sets the status; earlier attempts are kept as evidence.

### Artifacts, never committed
- All reports, JSON, logs, screenshots, diffs, Lighthouse output and baselines go up with `actions/upload-artifact@v4`, retention 14 days, including on failure. Open `report/index.html` offline.
- Only QA source and `qa/report/summary.md` (text, < 200 KB) are tracked. A script such as `node qa/scripts/check-tracked.mjs` enforces this.
- Baselines are recorded on Linux CI only, against a pinned `origin/main` commit. Never auto-accepted from the candidate, never committed.
- **Anything committed inside a published folder is public.** Keep `qa/` out of whatever the host publishes. On an earlier project a 311 MB QA report would have been served with the site. Acceptance check: `git diff --stat` shows no image or report files apart from the summary.

### Reviewing a worker's QA result
- Compare with a baseline run on `main`. Classify every failing test as pre-existing or new.
- Never weaken a test to make it pass.

### What a QA-suite brief must ask for
- Enter the page the real way.
- Stress tests: rapid resize, rotation, tap spam, double-click everything, back/forward, fast scroll up and down through every scene, reduced motion.
- A full keyboard path to the main CTAs and the contact form.
- A baseline run on today's `main` first.
- Extend to every new page and flow; keep PR smoke under 20 minutes; a pass/fail table per page × language × viewport.
- "Report bugs; don't fix them in this PR."
- Return: pass/fail table, the 10 worst problems with screenshots, run time, file paths, an honest limitations note.

---

## 2. Visitor simulation (copy and offer testing)

### Framing
- Synthetic role-play, **not** research, analytics or a forecast. All profiles and quotes are fictional.
- It generates hypotheses for real-user testing. Every report ends with an honest limitations note.
- **It never writes the brand's words.** It measures literal understanding, not desire.
- Each run costs money (on an earlier project about $10–30) and needs the owner's approval. Calibrate with 5–10 real users before launch, and with real-visitor analytics after, once a tool is decided.

### Frozen inputs
- Per-language site text snapshots (e.g. `control-room/qa/site-snapshot/ru.md`, `en.md`), persona seeds, and `brand/identity.md` (truth for scoring).
- Record the SHA-256 of each input and the base commit.
- Plans or proposed rewrites are background only, never evidence of what is live.

### Panel
- A fixed `panel.json`, in evaluation order, reused across versions (never resample). Batches of 50.
- Stratified quotas by country, language, role, company size, device (more phones than desktops) and attention (skimmer / normal / careful). The countries and the audience come from `brand/identity.md`, never from a guess.
- Sizes used on earlier projects: 500 for a first run, 1,000 for a hard-mode run.
- Hard mode: deep profiles (business facts, a quantified pain with a deadline, buying psychology, trust anchors, history of bad purchases, decision power and budget ceiling, traffic source); at least 40% hard archetypes (sceptic finance director, burned buyer, procurement or legal, IT or security, "we do this in-house", price-sensitive small business, enterprise director, a rival's employee); no duplicates; traceable to seeds.
- Budgets are assumed scenario inputs, not benchmarks.

### Reading protocol
- Fixed section order; no jumping.
- The 7-second clock starts at the first screen. Record the first impression before reading further; never rewrite it.
- Attention budgets: **skimmer** ~7 s per section (headlines and buttons); **normal** ~15 s (headline plus lead); **careful** ~30 s (all text).
- Stop at the exit. CTA departures only where a CTA exists.
- Native-language answers. Confusing phrases must be verbatim substrings of the reached section.
- Don't invent mobile bugs from text. Don't invent FAQ answers.
- The simulation reads text. It cannot judge the paintings or the motion; those are judged by `njo-art-judge` and by the owner on the preview.

### Per-visitor steps (hard mode)
1. First visit: the 7-second answer, first doubt, exit.
2. Interrogation (normal and careful readers): 3–6 must-answer questions, each quoted from the site or "not answered".
3. Claim audit: the 5 strongest claims rated believe / doubt / reject, with the proof that would flip each.
4. Value maths against their own revenue and margin.
5. Return visit a week later after a new trigger.
6. Committee: a 3-line exchange with the approver.
7. Action: intent 0–10 per CTA, the alternative they'd choose, and a quote.

### Strictness
- Default to no. At most ~15% of visitors at intent ≥ 7 unless the copy truly earns it; above that, re-check for leniency.
- No convenient beliefs. Low-tech visitors don't understand jargon. Judge each language as a native would.

### Rubric and codebooks
- 0–10 integers for value, belief, per-section understood and interest, and each intent; a `seven_second` correctness flag with rationale; `exit_section` and `exit_type` (bounce, cta, finished).
- **Barriers:** `unclear_offer`, `entry_friction`, `unproven_claims`, `price_unknown`, `scope_unclear`, `setup_unknown`, `data_access`, `approval_risk`, `poor_fit`, `reading_effort`, `handoff_friction`.
- **Missing information:** `plain_offer`, `relevant_example`, `verifiable_proof`, `price_range`, `scope`, `first_steps`, `data_policy`, `approval_workflow`, `market_fit`, `human_contact`, `success_measure`.
- Adapt both codebooks to the site's real offers before the first run, then freeze them.

### Judge pass
The same executor in a separate task. Score what the visitor actually said; don't add identity facts; check exposure and phrases; record corrections in `judge_note`. Never tune scores to a target.

### Fix hypotheses and copy test
- F1–F5, predeclared, evaluated after the baseline is frozen, one at a time, without assuming prices or terms. Nominate `{fix_id, channel, intent 7..10, reason}` only when the baseline intent is < 7. Fix counts overlap; never sum them.
- Copy test: within-subject on a fixed 300-visitor subset with 3–4 hero variants (current; pain and outcome; proof-first with an illustrative worked example and no invented results; risk-reversal first). Report per variant: 7-second correct %, mean belief, % intent ≥ 7, top objections.

### Aggregation
- A dependency-free `aggregate.mjs`: `--check` validates; `--write` regenerates `report.md`; `--check-panel` and `--check-batch=NN` validate during authoring.
- Rejects missing or extra batches, duplicate or unknown IDs, invalid scores and invented phrases.
- Headline denominator is all visitors; section means use only visitors who reached the section. Quote selection IDs are stored for reproducibility.

### Report contents
1. Headline vs previous version. 2. Belief map. 3. Top 20 unanswered questions. 4. Price expectations per segment, only if the site shows prices. 5. Archetype deep-dives. 6. Chapter by chapter. 7. Segments. 8. Copy test. 9. Top 10 fixes ranked by visitors moved from "no" to "act". 10. 25 telling quotes with English glosses.

**Never:** merge; touch site code, secrets or workflows; invent prices or results (write "needs the owner's real data").

**Where it sits:** run on the existing content before new copy; re-simulate after the copy stage; each later section step gets a simulation check where its copy changed.

---

## 3. Private preview (the owner scrolls it on his phone and laptop)

**Why.** The owner judges every scene and section as a moving preview before merge. On an earlier project a local dev-server port announced to the app was **not visible to him**, and screenshots alone are not a review. Always give him a private page he can open himself: a private claude.ai Artifact page or a preview link. Record the current link in `control-room/STATE.md` and keep it the same link from step to step.

**Which method.** `[CONFIRM: how previews are served once the stack and hosting are decided]` Until then:
- **Artifact page** for plans, copy decks, briefs and any build that fits its limits and runs inside its frame.
- **Preview link** for a build that does not: before sending, open the Artifact yourself and check that the 3D layer starts and the scenes move. If the frame blocks something the scene needs, or the files exceed the limits, use a preview link and say so.
- A preview link must be private: not indexed, not guessable from the public site, and not the live domain.

### Steps for an Artifact preview
1. **Build** the static site from the preview branch with the normal build command and production defaults (no feature-off overrides).
2. **Rewrite root-absolute links** so they resolve inside the artifact, using `control-room/kit/preview-rewrite.mjs`:
   - directory URLs such as `/cases/` → `/cases/index.html`, and extensionless links that match a folder in the built site (`/cases`, `/en`) → `/cases/index.html`;
   - the home `/` → `/home-<root-lang>.html` (the root-language home is renamed so it doesn't collide with the entry page).
3. **Add an entry page** with language buttons that open each language's home. The script writes it as `index.html`.
4. **Leave out file types the artifact does not accept** (the script skips `.m4a` audio). If that makes the preview silent, tell the owner.
5. **Publish** as a private artifact: the entry `index.html` plus the files map the script writes to `preview-files.json` (published path → local file). Artifacts are private by default. Check the publish tool's current limits on file count and size before a large upload, and send a large site in several publishes to the same artifact.
6. **On updates,** re-publish **only the changed files** to the same artifact (files left out are kept), so the owner keeps one link.
7. **Give the owner the link** and record it in `STATE.md`. Plans and blueprints are shared the same way.

### The link-rewrite script

`control-room/kit/preview-rewrite.mjs` (Node 22, no packages) is kept as its own file in the kit, not copied here. Usage: `node preview-rewrite.mjs <built-site-dir> <out-dir> [root-lang]`. What it does: skips `.git`, `qa`, `node_modules`, `.github` and unaccepted media; rewrites `href`, `src`, `action`, `poster`, `content`, `srcset` in HTML and `url(...)` in CSS; leaves external and protocol-relative URLs alone; keeps `?query` and `#hash`; maps extensionless links that match a folder with an `index.html`. What it does not do: links built at runtime in JavaScript, and paths that scripts or shaders load by string (textures, models), are not rewritten. Click through every link and scroll every scene in the preview, and fix anything that fails to load.

### Preview checklist before sending the link
- Every language opens from the entry page.
- Navigation, the chapter list and every "Open →" door work.
- Every scene plays with the scroll, forwards and backwards; the transition between chapters runs.
- Scroll at phone widths (360 px and 390 px) shows no horizontal scroll.
- Only finished scenes are in it: every generated picture has its `njo-art-judge` ACCEPT.
- No real enquiry is sent from the preview unless the owner is testing the form on purpose.
- The message to the owner says: what changed, what to look at, what is missing or silent in the preview, honest weak points, what could not be checked without a graphics card, and "Nothing is live until you say yes."
