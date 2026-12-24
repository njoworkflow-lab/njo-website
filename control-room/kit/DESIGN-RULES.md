# Design, content and website rules

These are the rules the owner (Jalal, NJO Business Solutions) and the control room settled on while building premium websites on earlier projects. They apply to the NJO company website. "Earlier project" marks evidence or an example from that work; it is never a fact about NJO.

**Where the truth lives.** Brand facts, voice and allowed claims: `brand/identity.md`. The look: `brand/visual-world.md`. Decisions: `control-room/DECISIONS.md`. Motion rules, the engine and the budgets for this site: the `njo-motion` skill. Where this file and one of those disagree, they win and this file is corrected.

**This site in short** (owner's decision, 10 Dec 2026):
- One long scroll-driven page of twelve chapters.
- Each chapter opens with a full-screen painted scene on a 3D stage driven by the scroll. A "melt" transition carries one scene into the next. Calm reading sheets with cards sit between scenes.
- The paintings are in an old-master manner with NJO's own subjects.
- A reference site was studied for its level and style. None of its pictures, 3D, text, fonts or code are copied.
- Languages at launch: Russian and English.
- A static site with a WebGL layer. The exact stack is a pending decision in `control-room/DECISIONS.md`.

---

## 0. Master principles (these come before everything else)

1. **Elevate, never cancel.** Nothing that already exists for the brand is dropped silently.
   - Re-organise and raise the existing content with technique, interaction, design detail, sharper logic and the missing pieces.
   - **Every piece of existing content must exist somewhere in the new site:** a hook in its chapter, or in full on a reading sheet or detail page.
   - Prove it with a content audit: classify every existing element as KEPT, KEPT (reworded), MOVED, WEAKENED or MISSING.
   - Removing something on purpose still needs a decision in `DECISIONS.md`.
   - **Baseline for a new project:** if anything already exists for the brand (old site, deck, social pages), snapshot it as the baseline and run the KEPT / MOVED / WEAKENED / MISSING audit against it. If nothing exists, every later live version is the baseline for the next one.
2. **A long page must never read as long.** On an earlier project a page that carried everything at full length was rejected as "too long and dense". On this site the owner chose one long page, so the lesson applies inside it: each chapter's scene gives one hook, never a dull summary; the reading sheet after it carries the depth in cards; anything too big for a sheet gets its own page in the same world.
3. **A door is a hook, not a sitemap in prose.** Every link, card or button that leads deeper opens with one hook (a number or a sharp line), then "Open →".
   - Anti-pattern: a sentence that describes what is behind the door instead of selling its value.
   - Keep the short, memorable value lines; they are what gets lost first in a redesign.
4. **Build in the real site, never as disconnected mockups.** Review as a **moving preview the owner scrolls on his own phone and laptop**, never a screenshot. Merge only on his word.
   - **One scene or section at a time:** preview link → simulation score where copy changed → smoothness check → owner's yes → merge.
5. **Only finished scenes are shown.** The owner decides from a scene built the real way (the judged painting, on the stage, driven by the scroll), never from a description or a raw, unjudged file (learned on an earlier project).
6. **Each chapter has one job in the journey and one clear message.** Every chapter must sell.
   - State each chapter's job as the reader's inner line: "That's my problem", "Wow", "This works at my scale", "I stay in charge", "I want this now".
7. **It must beat the baseline.** Score a section before and after with the visitor simulation and the smoothness tests. It ships only if both go up.
8. **Evidence drives edits, never the brand.** Simulation and QA findings may restructure a section's inside. They never override the brand: the slogan stays, and the offer is never reduced to a tool or a deliverable. "The simulation never writes the brand's words."

## 1. Information architecture and the visitor journey

**Journey order.** The chapter list itself is the owner's decision and lives in `control-room/plans/`. When ordering or re-ordering chapters, the evidence from an earlier project applies: problem → mechanism → **proof straight after the mechanism** → control and risk reversal → the people → the call to act → questions → footer.
- Proof right after the mechanism: missing proof was the #1 barrier for simulated visitors on an earlier project.
- Move trust up: "who checks and approves" was the #2 question, and a large share of visitors left before reaching it in the old order.
- The main call to action comes after trust, so visitors act with more belief. Early-intent visitors are still caught by the hero button and a sticky phone button.

**The hero.**
- **At most 2 buttons.** A third diluted the choice.
- The headline says who it is for and what it does **within 7 seconds**. Skimmers understood nothing of an abstract headline.
- If the slogan is abstract, put a plain value line straight under it.

**An entry gate or intro, if there is one.** Skippable, with a **visible Enter**. Returning and ad visitors skip it. Say why it is worth the time.

**Say each thing once.** Each idea has one home. Merge repeated risk or trust messages into one block. A counter or a big figure appears in one place, not three.

**Chapter numbering.** Numbered kickers read as chapters and help a scanning owner. Gate, hero, FAQ and footer stay unnumbered.

**Hand-off lines.** Each chapter ends with a line that carries the reader into the next.

**Company facts appear once each,** in their own place, exactly as `brand/identity.md` records them (years, countries, offices, team). Scattered trust signals read as weaker, not stronger.

**Proof:** a few big outcomes, never a grid of small cases in the page flow, and no floating case card over the hero. A fuller cases page, if the owner wants one, is designed as an experience in the same world. Whose work may be named: `GUARDRAILS.md` §3.

**FAQ = the visitor's real objections,** in his words. Each answer can carry an "Ask" link that opens the contact form with the question prefilled.

**The end of the page is the call to action.** The last chapter lands on the contact form, not on a footer.

**The contact form is reachable from every chapter.** It is the only data entry on the site.

**Footer.** Links: Terms, Privacy, contact, the language switch, and any detail pages.

**Terms and Privacy pages** in every language. **A lawyer reviews them before they go live.** Footer links plus a consent line on the contact form. Details: `GUARDRAILS.md` §8.

## 2. Visual world principles

**One world.** The same world on every chapter, sheet and page. The page reads as one journey: one stage, one kind of transition, one painting manner per chapter as recorded in `brand/visual-world.md`.

**The look is the recorded one.** The look is the one in `brand/visual-world.md` and `control-room/DECISIONS.md` (currently painted scenes), and every generated file passes `njo-art-judge` before anyone sees it. A different look needs a recorded decision first.

**Invention, not copying.** The studied reference sets the level and the style. No picture, 3D object, text, typeface file or code is taken from it, and no scene redraws one of its compositions.

**Motion = meaning.** Every motion shows a force, a signal, a decision or the chapter's idea. No decorative motion.
- **The scroll drives every scene, forwards and backwards.** A scene that plays by itself feels like a cheap video; a scene stretched over four screens feels slow. About one screen of scroll per scene (learned on an earlier project).
- **Anything that enters a scene comes from the edge of the frame.** Nothing pops into the middle of the picture.
- **Reading sheets stay calm.** Motion belongs to the scenes.
- Evidence from an earlier project: ambient particles that "demand attention without clarifying" were read as basic, and "motion purpose" scored poorly until each move carried meaning.

**No cheap glowing numbers.** Big numbers only when they mean money, scale or market share, and only as `brand/identity.md` records them.

**No generic dark card grids.** Cards on a reading sheet each carry one piece of content with its own hook. Never a wall of identical tiles.

**Glass** only where it does not sit over a moving canvas. Never backdrop blur over WebGL on desktop.

**Type.** Large editorial display type for chapter statements. Mono for data. Generous space. Fewer, bigger words. Avoid small qualifier text and captions under heavy headings; they read as weak. The typefaces and their licences are recorded in `brand/visual-world.md`; none is taken from the reference site's files.

**Palette.** One loud brand accent; any second accent is used for one meaning only. Values live in `brand/visual-world.md`.

**Sound, if the owner decides to have any** (it needs a recorded decision):
- On phones, audio needs a tap first.
- Video playback pauses any soundtrack.
- One central audio manager; everything depends on it.

**People.** Whether the real team is shown, and how, is the owner's decision (on an earlier project he chose to show the team through its work: hands, desks, objects, no faces). Until he decides, no faces. Never a generated face or persona presented as team, client or testimonial.

**Imagery sources for this site:** generated paintings made through Higgsfield, NJO's own brand-kit illustrations, and NJO's own production videos.
- Credits are spent only after an estimate and the owner's yes.
- Every generated file is judged with `njo-art-judge` before anyone sees it.
- UI, lettering and logos are never generated: text is real HTML, the logo is the supplied file.
- Never use the image tool's website-builder, deploy or publish features.
- A generated picture is never presented as a photograph of a real event, office, team or client.

**What read as premium in testing** (earlier project): distinctive imagery of the brand's own; large native headings; "belongs to a world rather than a stock dashboard"; a human, story-led moment.

**Honest data visuals.** Never draw fewer items than the claim (a claim of "N+" means at least N items drawn). Counters stop exactly on the fact. Show failures too. No labels, logos or client names on anonymised data.

## 3. Technique and architecture (what to reuse)

The stack is not decided yet (`control-room/DECISIONS.md`). What follows is what worked on an earlier project and is the starting point, not a decision.

**Layer 0: HTML.** All content stays real text for search engines and AI search; headlines, counters and sub-lines are never baked into images or drawn on a canvas, so they translate, read aloud and stay searchable. The page is complete with scripts turned off.

**Layer 1: one persistent WebGL canvas** holding the stage, driven by scroll timelines. One animation engine drives the camera and the shaders.

**Frame sequences, if one is ever used:** a 2D canvas, lazy-loaded, coarse-to-fine preload, **at most ±12 decoded frames** (this avoids the iOS memory crash). Never scrub a long video with `currentTime` on phones.

**Libraries** are pinned, self-hosted as files, and each has its licence recorded. One 3D library and one animation engine; a second of either needs a recorded decision. Candidates and the avoid list: `INTEGRATIONS.md`.

**No scroll hijack.** Normal vertical scroll always keeps working, including the back gesture and keyboard scrolling. Horizontal panels, if any, use arrows on desktop and swipe on phones. On an earlier project stacked bands with a chapter rail beat a pinned sideways scroll.

**Smooth scrolling** on desktop pointer devices only; off on touch and under reduced motion.

**Sliders and other custom controls** work by touch and mouse, with keyboard support (arrows, Home, End).

## 4. Performance budgets and device tiers

The numbers below are the starting budgets carried over from an earlier project. Where `njo-motion` sets a different number for this site, `njo-motion` wins. A budget changes only with a measurement and a recorded decision.

**Frame rate targets:** 60 fps desktop, ≥ 50 fps on a mid-range phone.

**QA gate:** fps floor 45 (30 on low-end Android) on the 5th-percentile fps; a frame over 200 ms is flagged; FPS is informational on software renderers. The cloud test browser has no graphics card: it proves a scene is correct, never that it is smooth. Smoothness is confirmed on the owner's phone and laptop.

**Lighthouse gates:** CLS ≤ 0.1; LCP ≤ 2,500 ms desktop, ≤ 4,000 ms mobile; TBT ≤ 600 ms mobile.

**Payload budgets:** initial JS ≤ 300 KB gzipped, deferred JS ≤ 120 KB; GPU memory ≤ 128 MB desktop, ≤ 48 MB phone; a frame sequence ≤ 6 MB per chapter desktop, ≤ 2.5 MB phone.

**Device tiers** (GPU detection plus a live fps check). What each tier shows on this site is set in `njo-motion`; the pattern:

| Tier | What runs |
|---|---|
| 3 | Everything |
| 2 | Reduced effects (no heavy materials, half-resolution post-processing) |
| 1 / Low Power | A simplified scene |
| 0 / reduced motion / failed 3D start | Still pictures only |

**The page is complete without animation.** Every tier, including stills only, shows every word and every chapter.

**Rendering discipline:**
- Pause rendering behind dialogs, when the tab is hidden, and when the canvas is covered or off screen.
- Desktop resolution cap 1.25; anti-aliasing off.
- Automatic lite mode below 30 fps; heavy effects off when fps is low.
- Fixed time-step cap.
- Confirm on a mid-range Android phone and an integrated-GPU laptop.
- The defect to avoid (earlier project): rendering every frame at up to 1.75× resolution with 4× anti-aliasing, bloom and backdrop blur.

**No hidden loops.** Stop auto-loops when hidden; never auto-advance something the visitor cannot see. On an earlier project a hidden loop vibrated phones every 9 seconds.

**Video** (NJO's own production videos): web copy at 720p, under about 4 MB each; a poster image; `preload="none"`, lazy-loaded, compressed. A looping video band autoplays muted with no play button, has a still for reduced motion and a quiet pause control (learned on an earlier project).

**Every release:** no horizontal scroll at 360 px (low-end Android), 390 px (iPhone) and 1440 px (desktop); no JS errors and no failed requests; smooth scrolling checked with Playwright, mobile emulation and CPU throttling.

**Leak checks.** DOM-node, listener, texture and geometry leak limits are part of QA. On an earlier project a pop-up listener leak stayed open for weeks.

## 5. Accessibility (calm mode and reduced motion)

**Reduced motion is respected everywhere:** still pictures, and **every** animation stops, hero stills and card loops included (a simulation once caught animations still running). Offer a visible **calm mode** toggle with a tooltip.

**Focus.** A focus trap in every dialog. Scrollable dialog bodies are focusable. Use `preventScroll` and restore scroll position on close. Focus is visible over the canvas. Keyboard entry to any gate works.

**Every chapter is reachable** from the chapter list and by keyboard.

**Tap targets.** Below 24 px fails QC (WCAG 2.2 AA). Target 44 px on a 390 px phone; 24–43 px is a warning, to be fixed before launch where practical. On an earlier project a small logo, tiny dots, the language switch and a sound button were all flagged.

**Contrast.** Check captions, kickers, selected chips and figures, and all text that sits over a painting. Watch for near-zero-opacity "invisible" blocks.

**Phone-sized controls.** Make chapter dots usable on phones: add a "5 / 12" counter and tap-to-seek. On an earlier project almost every tap on tiny dots opened the wrong chapter at 390 px.

**Forms:** persistent visible labels, never placeholder-only; validation text; honest states: prepared / copied / sent ("Copied" must say whether anything was actually sent).

**Text alternatives** for every visual moment: each painted scene has a plain description of what it shows and means.

**Interaction quirks:** no random text selection when tapping a scene; pointer reactions stay small.

**Audit tooling:** axe-core for contrast, keyboard and tap targets.

## 6. Languages and i18n (Russian and English at launch)

**All languages move together.** A text change in one needs the matching change in the other.

**Write natively; never translate literally.** Russian for Russian-speaking owners, English for international ones. A native speaker of each reads it once before launch.

**Number formats and typography:**
- Russian: space for thousands, comma for decimals, the currency sign after the number, «ёлочки» quotes, non-breaking spaces inside numbers.
- English: curly quotes and proper dashes.

**Localise examples per market.** An example, a currency or a metric that is natural in one language's market is replaced, not translated, in the other.

**Check for overflow.** Russian strings are longer. On an earlier project Russian hero buttons clipped at ≤ 375 px; the fix was `minmax(0,1fr)`, `min-width:0` and an ellipsis, plus hiding a non-essential pill at ≤ 380 px.

**Fonts must carry every script the site uses.** A face without Cyrillic letters cannot set Russian text.

**Missing strings stop the build.** A string present in one language and missing in the other is a build failure, never a silent fallback.

**Language switcher.** Buttons move between equivalent pages, marked with `hreflang` and `lang`; the active one is `aria-current`; visible from first paint. Which language sits at `/`: `[CONFIRM: default language at the site root]`.

**Test** every language at 1440 px and 390 px.

**If a right-to-left language is added later** (a second step, needing its own layout pass): it stays right-to-left on every page and component; the whole page mirrors except media timelines; Western digits with each numeral and its "+" kept in a left-to-right isolate so a figure such as "50+" never flips to "+50"; a plural helper; a native editor. On an earlier project one stray pill broke a right-to-left hero.

## 7. Copy principles

**Sell value and outcomes, never tool features or deliverables.** Lead with what changes for the visitor's business, not with a list of things produced.

**Banned words and phrases** live in `brand/identity.md`. The principle from earlier projects: no words that shrink the offer to a tool, and no cheap hooks (counts of free things, empty reassurance).

**Owner-level voice.** An experienced operator speaking to an owner: calm, exact, confident. Every line answers "so what for my business?" Don't insult the visitor's own team. Cut glib lines that drop the tone.

**Generic AI phrasing is a defect.**

**Explain or remove jargon.** Give unavoidable terms a tooltip.

**Name the audience broadly and accurately,** as `brand/identity.md` defines it. Never narrow it. Dropping a core audience option from a form is a defect.

**Proof and honesty:**
- No invented clients, testimonials, statistics or history.
- Illustrative cases are plainly labelled **"Example" / "Modelled"**; real cases appear only with the client's approval. A fake testimonial is a legal risk and breaks trust in the whole site.
- Prefer one plain disclosure line under a proof wall over a badge on every card.

**Inspectable worked examples:** dated sources; arithmetic that can be recalculated, with totals that add up; what was uncertain; a stop rule; the full chain source → finding → move → result.

**Unconfirmed facts are marked `[CONFIRM: …]`** and kept out of the build until the owner confirms.

**One figure per fact across the whole site** and across both languages.

**Make offers concrete:** what the client gives; his time in hours; who reviews; a checkpoint; a stop rule; what he keeps; how it continues. Show an offer as a "gift list" of what lands on the client's desk.

**No scarcity claims** unless the owner records a real one.

**Bring approval and accountability forward:** one line in the hero strip, and "who checks what" next to the main CTA.

**Spell out data terms** wherever the site promises anything about data. Every promise must match the Terms draft before publishing.

**Pricing.** No prices until the owner decides. Keep scope and quantities identical everywhere.

**Legal and compliance points** are framed as business risk with the fix, never as a moral lecture.

**Partner and platform logos** appear only with the right to show them, and must not mis-position NJO (a row of tool logos makes a company read as a reseller of those tools).

**Never mention or imply competitors** in visible copy.

**No model names** in public text, commits or PRs.

**No payment wording.** The site takes no payments; simulated or example panels are labelled; no fabricated names or links.

**Copy status tags** on every rewrite: KEEP / CHANGED / NEW / REMOVED, each with a source tag for the evidence that drove it.

## 8. Build and SEO conventions (the pattern from an earlier project, reusable)

The production stack and hosting are pending decisions. This is the pattern that worked for a static, multilingual site; adopt it unless the stack decision says otherwise.

**One URL space per language.** The default language at `/`, the other under its own folder, plus any detail pages. `[CONFIRM: hosting and domain]`.

**Pre-render all copy into the HTML,** because crawlers and AI assistants that don't run JS would see an empty page.
- **The build must be idempotent:** running it twice gives identical files.
- It fails loudly rather than publishing a broken page.
- On an earlier project the build was one script with no packages; fewer dependencies meant fewer surprises.

**Every page gets** its own title, description and canonical; `hreflang` for each language plus `x-default`; Open Graph (image 1200×630); JSON-LD. JSON-LD by page type:
- **Home:** an `@graph` with Organization (with a ContactPoint), WebSite, WebPage (`dateModified`) and FAQPage where the page has one. Services only as `brand/identity.md` lists them.
- **Articles or guides:** Article and BreadcrumbList.
- **Hubs and cases:** CollectionPage with an ItemList.
- Escape `<` as `<` inside JSON-LD.
- Company details in structured data are verified against the public register first.

**Determinism.** The language follows the URL, so search engines index the right one.

**Assets.** Fonts and scripts content-hashed and shared by all pages. Fonts subset to `.woff2` with `<link rel="preload" as="font" crossorigin>`. On an earlier project one font left as an unsubset TTF was the suspected cause of a layout-shift failure in that language.

**Sitemap** with `<lastmod>`. `llms.txt` plus `llms-full.txt` (full site text in both languages, for AI assistants).

**Search-engine ownership codes** in one config file. Titles and descriptions in one block per language at the top of the build. Which search engines: `[CONFIRM: search-engine tools to register with]`.

**CI: the build workflow** (pattern):
1. Runs on a push to `main` touching the source or the build tool, or by manual dispatch.
2. Rebuilds and commits or deploys the generated files.
3. Confirms the live `sitemap.xml` matches, polling up to 10 minutes.
4. Notifies search engines (for example through IndexNow, with its key file in the site root).

Only the workflow does steps 2–4. Workers and agents never trigger them.

**Build-time overrides** that switch features off are only for disposable local builds. Never commit output built with them off.

**Pre-PR checks:**
1. Build in a disposable copy and serve it.
2. Every sitemap page returns 200 with the right `lang`, a canonical link, an `<h1>` and JSON-LD.
3. `robots.txt` and `llms*.txt` load.
4. Every language shows no JS errors, no failed requests and no horizontal scroll at 360 px (low-end Android), 390 px (iPhone) and 1440 px (desktop).
5. Put the results in the PR.

**Agent rules for the repo** (`AGENTS.md`): work on a branch, PR to `main`, touch only what the task names. Never merge, delete branches, deploy, publish or change settings. Never open secret files or print keys. No new dependencies unless the task says so. No AI model names in commits or PRs.

**QA suite conventions:** pin the CI runner image (an unpinned "latest" image once broke the pinned browser and CI never ran); reports and baselines are CI artifacts only, and `qa/` is excluded from anything published (a 311 MB report nearly went public on an earlier project); manual and nightly full runs plus a short PR smoke; keep `ERR_ABORTED` separate from real failures; wait for reveals and transitions; run WebKit for real and check on a real iPhone. Full pattern: `QA-AND-PREVIEW.md`.

**Measurement before and after changes:** a synthetic visitor panel (500–1,500 personas varied by country, language, role, size, device and attention span) answers a 7-second test, value understood, belief, exit point, intent 0–10 and confusing words. It costs money per run, which needs the owner's approval. Calibrate with 5–10 real users before launch, and with real-visitor analytics after (the tool is a pending decision).

## 9. Process rules that shape design work

- **No unattended batch runs on design.** Design and creative work happens in the owner's session, one scene or section at a time, with a preview link and his yes. A batch redesign was rejected and reverted on an earlier project.
- **One brief per task and one PR per brief,** with evidence (Playwright screenshots, build output, tests). Track all owner points in one plan-file checklist with `Covers: #n`, then run a final coverage audit.
- **No two sessions edit the same files.** Split work by lane.
- **Audit before fixing.** Audit at 390 px and desktop first, then fix only confirmed issues. Layout-only PRs don't touch copy or scene logic.
- **Ask the owner for real material before the final launch,** e.g. high-quality videos, and ask for the few files needed, one step at a time.
