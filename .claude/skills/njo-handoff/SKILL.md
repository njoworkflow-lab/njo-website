---
name: njo-handoff
description: Save where the NJO website work stands so a fresh session can resume cheaply. Updates control-room/STATE.md (done, in flight, next, open decisions) and appends new decisions to control-room/DECISIONS.md. Use at the end of a session, before the conversation gets long, when the owner says "save", "we'll continue later", "I'm near my limit", or after a merge.
---

# Hand off NJO website work

A new session should be able to continue from the files alone, without reading the old chat.

## Steps

1. **Read** `control-room/STATE.md` and the last 10 lines of `control-room/DECISIONS.md`.
2. **Update `control-room/STATE.md`.** Keep it under 80 lines. Replace stale lines; don't append forever.
   - **Live now:** what is deployed and working (with PR links).
   - **In flight:** open PRs, Codex tasks, Higgsfield batches (job IDs, which scenes), who has each and what comes back.
   - **Next:** the next 3–6 tasks, each with its route from `njo-route`.
   - **Waiting on the owner:** content, permissions and answers still missing, with their dates.
   - **Open decisions:** questions waiting on the owner, with the options.
   - **Watch:** anything that needs checking (a fact to confirm, a licence, credits left).
3. **Append to `control-room/DECISIONS.md`** one line per decision made this session:
   `YYYY-MM-DD · decision · why · alternatives rejected`
4. **Commit** both files on the working branch with a short message, and push.
5. **Tell the owner** in two lines: what is saved, and the exact sentence to start the next session with.

## Rules

- Never write keys, tokens, passwords or anyone's personal data into these files.
- Facts only. No narration of how the session went.
- If a decision was reversed, mark the old line `superseded by <date>` instead of deleting it.
