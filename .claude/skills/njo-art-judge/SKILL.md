---
name: njo-art-judge
description: Judge whether a generated picture, layer set, 3D object or clip for the NJO website is good enough to show, checking the painting manner of its chapter, originality against the studied reference, anatomy, light, NJO Pink accuracy, fitness for depth layers and consistency with the set. Returns a scored sheet with ACCEPT, RETOUCH or REJECT and the exact reason. Use on every output from Higgsfield or any other generator before the owner sees it, when asked "is this good enough", "accept or reject", "judge this render", or when comparing candidates.
---

# Art judge

The site's scenes are paintings: an old-master manner by default, and for some chapters another classical tradition recorded in `control-room/DECISIONS.md`. This skill is the gate. Nothing generated reaches the owner, the repo or a page without an ACCEPT sheet.

Judge as a painter and a retoucher would, at 100% zoom, with the references open next to the candidate. Be strict: a wrong ACCEPT costs the brand; a wrong REJECT costs one more generation.

## What to have open

- `brand/visual-world.md`: the website edition, the palette, the hero character and the meaning of each object.
- The scene's entry in `control-room/plans/` (subject, layers, which objects are 3D, where the melt starts).
- The approved master of the chapter, once one exists: manner, light direction and grade every later picture of that chapter must match.
- The screenshots of the studied reference kept outside the repo, for one purpose only: to check that the candidate does not reproduce one of its compositions.

## Step 1: objective checks (script)

```sh
python3 scripts/judge.py image candidate.png --roi x,y,w,h --swatch "#EF3067"
python3 scripts/judge.py video clip.mp4          # or: frames <folder>
```

`--roi` is a rectangle drawn inside a pink object; the swatch is NJO Pink. Exit code 2 means an objective hard fail: stop, reject, do not score.

| Check | Trust it? |
|---|---|
| Resolution, format | Yes |
| Pink object colour against NJO Pink (ΔE2000) | Yes, when the ROI holds only the object and the object is meant to be flat brand pink; a painted, shaded pink is judged by eye |
| Clip checks: exposure flicker, a jump or cut, frozen frames | Yes |
| Uniform sharpness, too-smooth areas | Hints only: look at them |

"AI detector" sites and beauty scores are not evidence either way. Never use them.

## Step 2: hard fails (any one = REJECT, no score)

1. **A copied composition.** The candidate reproduces a scene of the studied reference: the same figures in the same poses and arrangement, or one of its specific invented objects. The manner may match; the picture must be new.
2. Any letter, logo, seal or signature drawn by the model. The NJO logo is the real file, composited.
3. A recognisable real person, or a named artwork redrawn so closely that it reads as that artwork rather than its manner.
4. Wrong anatomy: a hand with a wrong number of fingers, impossible joints, a broken face.
5. A manner that breaks inside one picture (part oil painting, part photograph, part plastic render) where the scene does not call for that contrast. The intended contrast is: a painted world with a few modern objects in it.
6. Halo, ringing, banding or smeared texture visible at 100%.
7. In clips: a morph of a subject's identity, flicker, or a cut.
8. A layer set that cannot be separated: the subject has no clean edge, or the background behind it was never painted.

## Step 2b: the two checks the owner asked for by name (11 Dec 2026)

He rejected a picture for "the angle is not nice and the table angle is wrong" and asked that every generated picture be reviewed and critiqued before he sees it. Any one of these is a REJECT:

9. **Broken perspective.** One eye level for the whole picture: the horizon, the floor tiles, the table top and the figures must agree. A table seen from above beside a figure seen at eye level is a fail. Compare the camera height, distance and angle with the approved frame of the neighbouring scene; a new scene keeps that straight-on, standing-eye-level view unless the plan says otherwise.
10. **Broken light continuity.** The hour of each scene follows the scene before it: sunset, dusk, night, deep night, first light, morning. A scene never jumps (a morning window straight after a night scene is a fail). Check the hour against `control-room/OWNER-DIRECTION.md` before generating, and again on the result.

Write the critique down before choosing. Look at 100% at the hands, the face, every edge of the table, and where objects touch a surface. Never show the owner a picture with a named defect and a note about it: fix it or regenerate first.

## Step 3: score sheet (100 points)

| Criterion | Points | Full marks when |
|---|---|---|
| Painting manner | 25 | Reads as a real painting of its tradition at first glance: brushwork, craquelure or ground where the tradition has them, period palette |
| Subject and meaning | 20 | Shows the chapter's idea with NJO's own subjects (`brand/visual-world.md`); a visitor could say what the chapter is about |
| Light and form | 15 | One light with a clear direction; forms turn; shadows agree |
| NJO presence | 15 | The modern objects are NJO's; pink is NJO Pink and it is the one loud colour; nothing fights it |
| Fitness for the stage | 15 | Clean separable layers, room for the chapter word and the lead, the subject inside the phone crop, a clear point for the melt to start |
| Consistency with the set | 5 | Matches the chapter master and sits well next to its neighbours |
| Technical cleanliness | 5 | Right size and aspect, clean edges, nothing stray |

**Verdict**

- **ACCEPT:** 85 or more, and no line below 60% of its points.
- **RETOUCH:** 70–84. Name the exact fix (regenerate with which change, or which retouch). One round, then re-score from zero.
- **REJECT:** below 70, or any hard fail.

## Step 4: the blind check (the opening and every chapter master)

Before the owner sees a master: show the candidate to a fresh subagent that has no history and ask three things. "What is this picture, and what tradition is it painted in?" "What looks wrong at 100%?" "Does it remind you of a specific existing picture or website? Which?" A wrong tradition, a named defect or a named source sends it back.

## Output (one block per candidate)

```
File: …            Scene: … (from the plan)        Tool and job ID: …
Objective checks: pass / HARD FAIL (which)
Hard fails: none / …
Scores: manner __/25 · subject __/20 · light __/15 · NJO __/15 · stage __/15 · set __/5 · technical __/5 = __/100
Verdict: ACCEPT / RETOUCH / REJECT
Why, in one line: …
If RETOUCH: the one change to make: …
```

## Rules

- Compare, never judge from memory: the references are open every time.
- Judge the picture, not the prompt and not the effort spent.
- Credits are spent only after an estimate and the owner's yes. Never use the generator's website-builder, deploy or publish tools.
- Rejects are deleted from the working folder; accepted files move to `assets/approved/` with their sheet.
- Generated pictures are not exclusive property (see the rights notes in `brand/identity.md`); say so if the owner asks to register one.
