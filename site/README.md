# The proof scene

One opening, one chapter and the melt between them: the test of whether the site can reach the reference's level before the other eleven chapters are produced. Round two, after the owner's review (see the last section of `control-room/DECISIONS.md`).

| Path | What it is |
|---|---|
| `index.html`, `css/site.css` | The page: real text in normal flow over a fixed stage; Russian with an English switch. No reading sheets: each short text has a place inside the picture and holds it while the scene acts |
| `js/stage.js` | The stage: painted layers at different depths, a camera driven by scroll, and the pass that melts one scene into engraved lines and into the next. Also: a word of the page painted inside the scene, rippling water, a flickering light, a blinking eyelid, dust, and figures that rock when touched |
| `js/scenes.js` | The scene sheets: layers, depths, movement, placing for upright phones, and when the camera visits which piece |
| `js/main.js` | Reads the scroll, picks the scene and the melt progress, fades the short texts in and out; a still-picture mode for reduced motion and for devices without graphics support |
| `vendor/` | three.js 0.187.0 as one file, with its licence |
| `fonts/` | Three lettering sets for the owner to choose from (Cormorant; Inter Tight with Source Serif 4; Unbounded with Source Serif 4), plus Imperial Script and Great Vibes for the script capital. All free, each with its licence |
| `art/` | The painted layers, cut and compressed, and still pictures of each scene for wide and upright screens |

The small "Lettering 1 2 3" control at the bottom right is a test control for the owner's choice. It is removed once he has chosen.

Run it: `python3 -m http.server 8765 --directory site`, then open `http://localhost:8765/`. Add `?mode=stills` to see the still-picture mode.

Checked in a test browser at 1440 × 810 and 390 × 844: no page errors, no failed requests, no sideways scroll, both modes, both languages, three lettering sets. Smoothness cannot be judged there (no graphics card): it is judged on the owner's phone and laptop.

The owner sees it as a private page published from this folder as it is (the licence files get a `.txt` ending there). One `meta` line in `index.html` exists only for that preview page and is removed when the production site is built.
