# 03 — Chapter map: what happens, where it's coded, which files it uses

## How the scroll engine works (read once)

- Each animated chapter is a `<section class="scene" data-scene="NAME" style="--h:520vh">`. `--h` is how long it lasts in scroll (520vh = 5.2 screens). Inside it, a sticky `.stage` stays pinned while you scroll through.
- Progress **p** runs from 0 (the section pins) to 1 (about to leave). Every frame, `frame()` in `src/js/v4_core.js` calls `S[NAME](p)`.
- Timing helpers (in `v4_base.js`):
  - `seg(p, a, b)`: 0 before a, 1 after b, linear in between. "This happens between 13% and 24% of the chapter."
  - `bell(p, a, b, c, d)`: fades in from a to b, holds, fades out from c to d.
  - `ease`, `eo` (ease-out), `lerp`, `clamp`.
- **To make something slower or longer:** widen its `seg`/`bell` range, or raise the section's `--h` in `src/index.html`. To make it faster, narrow the range.
- `scene joined` = this section overlaps the previous one by one screen, so the previous last frame and this first frame are the same moment (seamless). Joined: edition, numbers, casebook, cases, ushaOpen.
- Plain sections (`grids`, `neue`, `buro`, `lama`, `lisa`, `neut`) scroll normally, with small reveal animations.
- `CHAPS` (v4_new.js) = names in the progress HUD and menu. `PILL` = the bottom pill's copy per chapter. `LIGHT` = chapters with a light background (dark header text). `HDBAND` = chapters where the header gets a cream backdrop band (only `cases`, `index`, `why`).
- Mouse parallax: `$v.mx`, `$v.my` (−1…1) are read in most scenes.
- Phone: `MOB()` is true at ≤ 820px wide. Several scenes have phone branches.

## Intro (before chapter 1)
`#intro` overlay: ASCII scramble "NEW JOURNEY ONWARD" (Locomotive) and "Click on the float" (`V.in_click`). It's skipped for the rest of the session once seen (`sessionStorage njo-in`).

| # | Section id → scene fn | Length | What the visitor sees | Reference | Key assets |
|---|---|---|---|---|---|
| 1 | `#hero` → `hero` | 520vh | Type tunnel (New Journey / Onward / Yours to Grow / Your brand / Your market). The camera flies through it into a 3D field of 24 real NJO video frames, which grows into the painting. | Leonardo | `a/v4/t/*` (24 tiles from real videos, list `FIELD_T`) |
| 2 | `#edition` → `edition` (joined) | 820vh | ① Living painting ("Fig. 01 · The Captain Sets Sail", ping-pong frame sequence) with the left chapter index. ② It opens into an engraving with stars and one big word. ③ Zoom into the captain's eye, handed over exactly to the 73-frame dive sequence. | Shopify Editions + Monolith | `a/v4/live/` (frames), `paint_hero.webp`, `paint_engr.webp`, `face_up.webp`, `a/v4/dive/` (73 frames, red toned down) |
| 3 | `#numbers` → `numbers` (joined) | 900vh | A burned act card "Act I · The Numbers" fades in and burns away. The clay globe rises with 7 office tags and "Join…" copy. A concave cylinder of rolling numbers (10 / 22 / 700+ / 55+ / ×200) with a note per number (`NUM_NOTE`). An iris opens on the casebook painting. | Monolith, Neue, Leonardo | `a/v4/land.json` (globe), `paint_cases.webp` |
| 4a | `#casebook` → `casebook` (joined) | 420vh | Painting with case cards flying out ("Cases with receipts"), then a torn-paper rip slides up. | Shopify (rip) | `paint_cases.webp`, case images `a/case*.webp` |
| 4b | `#cases` → `kick` (joined) | 420vh | Grids: a square kicks the block letters CASES / RECEIPTS. They fly with physics, the square rolls, drops, flattens and stretches into a bar. | Grids03 | canvas, letters from `BL` |
| 4c | `#index` (plain `grids`) | — | Table of contents by industry (4 industries, `IND`, `IND_D`). Case rows with logos and the key number; click opens the case viewer (`openCase`). Footnotes ¹²³⁴ explain the numbers. | Grids03 | `a/logo_*.webp`, `a/case01–15.webp` |
| 5 | `#wall` → `wall` | 360vh | Garcy room: a WebGL barrel-distorted wall of 130 real video frames. It pulls back from one tile; drag or move the mouse to look around; hovering lights a tile; "SKIP THE ROOM" ring. | Garcy | `a/v4/wall_atlas.jpg`, `a/v4/wall_meta.json` |
| 6 | `#clients` → `clients` | 560vh | "Fig. 02 · He's checking who trusts us". The Alexander statue's laptop opens (frame sequence) into a client world with counters (17/18 clients still with us, years together). It shrinks into a toy box on a vinyl record: "It was never a world. It's a toy box on a record. Every market is." | Jelly's own idea (brief) + Monolith | `a/v4/lap/`, `a/v4/box/` frames, `a/alexander`… |
| 7 | `#passport` → `passport` | 1100vh | A painted hall zooms in, then a shelf of passports, one per idea/industry. Each flies in, the cover opens, logo stamps land page by page, a stamp counter runs, then it flies out. | Jelly's idea (round 5) + Shopify editorial | `paint_hall.webp`, `a/v4/lg/*` (130 logo masks), `a/pass_*.webp` |
| 8 | `#tools` → `tools` | 760vh | "Seven tools. One number: revenue." The seven tools change on scroll (totem, `setTotem`) with a looping video per tool and parallax. | Leonardo / Shopify cards | `a/tot1–7.webp`, `a/loop_tot1–7.mp4` |
| 9a | `#how` → `nrip` | 300vh | Neue paper rip opens across the screen to the headline, stickers fly apart. | Neue | — |
| 9b | `#howBoard` (plain `neue`) | — | Folder tabs, app window, bento cards, five stops from brief to growth, the octopus PM ("eight arms, all on your project"), "What we can take on". | Neue | `a/octopus.webp`, `a/tentacle.webp` |
| 10 | `#formats` → `formats` | 900vh | Three formats morph (circle → triangle → rectangle) with four echo shapes spinning inside and text running round the shape. A rolling word list, floating cards, then a portal of rings opens one inside the other into a dial of "symptoms" (`D.symptoms`). | Format (Obys) | SVG / clip-path only |
| 11 | `#why` (plain `buro`) | — | Principles: giant type with sticker icons, numbered rows, "Every project, one number: revenue", clients through the years. | Burocratik | custom SVG stickers |
| 12 | `#team` (plain `lama`) | — | Dot-matrix banner from video, reacting to the cursor; PiP card "This is us"; team numbers (30+ specialists, 7 offices, 22 countries, since 2016); logo marquee. | Lama Lama | `a/v4/dots.mp4`, `a/v4/pip.mp4`, `a/v4/heads.mp4`, `head1.webp` |
| 13 | `#os` → `os` | 640vh | Painted room. Zoom into its screen, which becomes the NJO·OS desktop (first-Mac style). Apps: Cases, Clients, Chat with NJO, USHA, a fishing game, Readme, Trash; draggable windows, wallpaper, sticky note (three apps auto-open). Exit: the desktop shrinks into the pink retro Mac (its screen shows USHA's ember eyes) and the Mac flies off. | Neutomni | `paint_os.webp`, `pink_mac.webp` |
| 14a | `#ushaOpen` → `ushaOpen` (joined) | 300vh | USHA painting fades up from dark with the word and line. | LISA / USHA brand | `paint_usha.webp` |
| 14b | `#usha` (plain `lisa`) | — | Conversation with USHA: typed lines (`LISA`), question chips (`LISA_Q`), signals (`US_SIG`), ember eyes. | LISA | `a/usha_lisa.webp` |
| 15 | `#contact` (plain `neut`) | — | "NJO · ONWARD", "A portfolio shows past projects…", red blocks (First talk / Strategy draft / Demo production / $0 your decision), contacts with copy buttons, rebus address footer (3 lines), physics wordmark. | Neutomni + Locomotive | — |

## Always-on layers
- **Header** (`.hd`): logo, menu, EN/RU switch, "Free demo" CTA. Cream band on `HDBAND` chapters.
- **Progress HUD** with Roman numerals (`ROMAN`) and chapter names (`CHAPS`).
- **Bottom pill** with per-chapter copy (`PILL`), Burocratik style.
- **Menu** jumps to any chapter (`goScene`).
- **Case viewer** (`#cv`): opened from the index and from the OS Cases app.

## Scene → function quick finder
`src/js/v4_core.js`, object `const S = {` : `hero`, `edition`, `numbers`, `casebook`, `kick` (→ `kickDraw`), `wall` (→ `wallInit`/`wallDraw`, WebGL), `clients`, `passport`, `tools`, `nrip`, `formats`, `os` (+ `buildDesk`, `openApp`, `appBody`, `chatAsk`), `ushaOpen`. Also: `burnInit/burnCard/burnDraw` (act card), `drawGlobe` (d3 globe), `dotsDraw` (Lama dots).
Builders in `src/js/v4_new.js`: `buildField`, `buildEdition`, `buildCyl`, `buildCards`, `renderToc`, `renderCases`, `buildPassports`, `buildBuro`, `buildRebus`, `render` (calls all), `setFmt`, `setSym`.
