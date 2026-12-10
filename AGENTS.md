# Rules for coding agents (Codex and others)

You are working on the NJO Business Solutions company website: one long scroll-driven page with painted scenes on a 3D stage, plus case pages, in Russian and English. A control room reviews everything you return.

## Always

- Work on a new branch and open a pull request to `main`. One brief, one pull request.
- Touch only the files your brief names. If something else looks wrong, report it in the PR; do not fix it.
- Read `brand/identity.md` before changing any visible text, and `.claude/skills/njo-motion/SKILL.md` before changing anything that moves.
- Run the checks listed in your brief and paste their output in the PR. For visible work, add screenshots at 360, 390 and 1440 px in both languages.
- Russian text is typeset correctly: «ёлочки», non-breaking spaces in numbers, comma decimals. English uses curly quotes and proper dashes.
- All visible copy is real HTML text, present with scripts turned off. Nothing readable is drawn into a picture or a canvas.
- Fonts, scripts and pictures are self-hosted from this repo, with their licences recorded.
- Reduced motion and a failed 3D start must leave a complete, readable page.

## Never

- Never merge, deploy, delete a branch, change repository settings or touch the hosting or the domain.
- Never read, print, log or commit a key, token or password. Never create an env file with real values.
- Never copy a file, picture, text or code from any other website. The reference study in `control-room/plans/` describes a style to match, not material to take.
- Never generate, redraw, recolour or replace a picture, a 3D object, a video, the logo or any brand mark. Use only files in `assets/approved/` and `brand/kit/`.
- Never add a library or a dependency that the brief does not name.
- Never write AI model names in commits, PR text or code comments.
- Never invent a fact, a client, a review, a number or a legal text. Use `[CONFIRM: …]` and say so in the PR.

## If blocked

Stop and say what blocked you. A clear "I could not do X because Y" is a good result; a guess is not.
