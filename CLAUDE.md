# NJO Business Solutions website: project guide for Claude

The company website of NJO Business Solutions (New Journey Onward), an international agency of business solutions founded in 2016. One long scroll-driven page of twelve chapters with painted scenes on a 3D stage, plus case pages. Languages at launch: Russian and English. No shop, no accounts, no payments: a contact form is the only data entry.

Owner: Jalal (NJO Business Solutions). He approves direction, tests as a visitor, says "merge" and says "go live".

Repository: `njoworkflow-lab/njo-website` (private).

## Read first, every session and after every compaction

**`control-room/OWNER-DIRECTION.md`**: the owner's direction in his own priorities (the reference first, full coverage of `sources/`, the ideas to fuse in, his standing rules, the workflow). Then `control-room/STATE.md`.

## How we work here: the control room

A control-room session plans, decides, writes briefs, routes work and checks quality. Execution goes to workers (Codex, worker sessions, subagents). Read `control-room/README.md` once per new session if the task is more than a small edit.

- **Start of session:** read `control-room/STATE.md` before anything else.
- **Picking a worker, model and effort:** `njo-route`.
- **Delegating to Codex, a worker session or a subagent:** `njo-brief`.
- **Before merging anything, and before showing art as final:** `njo-qc`.
- **End of session, or before hitting a limit:** `njo-handoff`.

The loop: idea → decision (recorded in `control-room/DECISIONS.md`) → route → brief → worker builds on a branch and opens a PR → verify (tests, a real browser, the art judge) → QC → merge on the owner's word "merge" → handoff updates `STATE.md`.

The whole road in order: `control-room/plans/work-map.md`. The rules learned the hard way: `LESSONS.md`.

## Working with the owner (full rules: `control-room/kit/OWNER-PLAYBOOK.md`)

- He is not technical. One message at a time. Say exactly what to press and where to paste.
- He cannot open `.md` files. Plans, copy and briefs go to him as private claude.ai Artifact pages, with copy buttons for anything he pastes elsewhere.
- He reviews a **moving preview he can scroll on his own phone and laptop**. Screenshots support a review; they are never the review.
- Replies: one-line verdict, bold-labelled bullets or a small table, "What I need from you" (at most 1–3 items, answerable in one word), a waiting list, "Nothing is live until you say yes".
- Be a brain: propose with reasons, decide what he delegates, record it.
- Honest status: always include what is still to do and what could not be verified.
- When he says "looping", stop iterating and give one page with the whole road in order.
- Name the skills that shaped each piece of work in the report.

## The standard

- **Brand truth:** `brand/identity.md` (facts, voice, claims that need proof). **Look:** `brand/visual-world.md`, including the website edition. **Expert knowledge for copy:** `knowledge/`.
- **The site takes the story and the style of every part from the studied reference, and every piece of material is made new** (owner, 10 Dec 2026). The study, with measured values: `control-room/plans/reference-study.md`. Nothing from the reference is copied: no picture, 3D object, text, typeface file or code, and no scene that redraws one of its compositions.
- **NJO goes inside:** the logo, NJO Pink as the one loud colour, the fish captain, the statues and props of the brand kit, NJO's numbers, cases and videos.
- **The scroll drives every scene**, forwards and backwards, about one screen per scene. One fixed 3D stage; one melt between chapters; calm reading sheets. Rules, engine and budgets: `njo-motion`.
- **Every generated file is judged** with `njo-art-judge` before anyone sees it. Only finished scenes are shown to the owner.
- **Numbers first, and every figure has a footnote** (the brand's own tone rule). No invented facts.
- **Phones get stills** with lettering and light on top. The page is complete without animation.
- Design happens in the owner's session, one scene or section at a time: preview → owner's yes → merge.

## House skills (automatic)

| Skill | Use |
|---|---|
| `njo-route`, `njo-brief`, `njo-qc`, `njo-handoff` | The process |
| `njo-motion` | The 3D stage, scene timelines, the melt, budgets, fallbacks |
| `njo-art-judge` | Accept or reject any generated picture, layer set, 3D object or clip |

## Third-party skills (manual-only: call by name)

They cost no context until called. Sources, commits, licences and review notes: `.claude/skills/THIRD-PARTY.md`. The full catalogue by job, including the plugins installed on the owner's account: `control-room/kit/SKILLS.md`. A manual-only skill cannot call another: type the next one yourself.

- **Plan:** `/before-you-build`, `/brainstorming`, `/grill-with-docs`, `/to-spec`, `/to-tickets`, `/writing-plans`.
- **Design:** `/frontend-design`, `/impeccable`, `/ui-ux-pro-max`, `/visual-design-foundations`, `/design-system-patterns`, `/responsive-design`, `/interaction-design`.
- **Motion:** `/choreograph`, `/animate`, `/animation-vocabulary`, `/review-animations`, `/animation-performance`, `/cinematic-scroll-storytelling`, `/gsap-scrolltrigger-storytelling`, `/gsap-scrolltrigger`, `/gsap-timeline`, `/gsap-performance`, `/fixing-motion-performance`, `/mobile-native`.
- **Imagery:** `/directorskill`, `/visual-image`, `/visual-video`, `/flux-image-best-practices`, `/image`, `/video`.
- **Copy and conversion:** `/product-marketing`, `/site-architecture`, `/copywriting`, `/cro`, `/copy-editing`, `/avoid-ai-writing`, `/marketing-psychology`, `/content-strategy`, `/lead-magnets`, `/launch`.
- **Search and measurement:** `/seo-audit`, `/schema`, `/ai-seo`, `/analytics`, `/conversion-tracking`.
- **Test and performance:** `/webapp-testing`, `/e2e-testing-patterns`, `/wcag-audit-patterns`, `/accessibility-compliance`, `/screen-reader-testing`, `/core-web-vitals`, `/web-performance`.
- **Code discipline:** `/ponytail`, `/ponytail-review`, `/test-driven-development`, `/systematic-debugging`, `/diagnosing-bugs`, `/requesting-code-review`, `/verification-before-completion`, `/differential-review`, `/sharp-edges`; built-in `/code-review` and `/security-review`.

## Repo map

| Path | What it holds |
|---|---|
| `brand/` | `identity.md` (truth file), `visual-world.md` (look), `kit/` (NJO's own logo, colours, vectors and illustrations) |
| `knowledge/` | NJO's own expert knowledge: formulas, expert laws, reasoning protocol, voice, market notes |
| `control-room/` | `STATE.md`, `DECISIONS.md`, `plans/` (work map, reference study), `briefs/`, `README.md` |
| `control-room/kit/` | The working rules: owner playbook, design rules, guardrails, process, QA and preview, integrations, skills catalogue |
| `.claude/skills/` | House and third-party skills (`THIRD-PARTY.md`) |
| `AGENTS.md` | Rules for Codex and other agents |
| `LESSONS.md` | Lessons from earlier projects, written as rules |
| `site/` | Not created yet: the website source |
| `assets/approved/` | Not created yet: approved art with its judge sheets |

## Commands

None yet. The build, test and preview commands are added with the proof scene and listed here.

## Hard rules

- **Never put a key, token or password in chat, code, logs, commits or screenshots.** Connection details go only into the hosting's configuration or GitHub Secrets. If one leaks, it is rotated.
- **Nothing is copied from the studied reference site,** and no scene redraws one of its compositions. Style and method only.
- **No client material from any other project enters this repo.** A client's name, logo or case appears on the site only with that client's approval recorded in `brand/identity.md`.
- **No invented facts.** No fake reviews, awards, people, clients, history or numbers. Unconfirmed items are marked `[CONFIRM: …]` and stay out of the build. Company details are verified against the public register before they are published.
- **Generated art:** credits are spent only after an estimate and the owner's yes. Every file is judged. Never use the generator's website-builder, deploy or publish tools. Generated pictures are not exclusive property.
- **Every typeface, picture, video and library has a licence that allows its use,** recorded where it is added.
- **Outside services** are only those recorded in `DECISIONS.md`.
- Legal and compliance points are framed as business risk with the fix. Legal texts are drafts until NJO's lawyer approves them.
- Never mention or imply competitors in visible copy.
- No AI model names in commits, PR text, public code comments or visible copy.
- Workers never merge, deploy, delete branches, change settings or handle secrets. **Merge only on the owner's word "merge".**
- No unattended runs on anything the visitor sees.

## Saving limits

- Short sessions, one task each. State lives in `control-room/STATE.md`.
- Read only what the task needs; use a subagent to read many files and return a conclusion.
- Commit and push after every step: cloud containers restart.
- Bounded build work goes to Codex with a full brief.
- Default effort is Medium. High only for scenes, design, architecture and security.
