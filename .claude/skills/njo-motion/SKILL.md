---
name: njo-motion
description: Design, build and review motion for the NJO website, covering the fixed 3D stage with painted scenes driven by scroll, the melt between chapters, particles, chapter lettering, the calm reading sheets with looping cards, with the asset pipeline, performance budgets and fallbacks. Use when working on any animation, a scene's timeline, the melt effect, scroll behaviour, the phone fallback, or when the owner asks about "the animation", "the morph", "the transition", "scroll", "make it move" or "it feels slow".
---

# Motion on the NJO site

The site is one long page of chapters. Behind the whole page sits one fixed 3D stage. Each chapter opens with a painted scene on that stage; the visitor's scroll plays it. A melt carries one scene into the next. Between scenes a pale reading sheet slides over the stage with the real content. What was measured on the studied reference is in `control-room/plans/reference-study.md`; read it before touching any motion.

## Principles

1. **The scroll is the play button.** Every scene has its own timeline, tied to the scroll position, forwards and backwards. Nothing in a scene plays on its own clock except ambient particles and a slow idle drift.
2. **One scene takes about one to one and a half screens of scroll.** A scene stretched over four screens feels slow; a scene that plays by itself feels like a cheap video (learned on an earlier project).
3. **One stage, one melt.** There is a single canvas behind the page and a single transition between chapters: the painting turns into engraved lines from one point outward, sparks fly, the next painting forms from the lines. No other transition is added without a recorded decision.
4. **A scene is a painting with depth.** Layers of one painting set at different distances, plus a few real 3D objects that turn with the scroll. The camera moves a little; the pointer tilts the view a little (a few hundredths of a turn, never more).
5. **Lettering is real text.** The chapter word, the lead sentence and every card are HTML over the canvas, moved by the same timeline. Nothing readable is drawn into a picture.
6. **Reading sheets are calm.** Cards may hold one small loop each. Nothing on a sheet is driven by scroll except its own slide over the stage.
7. **Stills are the fallback for everything.** Phones and weak devices get a still painting per chapter with the lettering and light effects on top; so do reduced motion, data-saver, a failed 3D start or a frame rate that stays low. The page must be complete without a single frame of animation.

## The engine

- **Renderer:** three.js, one fixed full-screen canvas. Scenes are loaded and released chapter by chapter; only the current scene and its neighbour are in memory.
- **Timeline:** one timeline per scene, driven by the scroll progress of that chapter's section. Smooth scrolling on desktop pointer devices only, off under reduced motion and on touch.
- **The melt:** a full-screen pass over the rendered scene: an edge-detect "engraving" of the picture, revealed by a mask that grows from a centre point, cross-faded into the next scene's engraving and then into its paint. The centre point and timing are per transition.
- **Textures:** paintings as compressed GPU textures with a plain-image fallback; a separate still made for phones per chapter.
- **3D objects:** compressed models with their materials baked; movement comes from the scroll timeline.
- **Loading:** the opening still is a normal `<img>` (the largest paint). The stage starts after it. Each chapter's assets load when the visitor is one chapter away.
- **Libraries** are pinned and self-hosted with their licences recorded. No second 3D or animation library without a recorded decision.

## Budgets (starting values; revise after the proof scene and record the change)

| | Desktop | Phone |
|---|---|---|
| Before the first interaction | ≤ 3 MB | ≤ 1.5 MB |
| One chapter's scene assets | ≤ 4 MB | ≤ 1 MB (still + light effects) |
| Whole page, scrolled to the end | ≤ 45 MB | ≤ 14 MB |
| Largest paint | ≤ 2.5 s | ≤ 4 s |
| Layout shift | ≤ 0.1 | ≤ 0.1 |
| Smoothness in a scene | 60 fps | ≥ 45 fps on a mid-range Android |

For comparison, the studied reference loaded about 75 MB on one full desktop scroll. Rendering stops when the tab is hidden and when a sheet fully covers the stage. Below 30 fps for two seconds, the stage swaps to stills for the rest of the visit.

## Checklist before a motion PR

- [ ] Every chapter is reachable from the chapter list and by keyboard; focus is visible over the canvas.
- [ ] Reduced motion and data-saver show stills; every animation, including card loops, stops.
- [ ] All copy is in the HTML with scripts turned off, in both languages.
- [ ] No horizontal scroll at 360, 390 and 1440 px; scrolling back plays every scene in reverse with no jump.
- [ ] Budgets above measured with throttled CPU and a mid-range phone profile; numbers in the PR.
- [ ] Tested in a WebKit engine as well as Chromium. The cloud test browser has no graphics card: it proves correctness, never smoothness. Smoothness is checked by the owner on a real phone and laptop before a scene is called done.
- [ ] No listener, texture or geometry leak after scrolling the whole page five times.

## Skills to call, in order

1. `/choreograph` and `/animation-vocabulary` to name and time the moves of a scene.
2. `/cinematic-scroll-storytelling`, `/gsap-scrolltrigger-storytelling`, `/gsap-scrolltrigger`, `/gsap-timeline` for the scroll timeline patterns.
3. `/review-animations`, then `/animation-performance`, `/fixing-motion-performance` and `/core-web-vitals` before the PR.
4. `/mobile-native` for touch behaviour; `/scroll-scrubbed-visual-sequence` for the phone fallback if a still is not enough.

## Don't

- Don't copy shader code, timelines, models, textures or any other file from the studied reference. The effect is rebuilt from its description.
- Don't let a generated picture or clip go straight to the site: it is judged with `njo-art-judge` first.
- Don't scrub a long video with `currentTime` on phones.
- Don't animate the logo artwork itself. Light may move across a scene that contains it.
- Don't add a second kind of transition, a cursor effect or a sound without a recorded decision.
