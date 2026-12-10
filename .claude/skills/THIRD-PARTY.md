# Third-party skills in this project

**Read this first.** The 106 folders listed below are editable copies of third-party agent skills, carried over on 2026-12-10 from NJO's earlier project libraries. Each one is pinned to the commit shown in its section. Almost all are manual-only: they cost no context and do nothing until called by name (the two exceptions are marked Automatic). Nothing new is installed without the same review: source, pinned commit, licence, and every script read.

Folders named `njo-*` are NJO's own house skills. They are not third-party and are not listed here.

## How to read this file

- **One section per library.** Each gives the source, the pinned commit, the licence and where its text is kept, the date of the original install, what was found in the review before that install, and a table of the folders present here.
- **Carried over byte for byte.** The folders are exact copies of the reviewed state in NJO's earlier project libraries. Nothing inside them was edited on 2026-12-10. The "only local changes" notes describe edits made at the original install; they are still in the files.
- **Mode.** `Manual (flag added)`: `disable-model-invocation: true` was added to `SKILL.md` at the original install. `Manual (upstream)`: the source already ships it manual-only. `Automatic (upstream)`: left as the source ships it, because another skill calls it.
- **Manual-only caveat.** A skill that is not model-invocable cannot be called by another skill. Where a skill says "use the writing-plans skill" or `superpowers:writing-plans`, call `/writing-plans` yourself, in that order.
- **Not copied from any source:** hooks, settings files, plugin manifests and agent instruction files.
- **Licences.** MIT unless a section says otherwise. The exceptions are Apache-2.0 (Anthropic skills, impeccable), CC BY-SA 4.0 (trailofbits-skills) and CC BY 4.0 (smixs-visual-skills); the two Creative Commons libraries carry attribution duties, set out in their sections. No GPL-licensed material is in this folder.

---

## Matt Pocock skills

- **Source:** https://github.com/mattpocock/skills
- **Commit:** `5beb35b040e3de97e54fa9e386d7e42d15c295c2` (2026-10-19)
- **Licence:** MIT. Full text in `mattpocock-skills.LICENSE`.
- **Installed on:** 2026-10-20, as editable copies (not the auto-updating plugin).
- **Reviewed before install:** every file in the folders below. No network calls, credential handling or destructive commands. `diagnosing-bugs/scripts/hitl-loop.template.sh` is a template the skill fills in; it does nothing on its own.

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `grill-with-docs` | Manual (upstream) | Stress-test a big plan (site structure, the order of the scroll scenes, a rebuild) before building; records terms and decisions as docs |
| `grilling` | Automatic (upstream) | Called by `grill-with-docs`; a manual-only skill cannot be called by another skill |
| `domain-modeling` | Automatic (upstream) | Called by `grill-with-docs`; keeps the site's glossary and decision records consistent |
| `to-spec` | Manual (upstream) | Turn an agreed page, scene or feature into a spec issue before it goes to a worker |
| `to-tickets` | Manual (upstream) | Split a spec into independent tickets that workers can build in parallel |
| `writing-for-agents` | Manual (flag added) | When writing or editing a house skill, a brief or the project guide |
| `diagnosing-bugs` | Manual (flag added) | Diagnosis loop when a scene stutters, a page breaks or a build regresses |
| `wait-what` | Manual (upstream) | Re-explain simply when an answer did not land |
| `setup-matt-pocock-skills` | Manual (upstream) | One-time setup of the issue tracker, triage labels and domain-doc layout; run it once in this repo before the first `/to-spec` or `/to-tickets` |

**Only local changes:** `disable-model-invocation: true` added to `writing-for-agents` and `diagnosing-bugs` (upstream ships both automatic; made manual to save context).

## Anthropic skills

- **Source:** https://github.com/anthropics/skills
- **Commit:** `ca45fc496a3436251f191354091d557da31c15b5`
- **Licence:** Apache-2.0. Each skill folder carries its own `LICENSE.txt`; there is no top-level file for this library. Only Apache-2.0 skills were taken: the source-available ones (docx, pdf, pptx, xlsx) were skipped, and so was `doc-coauthoring` (no `LICENSE.txt` of its own, so its licence is not confirmed).
- **Installed on:** 2026-11-02, as editable copies, manual-only.
- **Reviewed before install:** every script. Only local use: Playwright and local server start-up (`webapp-testing`); a local headless run of the agent command line and local eval viewers (`skill-creator`); local build scripts and a shadcn component archive of 49 files, which install npm packages when run (`web-artifacts-builder`). No credential handling or destructive commands.
- **Bundled fonts:** `canvas-design/canvas-fonts/` holds about 5.6 MB of fonts under the SIL Open Font License; each font's licence text sits beside it as `*-OFL.txt`.

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `skill-creator` | Manual (flag added) | Write, revise and test this repo's own house skills |
| `webapp-testing` | Manual (flag added) | Playwright checks of pages and scroll scenes in a real browser, with screenshots |
| `frontend-design` | Manual (flag added) | Design direction when building or reshaping a page: type, layout, a clear point of view |
| `algorithmic-art` | Manual (flag added) | Generative p5.js sketches for occasional background or texture studies; its viewer page loads p5.js and fonts from public CDNs, so it is for local drafts, not for the live site |
| `canvas-design` | Manual (flag added) | Static posters and share images as PNG or PDF, using the bundled fonts |
| `theme-factory` | Manual (flag added) | 10 preset colour and font themes for quick mock-ups of decks, documents and draft pages |
| `web-artifacts-builder` | Manual (flag added) | Single-file HTML prototypes (React, Tailwind, shadcn) for trying a section before it is built properly; its init script runs `npm install -g pnpm` and `pnpm install` |

**Only local change:** `disable-model-invocation: true` added to each `SKILL.md`.

## marketingskills

- **Source:** https://github.com/coreyhaines31/marketingskills
- **Commit:** `88c79f6528a9347420e57ceb1fff9a60de651768`
- **Licence:** MIT. Full text in `marketingskills.LICENSE`.
- **Installed on:** 2026-11-02, as editable copies, manual-only, no renames. Upstream has 53 skills; the 27 below are the ones kept for this site.
- **Purpose and limit:** method for website copy, landing pages, conversion, pricing pages, SEO and measurement. The advice is generic SaaS and B2B growth advice: use it as method, and write from this site's own facts and voice.
- **Reviewed before install:** `conversion-tracking` has two local Python helpers that read and write recipe JSON, plus tag-manager recipes and browser snippets that are templates for a site owner to paste in. No credential harvesting or destructive commands.

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `ab-testing` | Manual (flag added) | Plan and read A/B tests on headlines, calls to action and forms |
| `ai-seo` | Manual (flag added) | Make the pages quotable by AI answer engines, in Russian and English |
| `analytics` | Manual (flag added) | Set up and audit measurement: events, goals, naming |
| `attribution` | Manual (flag added) | Work out which channels bring enquiries, and reconcile numbers that disagree |
| `competitor-profiling` | Manual (flag added) | Profile competitors from their URLs, for internal research only |
| `competitors` | Manual (flag added) | Comparison and alternative pages, if the site ever carries them |
| `content-strategy` | Manual (flag added) | Decide which articles, case studies and pages to write, and why |
| `conversion-tracking` | Manual (flag added) | Track form submissions, booked calls and phone clicks through tag-manager recipes; two local Python helpers |
| `copy-editing` | Manual (flag added) | Edit and tighten existing Russian and English copy |
| `copywriting` | Manual (flag added) | Homepage, service, about and landing-page copy in Russian and English |
| `cro` | Manual (flag added) | Conversion review of pages and the enquiry form |
| `customer-research` | Manual (flag added) | Turn client interviews and enquiry notes into messaging |
| `emails` | Manual (flag added) | Follow-up and nurture email sequences after an enquiry |
| `image` | Manual (flag added) | Briefs and prompts for marketing images: article covers, share cards, section art in the painted style |
| `launch` | Manual (flag added) | Plan the site's launch and later announcements |
| `lead-magnets` | Manual (flag added) | Guides, checklists or audits offered in exchange for an email address |
| `link-building` | Manual (flag added) | Earn backlinks and mentions that lift rankings |
| `marketing-psychology` | Manual (flag added) | Behavioural principles for page structure and wording, used honestly |
| `offers` | Manual (flag added) | Shape and sharpen the service packages the site presents |
| `popups` | Manual (flag added) | Banners, modals and slide-ins (consent, enquiry prompts) that do not fight the scroll scenes |
| `pricing` | Manual (flag added) | A pricing or packages page: structure, tiers, wording |
| `product-marketing` | Manual (flag added) | The positioning and audience context document that the other copy skills read first |
| `programmatic-seo` | Manual (flag added) | Template-driven SEO pages at scale (for example services by industry), only with real content behind them |
| `schema` | Manual (flag added) | Structured data (JSON-LD): organisation, services, articles, FAQ, breadcrumbs |
| `seo-audit` | Manual (flag added) | Technical and on-page SEO audit, including the links between the two language versions |
| `site-architecture` | Manual (flag added) | Page hierarchy, navigation, URLs and internal links across both language versions |
| `video` | Manual (flag added) | Short generated or programmatic clips for sections and announcements |

**Only local change:** `disable-model-invocation: true` added to each `SKILL.md`.

## obra/superpowers

- **Source:** https://github.com/obra/superpowers
- **Commit:** `2ce8aa15d05bd57213e6f746f953aafb7ded7a8b`
- **Licence:** MIT. Full text in `superpowers.LICENSE`.
- **Installed on:** 2026-11-02, as editable copies, manual-only. 13 of 15 upstream skills, no renames. The folder names are the plain upstream names, so `superpowers:writing-plans` in a skill body means `/writing-plans` here.
- **Not installed:** `using-superpowers` (a bootstrap that the upstream plugin injects at session start and that tells the agent to invoke skills on every turn; the opposite of manual-only) and `diagnosing-superpowers` (debugs the upstream plugin itself).
- **`brainstorming` is partial:** its `scripts/` folder and `visual-companion.md` were left out. The visual companion's local server loads a logo from `primeradiant.com` into the page it serves, with a version query string, unless `SUPERPOWERS_DISABLE_TELEMETRY` is set. That is a call to a host we do not control, so decline the visual companion if `brainstorming` offers it. `SKILL.md` and `builder-check-prompt.md` are unchanged apart from the flag.
- **Reviewed before install:** shell scripts in `executing-plans/scripts/` and `subagent-driven-development/scripts/` only run local `git` commands and write notes or diff files. `systematic-debugging/find-polluter.sh` is a local test bisect helper. No network calls or credential handling. Checked again at carry-over, because the original note did not name it: `writing-skills/render-graphs.js` renders a skill's diagrams to local SVG files through Graphviz (`dot`) and makes no network calls.

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `brainstorming` | Manual (flag added) | Turn an idea for a page or scene into a design before building (visual companion not installed) |
| `writing-plans` | Manual (flag added) | Turn a design into a step-by-step build plan |
| `executing-plans` | Manual (flag added) | Work through a plan task by task, with checks |
| `test-driven-development` | Manual (flag added) | Red, green, refactor for site logic: forms, language switching, scene state |
| `systematic-debugging` | Manual (flag added) | Find the root cause before fixing |
| `subagent-driven-development` | Manual (flag added) | Run a plan through fresh subagents with reviews |
| `verification-before-completion` | Manual (flag added) | Prove it works (tests, a real browser) before saying it is done |
| `requesting-code-review` | Manual (flag added) | Ask a reviewer subagent to check a change before merge |
| `receiving-code-review` | Manual (flag added) | Handle review feedback with rigour, not blind agreement |
| `dispatching-parallel-agents` | Manual (flag added) | Split independent work (pages, scenes, translations) across subagents |
| `using-git-worktrees` | Manual (flag added) | Isolated worktrees so parallel tasks do not collide |
| `finishing-a-development-branch` | Manual (flag added) | Wrap up a branch: merge, pull request or discard |
| `writing-skills` | Manual (flag added) | Write and test new house skills |

**Only local changes:** `disable-model-invocation: true` added to each `SKILL.md`; `brainstorming` omits the visual companion as described above.

## wshobson/agents

- **Source:** https://github.com/wshobson/agents
- **Commit:** `7e2fb559cf4b824b27f1fec49fe88f7511066d26`
- **Licence:** MIT. Full text in `wshobson-agents.LICENSE`.
- **Installed on:** 2026-11-02, as editable copies, manual-only. Skills were taken from `plugins/*/skills/` only (no subagents, commands or plugin manifests), no renames. Folder names are the upstream skill names without the plugin prefix. 15 of the 17 originally installed are kept here.
- **Reviewed before install:** all docs-only except `prompt-engineering-patterns/scripts/optimize-prompt.py`, a local script (numpy, writes a results file) with no network or credential use. Example code in the docs mentions `fetch` and `process.env` as teaching snippets only.
- **Skipped upstream:** `brand-landingpage` (needs an external SDK, an API key and a global npm install), `social-publishing` (posts through a third-party API with account keys), `hermes-tweet` (installs a plugin for social-network access), the framework-specific skills `tailwind-design-system`, `react-state-management`, `nextjs-app-router-patterns` and `nodejs-backend-patterns` (revisit if this site's stack uses them), the mobile design skills, and everything for Python, Kubernetes, blockchain, cloud infrastructure, data engineering and payments.

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `accessibility-compliance` | Manual (flag added) | Accessible UI patterns for pages and scenes, including keyboard paths and reduced motion |
| `avoid-ai-writing` | Manual (flag added) | Strip machine-sounding prose from Russian and English drafts |
| `before-you-build` | Manual (flag added) | Demand and positioning check before building a new page or feature |
| `design-system-patterns` | Manual (flag added) | Design tokens, theming and component architecture for the site |
| `e2e-testing-patterns` | Manual (flag added) | End-to-end tests of navigation, forms, language switching and scroll scenes |
| `interaction-design` | Manual (flag added) | Microinteractions, transitions and feedback states |
| `javascript-testing-patterns` | Manual (flag added) | Unit and integration tests for the site's JS and TS |
| `modern-javascript-patterns` | Manual (flag added) | Modern ES syntax and async patterns in site code |
| `prompt-engineering-patterns` | Manual (flag added) | Tighter prompts for briefs and image generation; one local Python optimiser script |
| `responsive-design` | Manual (flag added) | Fluid layouts, breakpoints and container queries, phone first |
| `screen-reader-testing` | Manual (flag added) | Check pages, and the text fallback of each 3D scene, with screen readers |
| `typescript-advanced-types` | Manual (flag added) | Type-safe scene configuration and content models |
| `visual-design-foundations` | Manual (flag added) | Type, colour, spacing and hierarchy |
| `wcag-audit-patterns` | Manual (flag added) | WCAG 2.2 audits and fixes before release |
| `web-component-design` | Manual (flag added) | Component structure and composition, if the site is built on a component framework |

**Only local change:** `disable-model-invocation: true` added to each `SKILL.md`.

---

The libraries below were installed on 2026-11-17, all manual-only (`disable-model-invocation: true` added; folder renames are noted per section). Every script that was kept was read for network calls, credential handling and destructive commands.

## emilkowalski-skills

- **Source:** https://github.com/emilkowalski/skills
- **Commit:** `64eb3deb9a5fbfa041faf783e0bc3fd635872e9c` (2026-11-15)
- **Licence:** MIT. Full text in `emilkowalski-skills.LICENSE`.
- **Installed on:** 2026-11-17.
- **Reviewed before install:** Markdown only. No scripts, hooks or network calls. Skipped: the Swift, Expo and toast-library skills.

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `find-animation-opportunities` | Manual (flag added) | Read-only pass that proposes where a page should move, with exact values |
| `animate` | Manual (flag added) | Build one animation in the right order of decisions: whether, why, tool, properties, timing |
| `choreograph` | Manual (flag added) | Order and overlap the elements that move together inside a scene |
| `animation-performance` | Manual (flag added) | Keep scroll scenes inside the frame budget |
| `improve-animations` | Manual (flag added) | Audit the site's motion code and write prioritised fix plans |
| `review-animations` | Manual (flag added) | Strict review of motion code before merge |
| `remove-animations` | Manual (flag added) | Find and remove motion a page does not need |
| `animation-vocabulary` | Manual (flag added) | Turn a vague description of an effect into its exact name |
| `mobile-native` | Manual (flag added) | Small CSS and meta-tag fixes so the site feels native on a phone |

**Only local change:** `disable-model-invocation: true` added to each `SKILL.md`.

## gsap-skills

- **Source:** https://github.com/greensock/gsap-skills
- **Commit:** `aed9cfd3277740755f6bfc1155c7aa645403b760` (2026-04-21)
- **Licence:** MIT for the skills. Full text in `gsap-skills.LICENSE`. **Note:** the GSAP library itself ships under GreenSock's no-charge standard licence, not an open-source one; check its terms before shipping it.
- **Installed on:** 2026-11-17.
- **Reviewed before install:** Markdown only. Skipped: `gsap-react` and `gsap-frameworks` (revisit if this site is built on a framework).

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `gsap-core` | Manual (flag added) | Core tweens, easing, staggers and `matchMedia` for responsive and reduced-motion variants |
| `gsap-performance` | Manual (flag added) | Transforms over layout, batching, less jank in scenes |
| `gsap-plugins` | Manual (flag added) | Plugin registration and use (Flip, SplitText, Observer and others) |
| `gsap-scrolltrigger` | Manual (flag added) | Pinning, scrub and triggers: the scroll driver for the 3D scenes |
| `gsap-timeline` | Manual (flag added) | Sequence a whole scene on one timeline |
| `gsap-utils` | Manual (flag added) | Helpers for scroll maths: clamp, mapRange, interpolate, snap |

**Only local change:** `disable-model-invocation: true` added to each `SKILL.md`.

## mengto-skills

- **Source:** https://github.com/MengTo/Skills
- **Commit:** `3cc93458c4949c39a04e938ea7892a1d6d3d40bf` (2026-11-14)
- **Licence:** MIT. Full text in `mengto-skills.LICENSE`.
- **Installed on:** 2026-11-17.
- **Reviewed before install:** Markdown plus small static demo pages. The 9 MB demo of `gsap-scrolltrigger-storytelling` and all `agents/` folders were left out. Repo-level scripts were not taken.

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `scroll-scrubbed-visual-sequence` | Manual (flag added) | A reversible, scroll-controlled stage (image sequence, canvas or video) on a pinned section |
| `cinematic-scroll-storytelling` | Manual (flag added) | Whole-page scroll storytelling: smooth scroll, staggered reveals, parallax |
| `scroll-scrubbed-word-reveal` | Manual (flag added) | Word-by-word text reveal on scroll that keeps links, wrapping and reduced-motion readability, in either language |
| `gsap-scrolltrigger-storytelling` | Manual (flag added) | Sticky-section storytelling with progressive reveals |

**Only local changes:** `disable-model-invocation: true` added to each `SKILL.md`; the large demo and the `agents/` folders omitted as described above.

## ibelick-ui-skills

- **Source:** https://github.com/ibelick/ui-skills
- **Commit:** `65cc0edb4f64fe8bfe7e9c59466074de25bece76` (2026-11-14)
- **Licence:** MIT. Full text in `ibelick-ui-skills.LICENSE`.
- **Installed on:** 2026-11-17.
- **Reviewed before install:** Markdown only. Skipped `ui-skills-root`, which drives a CLI.

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `fixing-motion-performance` | Manual (flag added) | Audit and fix stutter: layout thrashing, compositor properties, blur, scroll-linked motion |

**Only local change:** `disable-model-invocation: true` added to `SKILL.md`.

## web-quality-skills

- **Source:** https://github.com/addyosmani/web-quality-skills
- **Commit:** `afa8da942115f2961fdbfa80807ea0b232ff6c00` (2026-08-24)
- **Licence:** MIT. Full text in `web-quality-skills.LICENSE`.
- **Installed on:** 2026-11-17.
- **Reviewed before install:** Markdown only.

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `core-web-vitals` | Manual (flag added) | LCP, INP and CLS from field and lab data, with heavy scenes on the page |
| `web-performance` | Manual (flag added) | Loading speed: budgets, images, fonts and scripts around the 3D scenes |

**Only local changes:** `disable-model-invocation: true` added to each `SKILL.md`; upstream `performance` is installed as `web-performance`.

## ui-ux-pro-max

- **Source:** https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- **Commit:** `e59ff376a41f7ca47b7541ad5c116495cbade3ee` (2026-11-16)
- **Licence:** MIT. Full text in `ui-ux-pro-max.LICENSE`.
- **Installed on:** 2026-11-17.
- **Reviewed before install:** local Python search scripts over CSV files; no network calls. Its font suggestions and preview pages point at Google Fonts: decide how this site hosts fonts before following them. Not taken: the `design`, `design-system` and `stack/` folders (image-API scripts that read keys; a settings file that enables all connector servers).

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `ui-ux-pro-max` | Manual (flag added) | Searchable design reference: styles, type pairings, UX rules, through local Python scripts |

**Only local changes:** `disable-model-invocation: true` added to `SKILL.md`; the `tests/` folder removed.

## impeccable

- **Source:** https://github.com/pbakaus/impeccable
- **Commit:** `d41d9860b0094dcb68030657da63461212835aaa` (2026-11-16)
- **Licence:** Apache-2.0. Full text in `impeccable.LICENSE`.
- **Installed on:** 2026-11-17.
- **Reviewed before install:** the `scripts/` launcher was left out because it downloads a binary and wires session-start, post-tool and stop hooks. `reference/` is unmodified.
- **Needs before first use here:** the local note at the top of `SKILL.md` says to skip every launcher step and to read `brand/identity.md` and `brand/visual-world.md` in place of the upstream context files. This repo must provide those two files at those paths; until it does, give the skill the brand facts by hand.

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `impeccable` | Manual (flag added) | Design critique, audit and polish playbooks for pages: typeset, layout, quieter and others |

**Only local changes:** `disable-model-invocation: true` added; the launcher omitted; the note at the top of `SKILL.md` (it states the change, as Apache-2.0 asks for modified files).

## ponytail

- **Source:** https://github.com/DietrichGebert/ponytail
- **Commit:** `96608e078b2d5ea607c5c3b8b5a54d1c1fba6846` (2026-10-29)
- **Licence:** MIT. Full text in `ponytail.LICENSE`.
- **Installed on:** 2026-11-17.
- **Reviewed before install:** skill folders only. The plugin was not installed: its hooks run on every session and prompt and write a cost ledger under the home folder. Skipped `ponytail-gain` and `ponytail-help`.

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `ponytail` | Manual (flag added) | The smallest change that fully solves a coding task |
| `ponytail-review` | Manual (flag added) | Quality review of one change: logic, safety, load, tests, speed, nothing extra |
| `ponytail-audit` | Manual (flag added) | Quality audit of the whole repo, ranked |
| `ponytail-debt` | Manual (flag added) | List every deferred shortcut as a debt ledger; changes nothing |

**Only local change:** `disable-model-invocation: true` added to each `SKILL.md`.

## trailofbits-skills

- **Source:** https://github.com/trailofbits/skills
- **Commit:** `149d7b21f4067765b82e67029730b42d228ef4b4` (2026-11-12)
- **Licence:** CC BY-SA 4.0. Full text in `trailofbits-skills.LICENSE`.
- **Licence exception** (not MIT or Apache): attribution is required, and share-alike applies if the folders are redistributed. **Attribution:** Trail of Bits, github.com/trailofbits/skills. This repo is private; if these two folders are ever published or passed on, they go out under CC BY-SA 4.0 with this attribution and a note of the change below.
- **Installed on:** 2026-11-17.
- **Reviewed before install:** Markdown only in the folders taken. Not taken: `supply-chain-risk-auditor` (its scripts read a repository-host token), `gh-cli`, `modern-python`, `fp-check` (hooks).

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `differential-review` | Manual (flag added) | Security-focused review of risky diffs: forms, third-party scripts, headers |
| `sharp-edges` | Manual (flag added) | Spot error-prone APIs and dangerous configuration defaults |

**Only local change:** unmodified apart from the manual-only line (`disable-model-invocation: true`).

## directorskill

- **Source:** https://github.com/wuwangzhang1216/DirectorSKILL
- **Commit:** `c65ae0d14457053efb1e354c7e7f7e120d97fad1` (2026-08-31)
- **Licence:** MIT. Full text in `directorskill.LICENSE`; the folder also carries its own `LICENSE`.
- **Installed on:** 2026-11-17.
- **Reviewed before install:** Markdown only. CI files, evals and repo docs were left out.

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `directorskill` | Manual (flag added) | Shot design, lighting and colour direction for the generated painted scenes and the clips between them |

**Only local changes:** `disable-model-invocation: true` added; CI files, evals and repo docs omitted.

## smixs-visual-skills

- **Source:** https://github.com/smixs/visual-skills
- **Commit:** `61a60d317f0fa0c3dc98902e58a7cb178838ae3f` (2026-11-06)
- **Licence:** CC BY 4.0. Full text in `smixs-visual-skills.LICENSE`; the upstream `NOTICE` is kept as `smixs-visual-skills.NOTICE`.
- **Licence exception** (not MIT or Apache): attribution is required. **Attribution:** Serge Shima, github.com/smixs/visual-skills. Keep the `NOTICE` file with the folders, and name the changes below if they are ever passed on.
- **Installed on:** 2026-11-17.
- **Reviewed before install:** Markdown only.

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `visual-image` | Manual (flag added) | Image prompting with a strong guide against the generic generated look, for the painted imagery |
| `visual-video` | Manual (flag added) | Prompts for the short generated clips between scene stills |

**Only local changes:** `disable-model-invocation: true` added; upstream `image` and `video` are installed as `visual-image` and `visual-video`, because those two names were already taken by marketingskills.

## bfl-skills

- **Source:** https://github.com/black-forest-labs/skills
- **Commit:** `8907d515b0ac270a988ec7a239add81ee13d6cba` (2026-08-26)
- **Licence:** MIT. Full text in `bfl-skills.LICENSE`.
- **Installed on:** 2026-11-17.
- **Reviewed before install:** Markdown only. The upstream `AGENTS.md` was removed. Not taken: `bfl-api` (API key clients).

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `flux-image-best-practices` | Manual (flag added) | Reference-image editing, colour by hex and alternatives to negative prompts for the painted imagery |

**Only local changes:** `disable-model-invocation: true` added; upstream `AGENTS.md` removed.

## vercel-labs-skills

- **Source:** https://github.com/vercel-labs/skills
- **Commit:** `57217cf86ba38148a57af9e90d14a4c049558330`
- **Licence:** MIT. Full text in `vercel-labs-skills.LICENSE`.
- **Installed on:** 2026-11-17, search-only.
- **Reviewed before install:** the upstream skill finds and installs skills through a downloaded program that reports usage. Here it is cut down to search: a note at the top of `SKILL.md` allows only a plain read-only query to the public catalogue at `skills.sh` and forbids every install or update command. The search needs the host `skills.sh` allowed in the session's network settings; if it fails with a connection error, say so and stop.

| Skill | Mode | Use on the NJO website |
|---|---|---|
| `find-skills` | Manual (flag added) | Search-only lookup of the public skills catalogue; a result is a lead, never an install, and enters this repo only through the review in this file |

**Only local changes:** `disable-model-invocation: true` added; the local-rules note at the top of `SKILL.md`.

---

## Updating

1. Clone the source and check out the new commit. Do not use an auto-updating plugin or an install command.
2. Read the diff for the folders listed in that library's section. Read every script, old and new, for network calls, credential handling and destructive commands.
3. Copy the folders over. Re-apply the local changes named in the section: the manual-only flag, any note at the top of `SKILL.md`, renames and omissions.
4. Update the commit and its date in this file, and add any new review finding.
5. For the two Creative Commons libraries, keep the attribution, the licence text and the `NOTICE` file in place.
6. A skill that is new to this folder goes through the full review first: source, pinned commit, licence, every script read, manual-only by default, and a row in this file saying what it is for.
7. When the last folder of a library is removed, remove its licence file and its section too.

## Left out on purpose

These were in NJO's earlier project libraries and were not carried over:

- **Store-platform skills** (guidance for a content-management system and its shop extension). This site is not built on that platform. Their licence texts were not copied either.
- **Attack-technique checklists.** They have no use on a marketing website. Their licence text was not copied.
- **Skills written for other projects**, together with the third-party reference files vendored inside them and the licence texts for those files.
- **Other skills with no use on this site:** the remaining marketing, sales and internal-communication skills, API reference material, connector-server tooling, and two research and evaluation skills.
