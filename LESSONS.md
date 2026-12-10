# Lessons from earlier projects, written as rules

These were paid for on earlier NJO projects. Each is a rule here from day one. The fuller versions live in `control-room/kit/`.

## 1. The owner

- One message at a time. Say exactly what to press and exactly where to paste.
- Every reply has the same shape: a one-line verdict; bold-labelled bullets or a small table; "What I need from you" with at most three items, each answerable in one word; a waiting list of what is still open; and the line "Nothing is live until you say yes".
- Merge only on his word "merge".
- Plans, copy and briefs go to him as Artifact pages. Never send him a `.md` file.

## 2. Workers

- One helper session at a time, doing everything itself. The owner is asked for at most one press per live change.
- Workers never merge, deploy, change settings or handle secrets.

## 3. Live changes

- Back up first, and wait for the backup to finish.
- Install at a quiet hour.
- Watch with light checks, one at a time. A burst of our own checks once took a small two-CPU server down for fifteen minutes.
- Roll back automatically on any server error (5xx).

## 4. Facts

- Verify company details against the public register before publishing. A wrong registration number once sat on every page of a site for weeks.
- Mark every unknown `[CONFIRM: …]` and keep it out of the build.
- Never invent people, reviews, awards or numbers.

## 5. Accounts

- Before asking anyone to add an account anywhere, name the exact account. A mix-up once made the wrong account the owner of a search-console property.

## 6. Reviews

- Check every worker PR against a baseline run on `main` before merge.
- Classify every failing test as pre-existing or new. Never weaken a test to make it pass.

## 7. Audits before delivery

- Run an independent audit and a read-only walkthrough of the live site, then merge both into one fix list.

## 8. Long chats

- Long chats lose the thread. Hand off to a fresh session with `control-room/STATE.md` before the context runs out.

## Added on this project

- **Check the repo list before blaming access.** A repo that "could not be reached" turned out to exist under a misspelled name and as public. List what is visible first, then ask the owner for one fix.
- **A reference sets a style to match, never material to take.** Record the line in `DECISIONS.md` on the day the reference is chosen, so every worker brief carries it.
- **The cloud test browser has no graphics card.** It proves that a 3D scene is correct; only the owner's phone and laptop prove that it is smooth.
