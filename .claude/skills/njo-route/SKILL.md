---
name: njo-route
description: Pick the worker, model and effort for an NJO website task (scene art, 3D stage and motion, page design, copy in Russian and English, SEO, QA, mechanical edits) so it passes review the first time at the lowest cost. Use before starting or delegating any task, when the owner asks "which model", "who does this", "Codex or Claude", or when a session is close to its limit.
---

# Route an NJO website task

Pick the cheapest route that will pass `njo-qc` the first time. A cheap route that fails review costs more than a stronger one that passes.

## Accounts (update when they change)

- **Claude:** the control room. Direction, art direction, judging and review happen here, in the owner's session. The strongest model is kept for what decides the site: the scenes and the 3D stage. Before each step, tell the owner the model and effort that step needs.
- **Limits:** check the session window before each step, commit and push after each step, and start a fresh session per step so old context is not re-read.
- **ChatGPT with Codex:** the implementer for bounded build tasks. It works on a branch and opens a PR; it never merges, deploys or sees secrets.
- **Higgsfield:** every generated picture, clip and 3D object. Paid credits: estimate, owner's yes, then one batch at a time.

`[CONFIRM: the owner's current plans and limits on each account]`

## Step 1: classify the task

1. **Ambiguity:** is the outcome clear and checkable, or does it need a decision first?
2. **Risk:** does it touch personal data (the contact form), keys, the live site or the domain?
3. **Size:** one file, or many?
4. **Check:** can a test, a browser run or the art judge prove it worked?

High ambiguity stays in the control room until a decision is recorded in `control-room/DECISIONS.md`.

## Step 2: pick the route

| Task | Worker | Model | Effort | How it is checked |
|---|---|---|---|---|
| A scene: art direction, prompts, layers, 3D objects | Control room, in the owner's session, one scene at a time | Strongest | High | `njo-art-judge`, preview link, owner's yes |
| The 3D stage, the melt, scroll timelines | Control room | Strongest | High | `njo-motion` checklist, real-device check by the owner |
| Page design of the reading sheets, cards, navigation | Control room, one section at a time | Strong | High | Preview link, owner's yes |
| Judging generated pictures and clips | Control room, with a fresh subagent as blind second judge | Strong | High | `njo-art-judge` score sheet |
| Architecture, stack, performance strategy | Control room | Strong | High | Decision in `DECISIONS.md`, second opinion from Codex |
| Planning, briefs, routine PR review, state and decisions | Control room | Mid | Medium | `njo-qc` |
| Build from an approved design: components, sheets, case pages, language switch | Codex | Its default coding model | High | Playwright run, budgets, screenshots at 360, 390 and 1440 px |
| QA suites, accessibility fixes, performance fixes, bug fixes | Codex | Its default coding model | Medium | The suite itself, re-run by the control room |
| Site copy in Russian and English | Control room drafts; a native editor of each language reads once before launch | Strong | High | `brand/identity.md` voice, `knowledge/voice.md` |
| SEO, schema, sitemap, AI-search set-up | Codex from a control-room brief | Its default coding model | Medium | Validator output, rendered HTML check |
| Research (typefaces, platform rules, law) | Research subagent | Mid | Medium | Sources with dates |
| Image post-production: cutting layers, resizing, compressing, video loops | Subagent or Codex with scripts | Mid | Medium | `njo-art-judge` objective checks |
| Mechanical edits, renames, moving files | Subagent | Small | Low | Diff read |
| Reading many files to answer one question | Explore subagent | Small | Low | none needed |
| Second opinion on a plan or a risky diff | Codex as critic | Its default coding model | High | Findings checked by the control room |

## Settings

- **Control room:** Medium by default. Switch to High for the rows that say so, then switch back.
- **Codex:** Medium by default, High for the rows that say so, one step higher only after two failures at High.
- **Higgsfield:** drafts at low resolution to explore; finals at the highest tier. One model per chain: never mix image or video models inside one sequence.

## Step 3: state the route

One line per task: `Task → worker · model · effort · how it's checked · why this route`. Then hand off with `njo-brief` if the task is delegated.

## Rules

- No unattended runs on anything the visitor sees. Scenes and design are approved by the owner one piece at a time.
- One task per worker session. Never run the whole project in one long chat.
- A route that fails review twice moves one step up, and the move is noted in `control-room/DECISIONS.md`.
- Never use the highest effort for routine work.
