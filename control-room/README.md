# Control room

Read once per new session if the task is more than a small edit. Generated from the starter kit's PROCESS.md section 1;
the full process (routing, briefs, QC gate, handoff, git, go-live) is in control-room/kit/PROCESS.md.

## 1. The control-room model

One **control room** session plans, decides, writes briefs, routes work to the cheapest capable worker and checks quality. Other sessions, models and platforms do the heavy execution. (`control-room/README.md`)

### The 12 lessons
1. The cost unit is an accepted result, not a token price. A cheap route that fails review costs more than a strong route that passes first time.
2. Long chats burn the most limit. Keep state in files so a fresh session starts cheap.
3. Separate the roles: lead (plans, decides, reviews), critic (challenges), implementer (builds), verifier (tests).
4. Effort is a cost dial: Medium by default, High for hard work, xHigh or Max only when a measured test shows a gain.
5. Write a self-contained brief before delegating.
6. Delegate only bounded, checkable work. Ambiguous decisions stay in the control room.
7. Debate before building when a decision is expensive. A different model challenges the plan; its findings are evidence to check, not orders.
8. Verify independently. A worker's own "done" and its own tests are not proof.
9. Skills are versioned procedures, but each adds context. Install selectively.
10. Add a platform only when it owns a clear role: Claude for lead and review, Codex for building.
11. Plan around the reset. Prepare 3–6 independent briefs before the weekly reset, then run them in parallel.
12. Keep secrets out of chats, prompts, screenshots and repos.

### Roles

| Role | Who | Model |
|---|---|---|
| Control room (lead) | Main Claude session | Sonnet Medium by default; Opus for architecture, security, risky reviews and all design work |
| Readers | Subagents | Haiku or Sonnet. `.claude/settings.json`: `{"outputStyle":"Concise","env":{"CLAUDE_CODE_SUBAGENT_MODEL":"sonnet"}}` |
| Implementer | Codex (ChatGPT Pro) on the GitHub repo, or a Claude worker session | Codex default, or Sonnet Medium |
| Critic | Codex, or a fresh Claude session | A different model from the author |
| Verifier | Tests, GitHub Actions, live checks, a real browser | — |
| Owner | Jalal | Approves direction, tests as a visitor, says "merge" and "go live" |

### The loop for every piece of work
1. **Idea → decision.** Ask at most 2 questions; record the decision in `control-room/DECISIONS.md`.
2. **Route** with the route skill (§2).
3. **Brief** with the brief skill (§3), as a GitHub issue or as text for Codex.
4. **Execute.** The worker builds on a branch and opens a PR.
5. **Verify.** Tests and Actions run; website changes are opened in a browser.
6. **QC** with the QC skill (§4).
7. **Merge, deploy, log** only on the owner's word "merge". The handoff skill (§5) updates `STATE.md`.

### Owner rules for website design (carried over from earlier projects)
- **No unattended runs on the website.** On an earlier project an unattended batch redesign was rejected and reverted.
- Design and creative work happens in the owner's control-room session on the strongest model at High, one section at a time.
- Each section gets a preview link and the owner's yes before any merge.
- No two sessions edit the same files: split work by lane. Codex builds from very precise briefs.
- **Gates per staged section:** Codex PR → control-room review → preview link → QA → owner's yes.

### Saving limits
- The control room is for decisions, briefs and reviews. Heavy reading goes to subagents that return conclusions.
- Start a fresh session per phase; resume from `STATE.md`, not from chat.
- Send one complete message, not many small ones. Give file paths; don't paste whole files or logs.
- Workers default to Sonnet Medium (Haiku for mechanical work). One task per worker session; close it when the PR is up.
- Big implementation goes to Codex (separate ChatGPT allowance). Review is cheaper than writing.
- Default effort Medium; High only for architecture, security or design.

### Codex setup
- **Now:** in ChatGPT, open Codex and connect GitHub with access to the repo. The control room writes the brief (as an Artifact page with a copy button: see §3, "Codex task page"), the owner pastes it into Codex on the right repo, Codex opens a PR, the owner says "PR is up".
- **Also works:** the Codex CLI inside a Claude cloud session after `codex login --device-auth` (the OpenAI domains must be allowed in the environment). Later on a desktop: the `codex@openai-codex` Claude Code plugin or `delegate-skills`, after inspecting each package.
- **Rules:** Codex never gets secrets and never merges. Every Codex PR goes through QC.
- **Codex cloud environment for websites:** Node 22 plus Playwright with system Chromium at `/usr/bin/chromium` and a smoke script. If Codex claims it has no browser, check the environment first (on an earlier project a task wrongly assumed Codex had no browser).
- Turn on Codex code review on GitHub for the repo.
- Skip Gemini and free preview models. Add a platform only for a measured bottleneck.
- **Recheck before relying on anything:** plan limits, model availability, prices, Codex features, third-party skill repos.

