---
name: njo-brief
description: Write a self-contained brief that Codex, a Claude worker session or a subagent can execute for the NJO website without the chat history, with scope, forbidden actions, acceptance checks and a return format. Use whenever NJO website work is delegated, when the owner says "send this to Codex", "make a task for this", "write the issue", or before running parallel work after a limit reset.
---

# Write an NJO website work brief

A worker sees only the brief. If it needs the conversation to succeed, the brief is incomplete.

## Before writing

1. The decision behind the task is recorded in `control-room/DECISIONS.md`. If not, record it first or keep the task in the control room.
2. The route is chosen with `njo-route`.
3. Read only the files the worker will need, so the brief names exact paths and facts.

## The brief (fill every section)

```markdown
## Objective
One or two sentences: what changes for the visitor or for the NJO team when this is done.

## Repo and branch
Repo: njoworkflow-lab/njo-website
Start from: main
Work on a new branch named: <short-kebab-name>

## Context the worker needs
- The exact files to read or change, with what each is for.
- The facts that matter (names, numbers, sizes, timings), copied in, not "see the chat".
- For anything visible: `brand/identity.md` and `brand/visual-world.md`.
- For motion: `.claude/skills/njo-motion/SKILL.md` and the scene's entry in `control-room/plans/`.

## Do
1. Ordered steps, each small enough to check.

## Don't
- Don't touch files outside the list above.
- Don't add, print, log or commit any key, token or password. Don't create or edit env files with real values.
- Don't merge, delete branches, change repository settings, deploy, or touch the hosting or the domain.
- Don't add a library, a font or a script that this brief does not name.
- Don't generate, redraw or replace any picture, 3D object, video or the logo. Art comes only from `assets/approved/`.
- Don't copy any file, picture, text or code from the studied reference site.
- Don't invent a fact, a number, a client or a quote. Use `[CONFIRM: …]` and say so in the PR.
- Don't put AI model names in commits, PR text or code comments.
- Stop and report if something blocks you, instead of guessing.

## Acceptance checks
- [ ] The project's test command passes (see `CLAUDE.md` → Commands).
- [ ] Specific, observable checks for this task.
- [ ] For anything visible: works at 360, 390 and 1440 px, no horizontal scroll, no console errors, reduced motion shows stills, both languages render.

## Return
Open a pull request to main with:
- What changed and why, in plain words.
- The checks you ran and their output (screenshots for visible work).
- Anything you couldn't do or weren't sure about.
```

## After writing

- **For Codex:** the owner cannot open `.md` files. Publish the brief as a private Artifact page with a Copy button and say exactly where to paste it (Codex, which repo, which branch).
- **For a Claude worker or subagent:** pass the brief as the prompt and set the model from the route.
- Tell the owner, in one line, what will come back and how it will be checked.

## Quality of the brief

- Could a stranger do this correctly with only this text? If not, add the missing fact.
- Is every check something a person or a test can verify? Replace "looks good" with something observable.
- Is the scope one pull request? Split anything bigger into briefs that can run in parallel.
