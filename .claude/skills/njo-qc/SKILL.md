---
name: njo-qc
description: Run the six-pass quality gate for the NJO website on a pull request, a diff, a page, new copy or a batch of generated art before it is merged or shown as final (scope, evidence, brand standard, art, safety, live check), and return PASS/FAIL per pass with blocking findings. Use before any merge, when a Codex or worker PR comes back, when the owner says "check this", "review the PR", "is it ready", or before going live.
---

# NJO website quality gate

Nothing merges until every pass that applies succeeds. A fix re-runs that pass and every pass after it. A worker's own "done" and its own tests are not evidence: check them.

## Inputs

The PR or diff, the brief it was built from, and for art the score sheets from `njo-art-judge`. Read other files only when a pass needs them.

## Pass 1: Scope

- The change does what the brief asked and nothing else. No unrelated files, no surprise libraries, no leftover debug code.
- Every numbered note from the owner that this work covers is ticked in the plan file.

## Pass 2: Evidence

- Every fact shown to a visitor (numbers, years, countries, offices, results of a case) matches `brand/identity.md` exactly, and carries its footnote where the brand's tone rule asks for one. One figure per fact across the site and across both languages.
- No invented reviews, awards, history, people, clients or scarcity. Anything unconfirmed is still marked `[CONFIRM]` and is not in the built page.
- A client's name, logo or case appears only if that client's approval is recorded in `brand/identity.md`.

## Pass 3: Brand standard

- Copy follows the voice in `brand/identity.md` and `knowledge/voice.md`: numbers first, plain business talk, no buzzwords, no generic AI phrasing. Russian and English are each written natively, with correct typography.
- The logo is the supplied file, unmodified, with its clear space. NJO Pink is the one loud colour.
- The look follows the website edition in `brand/visual-world.md` and `control-room/DECISIONS.md`.
- Motion follows `njo-motion`: the scroll drives every scene, the melt is the only chapter transition, reading sheets stay calm.

## Pass 4: Art (anything with pictures, clips or 3D)

- Every generated file has an ACCEPT sheet from `njo-art-judge`, with no hard fail, and the owner's approval recorded.
- No picture, 3D object, text, typeface file or code taken from the studied reference site. No scene that redraws one of its compositions.
- The set is consistent: one painting manner per chapter, one light direction per scene, NJO Pink at its true value.

## Pass 5: Safety

- No key, token or password in the diff, logs, screenshots or test output. No real personal data in fixtures.
- The contact form sends only what it shows, to the destination recorded in `control-room/DECISIONS.md`, with the consent wording the owner approved. Legal texts are drafts until NJO's lawyer approves them.
- Outside services are only those recorded in `control-room/DECISIONS.md`.
- Every typeface, picture and library in the diff has a licence that allows this use, recorded where it was added.
- For risky diffs run `/differential-review` and `/security-review`.

## Pass 6: Live check (on the preview link, and again after launch)

- The project's test command is green.
- Phone and desktop: no horizontal scroll at 360, 390 and 1440 px, no console errors, no failed requests, both languages.
- The budgets in `njo-motion` hold. Reduced motion and a failed 3D start both show stills, and every word is still readable.
- The contact form is sent once end to end and arrives.

## Output

| Pass | Result | Finding |
|---|---|---|
| 1 Scope | PASS / FAIL | … |
| 2 Evidence | PASS / FAIL | … |
| 3 Brand | PASS / FAIL | … |
| 4 Art | PASS / FAIL / n/a | … |
| 5 Safety | PASS / FAIL | … |
| 6 Live | PASS / FAIL / pending | … |

Then: **Verdict: merge / fix first / reject**, with the exact fixes needed. A merge still waits for the owner's word "merge".
