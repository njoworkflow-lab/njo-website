# Decisions

One line per decision: `date · decision · why · alternatives rejected`. A reversed decision is marked `superseded by <date>`, never deleted.

## Recorded

- 2026-12-10 · **Bootstrap.** This repo starts from the working rules, skills and lessons of NJO's earlier projects, with no client material from them · so the new site begins with everything already learned · starting from an empty repo, or copying an earlier project whole, both rejected.
- 2026-12-10 · **Site direction (owner).** The story and the style of every part are taken from the studied reference as they are: old-master painted scenes on one 3D stage driven by scroll, a melt between chapters, calm reading sheets with cards, a fixed chapter list, a lighter phone version. Every picture, 3D object, word, video and line of code is made new, and NJO's own elements are placed inside. More styles and stories are added on top · the owner wants a visitor who knows the reference to feel the same world and quality · keeping the deck's cut-out collage look with motion added was offered and rejected.
- 2026-12-10 · **The line on copying.** Style, method, structure and measured values are matched. No file, picture, 3D object, text, typeface file or code is taken from the reference, and no NJO scene redraws one of its compositions figure for figure · a redrawn copy of someone's picture is still their picture, and a copied site is a legal and reputational risk for an agency · none.
- 2026-12-10 · **Languages at launch (owner):** Russian and English. Arabic follows as a second step because right-to-left needs its own layout pass · the decks are in Russian and the markets read English · English only, Russian only, and all three at launch were offered.
- 2026-12-10 · **Typefaces (owner):** the same typefaces as the reference where that is possible; prices are brought to the owner before anything is bought; where a face has no Russian letters, the closest match is used · the lettering is a large part of the style · free look-alikes only was offered.
- 2026-12-10 · **Generated art is judged as painting, not as photography.** The house skill is `njo-art-judge` (the bootstrap brief called it a realism judge; the look here is painted, so the criteria and the name changed) · the criteria must match the look · keeping photographic-realism criteria rejected.
- 2026-12-10 · **Imagery skills are carried over** (six third-party skills for directing generated pictures and video) because the scenes are generated · needed for the art pipeline · leaving them out, as first planned before the direction was set.
- 2026-12-10 · **Client names stay out of the repo for now.** `brand/identity.md` lists what the decks claim without naming clients, until the owner gives the list of clients who approved being shown · the brand kit's own rights note requires each client's approval · copying the deck's case list in was rejected.
- 2026-12-10 · **Services on the site:** the five competencies of the company deck lead as chapters; the seven tools of the cases deck sit inside them as cards · the decks give both lists; five chapters fit the twelve-stop page · proposed to the owner on the plan page with the option to reverse; not yet objected to. `[CONFIRM]`
- 2026-12-10 · **More styles (proposal, not yet confirmed):** most chapters in the old-master manner; a few in an art tradition of a country where NJO works · tells NJO's real story of one team in many markets · `[CONFIRM: owner's yes on the proposal and on which traditions]`.

## Open

- **Stack.** The proof scene is built as plain static files with a pinned, self-hosted 3D library. The production stack (static generator, how two languages are built, hosting) is decided after the proof scene, with its numbers.
- **Typeface purchase.** PP Neue Montreal Bold is bought shortly before launch, not earlier (see the measured study below); the owner pays, so his yes on the price comes then.
- **Does any Russian data rule apply?** The site launches in Russian, NJO has an office in Russia, and the contact form collects personal data. Whether Russian data-localisation and consent rules apply to this site is a question for NJO's lawyer. Business risk if ignored: fines and a blocked site in that market. Fix if they apply: where form data is stored and which outside services load for Russian visitors. No such rule is assumed until the owner decides.
- **Hosting, domain and the current site.** The current site at the company domain answered with a security-certificate error on 10 Dec 2026 and could not be read.
- **Where enquiries land** (email, Telegram, WhatsApp, a CRM) and the consent wording.
- **Analytics and search tools.**
- **Proof for the numbers** and the list of clients who approved being shown (see `brand/identity.md`).
- **The owner's account limits** on each tool (see `njo-route`).

## 10 Dec 2026 · Typefaces: what the check found

Checked on the foundries' pages and Google Fonts on 10 Dec 2026.

| Reference face | Russian letters | Licence | Web price found |
|---|---|---|---|
| PP Neue Montreal (bold grotesque) | Yes | Paid, Pangram Pangram | One style: $40 up to 10k page views a month, $90 up to 25k, $130 up to 50k, $220 up to 100k. Company licences last one year |
| Cigars (display serif) | No (Latin only) | Paid, Heavyweight | One style from about €120, one-time, by company size. Read by an automated session from the buying widget, not confirmed on a page capture |
| Imperial Script (script) | No (Latin only) | Free (SIL OFL) | Free |

- Superseded the same day by the measured study below: the first serif pick (Noto Serif Display, narrow) was wrong, because the reference serif is a light book face, not a narrow display face.
- The serif and the script cannot follow approach A in Russian, because the reference's faces have no Russian letters. For English they could; mixing two serifs across languages is not recommended.
- Not verified: the web licence texts themselves; whether a single-style purchase includes the variable file.

## 10 Dec 2026 · Proof scene: how it is built

- Plain page plus one fixed three.js stage (`site/`). No build step yet; the stack decision for the full site stays open until the owner has judged the proof scene.
- Scenes are painted layers at different depths, moved by scroll; the melt is one full-screen pass over two rendered scenes.
- Phones use the same stage with their own placing and a lower pixel density. Reduced motion and devices without graphics support get still pictures that cross-fade.
- `site/art/` held stand-ins at first; they were replaced by painted layers the same day (see below).

## 10 Dec 2026 · Who decides what (owner)

- 2026-12-10 · **Technical questions are decided by the lead, not brought to the owner** · his words: "you know better than me so you can decide technical questions yourself" · asking him each time, as before, is dropped. What still goes to him: taste (does it look right), money he pays himself, anything that goes live, and the word "merge".
- 2026-12-10 · **Picture credits are spent at the lead's judgement** · his words: "you can spend how you want" · the earlier ceiling of 120 credits per request is dropped. Each spend is still recorded here.

## 10 Dec 2026 · Typefaces: the measured study

Method: each candidate was drawn letter by letter at the same capital height as the reference face, and the overlap of the shapes was measured over 62 letters and digits, together with width and weight of ink. 21 free grotesque families and 37 serif settings with Russian letters were measured. The reference's own font files were used for measuring only and are not in this repo.

| Role | Reference face | In use now | How close | Settings to equal the reference's size and line length |
|---|---|---|---|---|
| Big lettering | PP Neue Montreal Bold | Inter Tight 700 | Best of 21: shape overlap 0.83, width within 4.5% | size × 0.979, letter-spacing −0.031em |
| Serif | Cigars 400 | Literata, optical size 48, weight 350 | Overlap 0.59; the only close candidate with the same weight of ink (ratio 1.03). STIX Two Text and Tinos overlap slightly more (0.64, 0.62) but are a fifth heavier, which shows at once at 44 px | size × 1.000, letter-spacing −0.073em |
| Script | Imperial Script | Imperial Script for English; Great Vibes for Russian | The same face in English. Great Vibes is by the same designer and has Russian letters | none |

- 2026-12-10 · **Big lettering: build with Inter Tight, switch to PP Neue Montreal Bold before launch** · it is the reference's own face, it has Russian letters, and the switch is one file and two numbers; its web licence is priced by monthly views and reported to run for a year, so buying it months before launch pays for time nobody sees · buying now, and never buying, both rejected.
- 2026-12-10 · **Serif: Literata in both languages** · the reference serif has no Russian letters, so a 100% match is impossible in Russian; one serif across both languages keeps the two versions identical in rhythm · the reference serif for English with another for Russian rejected (two different serifs on one site).
- Not measured: paid serif faces with Russian letters, because their files must be bought or requested as trials first. If the serif still looks off to the owner on the proof page, that is the next search.
- Not verified: the licence texts themselves.

## 10 Dec 2026 · Proof scene: the paintings

- Ten painted layers were generated in one round (two skies, far clouds, waves, the fish captain in his boat, a balloon, three figures, a ribbon) from NJO's own brand illustrations as references, and all ten were accepted on the first pass. Cost: 32.5 credits by the account balance (731.1 before, 698.6 after).
- Judged by eye on a contact sheet for manner, NJO's characters and clean edges. The `njo-art-judge` script was not run on them.
- The raw files stay outside the repo; `site/art/` holds the cut and compressed layers.
- The light burst of the melt is tied to a point on a painted layer (the captain's lantern), so it stays on the flame at every screen size.
- The private page for the owner is published from `site/` as it is. In the viewer check it opens with no errors; that check has no graphics support, so it showed the still-picture mode only.

## 10 Dec 2026 · Owner's review of the first proof, and round two

The owner scrolled the first proof and called it "a nice base, about 40% of the reference". His points, each now a rule:

- 2026-12-10 · **No reading sheets. The site is one continuous story** (owner) · the pale sheets of the reference break the world into "scenes, then a document"; he wants journeys, styles, scenes and ideas to flow into each other · keeping the reference's sheet-after-scene rhythm rejected. Consequence: every text and card lives inside a scene, and each chapter's content is told by the scene itself (camera, light, pieces).
- 2026-12-10 · **Never a shade, glow or plate under text to make it readable** (owner: "this is very cheap") · text is part of the composition: each painting is composed with a calm area for it, and the big chapter word is painted inside the scene, behind the figure · darkening the picture under the text rejected.
- 2026-12-10 · **Scenes are close, heroic and strange, and they are alive** (owner) · the first chapter scene was three statues standing in a row with pasted-on light; the reference's scenes are close-ups with small and hidden movements · figures placed side by side as cut-outs rejected.
- 2026-12-10 · **No element without a reason** (owner, about a ribbon) · every object in a scene either tells the chapter's idea or reacts to the visitor.
- 2026-12-10 · **One painting, then layers** (lead, technical) · each scene is painted whole first, so light and shadow belong together; the background without the figure and the figure alone are then made from that painting · painting each layer separately (round one) rejected: it caused the mismatched light the owner saw.
- 2026-12-10 · **Buttons are small paper tags with a pink arrow square; engraved lines run across them under the pointer** (lead) · takes the reference's small tag buttons and ties them to the engraving of the melt · round pills rejected by the owner as off style.
- 2026-12-10 · **Lettering: the owner chooses from three sets shown live in the scene** · he found the first typefaces "basic, like default fonts", although they measured closest to the reference's (which are themselves plain; their effect comes from how they are set). Sets on the proof page: 1 Cormorant throughout (classical, sharp); 2 Inter Tight with Source Serif 4 (closest to the reference); 3 Unbounded with Source Serif 4 italic (poster). All free, all with Russian letters, each with its licence in `site/fonts/`. In all three: giant chapter word, small tight text, a script capital to open a sentence, as in the reference · `[CONFIRM: owner's pick; or custom-drawn chapter words as a further step]`.

Round two as built:

- **Opening:** the fish captain rows past a colossal marble head with pink headphones, half sunk in the sea. The title sits in a thin frame between them. Moving details: the sea ripples, the lantern flickers, the captain blinks, dust drifts in the light, the balloon sways. A click or tap on the captain, the head or the balloon makes it rock.
- **Chapter I:** one colossal statue (blazer for business, headphones and laptop for technology, brush for creative) cut along two cracks into three pieces. The scroll joins them; the seams light up in NJO Pink and stay as fine veins. Then the camera visits each piece while its text appears and the other two step back. The captain of the opening rows by, tiny, far in the background.
- **Credits:** 11.75 for four pictures (the whole painting, its empty background, the isolated statue, the marble head). Balance 686.87.
- **Checked** in the test browser at 1440 × 810 and 390 × 844: no page errors, no failed requests, no sideways scroll, three lettering sets, both languages, still-picture mode with its own upright pictures, a click on the captain.
- **Not checked:** smoothness and the moving version inside the private preview page (the checks there have no graphics support). The new pictures were judged by eye, not with the art-judge script.

## 10 Dec 2026 · Owner's review of round two, and round three

The owner's verdict on round two: "the first version was too much better and way much arranged". He asked to go back to it and raise it: longer scenes, deeper scenes with more and more advanced layers, no buttons at all, and he named lettering, text composition and alignment as still "a huge issue". His earlier points stay in force.

- 2026-12-10 · **Back to the first version's two pictures** (owner) · the captain on the sunset sea with the pink balloon, and three statues in an arcaded hall · round two's dark single broken statue and the colossal head in the sea are dropped. Round two's rule "figures side by side rejected" is withdrawn: the three statues stay, and the heroic feeling comes from the camera visiting each one closely.
- 2026-12-10 · **No buttons on the story page** (owner: "better to have no buttons at all") · the paper tag buttons of round two are removed; the top bar keeps only the logo, the chapter marker and the language switch · how the visitor reaches the contact form is decided with the story map `[CONFIRM: owner]`.
- 2026-12-10 · **Lettering is NJO's own brand lettering** (lead) · two rounds of look-alikes of the reference's faces were both rejected as "basic"; the brand kit already defines a stronger voice: Oswald capitals for display, Manrope for text, a handwritten accent (`brand/visual-world.md`). Giant condensed capitals are also what the reference's own effect rests on. The three-set switch is removed. The earlier decision to buy PP Neue Montreal before launch is withdrawn.
- 2026-12-10 · **Handwritten accent: Marck Script stands in for Denistina** (lead) · the brand's handwritten face has no confirmed licence for web embedding · `[CONFIRM: Denistina web licence]`. If it cannot be licensed, the chapter words and asides are drawn by hand as custom lettering.
- 2026-12-10 · **One text grid** (lead) · every text block has a fixed place and width; the lines of a title are scaled so each is exactly as wide as the block, so both edges are straight in either language; eyebrow, title and lead share one left edge. The big words are painted inside the scene behind the figures and sit on the same grid.
- 2026-12-10 · **Master first, layers taken from the master** (lead) · the hall was painted once as a whole picture, so light, rim light and floor shadows belong together; sky, hall with open arches, each statue and the curtains were then made from that picture · this replaces painting each layer on its own (round one), which caused the mismatched light.
- 2026-12-10 · **Phones have their own arrangement** (lead) · three statues do not fit an upright screen: the side statues are smaller and fade while the camera is on the title card or the middle figure; handwritten asides are hidden in the visits.
- 2026-12-10 · **Still-picture mode shows one still per moment** (lead) · a single wide picture under texts written for close-ups read wrongly; stills are taken from the moving scene itself.

Round three as built:

- **Opening (longer):** wide view with the title in the sky, behind the balloon and the captain → the camera dives through a cloud → close on the captain with "Every journey has a captain" → his lantern starts the melt. Living details: rippling water, flickering lantern, blinking captain, gulls crossing, a ship on the horizon, a fish that leaps, dust in the light. The captain and the balloon rock when clicked or tapped.
- **Chapter I (longer):** title card under the arch with the chapter word and the lead → a close visit to each statue with its text beside it while the other two dim → pull back to all three as curtains close in, with the closing lines. Living details: sun rays, glints on the brush and the laptop, small gulls, the balloon of the opening far in the hall's sky, dust.
- **Credits:** 25.5 by the account balance (686.87 before, 661.37 after) for eleven pictures: the hall's master, its plate, hall, sky, three statues, curtains, gulls, fish, ship. Total so far: 69.75.
- **Checked** in the test browser at 1440 × 810 and 390 × 844: no page errors, no failed requests, no sideways scroll, both languages, still-picture mode, a click on the captain, and the painted chapter word against the page's text block (within 3 px on the left edge, 12 px on the right at laptop size).
- **Not checked:** smoothness, and the moving version inside the private preview page (no graphics support in the checks). Leap, drift, blink and rays were not inspected frame by frame. The pictures were judged by eye, not with the art-judge script. No 3D object yet.

## 10 Dec 2026 · Owner's review of round three, and round four

The owner's verdict on round three: "overall its more better… nice and very good progress". What he asked for: smoother scrolling and no glitches in how elements are arranged; "the black is not matching", lettering below full opacity so it takes hints from the picture, a lighter pink grade for reading; the camera "goes to the same statue two times" and the chapter needs a better opening view; "the statues are flying and shadows are destroyed"; and a wider world: "we don't need to be stuck to the elements of NJO… different elements and different art styles… different people working in that time with fusion scenes like the reference".

- 2026-12-10 · **A room is built with a real floor** (lead) · cause of the "flying" statues: figures were placed in shares of the window while the painted floor scaled differently, so at any window shape other than the two tested they left their painted shadows · now a room is laid out once in the shape it was painted in; the floor is the painting's own floor laid flat; figures stand on it by their feet and throw their own shadow and reflection; shadows are no longer painted into the room.
- 2026-12-10 · **The camera goes from stop to stop, solved for the window** (lead) · each stop names what to frame and in which part of the screen; the camera's place is worked out for any window shape and is kept inside the painting · replaces hand-set camera positions for two fixed shapes with a hard switch between them.
- 2026-12-10 · **One smoothed scroll value drives everything** (lead) · cause of the glitches: the paintings followed a smoothed scroll while the page's texts followed the raw one, and each scroll event measured and rewrote every text block · now texts are painted into the scene and fade from the same value as the camera; pictures are decoded and uploaded before their scene shows; the screen height no longer changes with a phone's address bar; a slow device draws fewer pixels.
- 2026-12-10 · **Lettering: light pink, never black, a little below full strength** (owner) · one light pink taken from the paintings for all lettering, NJO Pink for accents, painted at about nine tenths strength with the scene's grain over it.
- 2026-12-10 · **Chapter I's road** (lead) · all three statues together under the arch with the chapter word in the sky behind them → business → creative → technology → a push into the pink laptop, whose light starts the next melt. No return to a wide view, no statue visited twice. Narrow screens open on the first statue under the curtain and stay with it for its text.
- 2026-12-10 · **A new world beside the statues: people at work, in another painting tradition** (owner) · chapter II is a candle-lit study in the manner of seventeenth-century Dutch interiors, with three groups in period dress and today's tools: a researcher with pink headphones and a glowing tablet over a map, two merchants playing chess on a sea chart with a pink rook, an astronomer in pink trainers at a telescope; an owl and a cat. The group a text speaks about is lit, the others fall into the dark, and the text stands over them.
- 2026-12-10 · **The proof's second chapter is "Strategy"** (lead) · the work map lists stop II as "Numbers", which needs sourced figures; strategy, research and analytics need none · its texts use only counts that describe the offer (`brand/identity.md`): "six kinds of research", each named in a small line under the title, and the promise "One number in the report: revenue". Drafts.
- 2026-12-10 · **A title can hang inside the room** (lead) · on wide screens the chapter word is a layer of the scene (in the sky under the arch; on the study's wall beside the owl), so figures pass in front of it; on narrow screens it stays with the other texts.

Round four as built:

- **Opening:** as in round three, with the title in light pink.
- **Chapter I:** rebuilt on a taller hall painted without floor shadows; three statues on the real floor with cast shadows and reflections; the new road.
- **Chapter II (new):** the study; title on the wall; research, strategy, analytics; an ending at the moon in the window. Living details: candle flames, the glow of the tablet and the rook, moonlight, dust, a breathing cat that stirs when touched.
- **Credits:** 27.5 by the account balance (661.37 before, 633.87 after) for eleven pictures: two candidate paintings of the study, two widened halls used only as reference, the taller hall, the same hall without floor shadows, the empty study, three groups and the cat. Total so far: 97.25.
- **Checked** in the test browser at six window shapes (1440 × 810, 1920 × 1080, 1200 × 900, 1000 × 1000, 554 × 755, 390 × 844): no page errors, no failed requests, no sideways scroll, no text past the screen's edge at twelve stops, both languages, still-picture mode, a click on the captain and on the cat.
- **Not checked:** smoothness, and the moving version inside the private preview page (no graphics support in the checks). The pictures were judged by eye, not with the art-judge script. No 3D object yet. The narrow view of the chess players crops both men's backs on the slimmest phones.

## 10 Dec 2026 · Owner's review of round four, and round five

The owner's verdict on round four: "thats simply perfect". Two fixes asked for and made; one new chapter tried and rejected.

- 2026-12-10 · **One sun in the hall** (owner) · the rays and the glow stood beside the painted sun and read as a second sun · both are now pinned to the painted sun's place in the sky picture, so they stay on it from every stop.
- 2026-12-10 · **No handwritten accent and no side comments** (owner) · "breaks up the mood… remove them and not make them" · every side comment is gone from the page; the handwritten face, its files and its styles are removed; the scroll hint is set in the display face. The question about the brand's own script face is closed: it is not used on the site.
- 2026-12-10 · **Every scene stays in the old-master oil manner** (owner) · a third chapter ("Brand") was painted as a 1900 print workshop in a flat poster manner; the owner rejected it before it was shown as built: "not matching the before style at all… looks like kids stories" · rule: scenes may change era, place, light and subject, never the way they are painted. Deep, lit, painted like the sea, the hall and the study. Flat, outlined or illustrated manners are out. The rejected pictures are not in the repo.
- 2026-12-10 · **The owner's draft ideas, kept as ideas, not orders** (owner: "its not order to use them at all… keep your logic") · cases as a library where a book opens, with the vase; client logos grouped by kind of business; technologies as a storm-night laboratory in the spirit of the old galvanism stories; branches as an age-of-sail harbour with sea rovers. His aim: ideas odd enough that a visitor asks "how did they think of that". Nothing may be taken from any existing film or book: the era and the mood only.

Round five as built:

- **Page:** the same opening and two chapters as round four, with the two fixes. Hall stills remade.
- **Credits:** 21.5 by the account balance (633.87 before, 612.37 after) for nine pictures of the rejected workshop: two rooms, two reworked rooms, three groups, a bird, a lamp. Total so far: 118.75.
- **Checked** in the test browser: no page errors and no failed requests at 1440 × 810, at 390 × 844 in English, and in still-picture mode; one sun and no side comments seen at eight points of the scroll at 1440 × 810.
- **Not checked:** smoothness on real devices; the other window shapes were not re-run this round (the changes do not touch layout).

**Open, for the owner (asked 10 Dec):** the direction of the next chapters. Lead's proposal: one voyage. Each chapter is a port on the captain's road, each a grand oil painting of another world and hour, with people of that time at work and today's tools in NJO Pink; his four ideas fit it as chapters.


- 2026-12-10 · **The visible idea: a world inside every thing; the journey is the hidden layer** (owner) · he chose it over the gallery option · each scene is found inside an object of the one before; the captain hides in every world; the end pulls back out to the sea.
- 2026-12-10 · **Work one part at a time, each tied to the reference and to the sources** (owner) · for every part, in this order: (1) re-study the matching part of the reference: its scene idea, its formation, its motion (`control-room/plans/reference-study.md`, and the live reference again); (2) list the slides of `sources/` this part must carry; (3) name the object and the world inside it, and what is added beyond the reference; (4) one still for the owner's eye; (5) build; (6) check against the reference and against `sources/`; only then the next part. Style, method and formation come from the reference; no picture, text or composition of it is copied.

- 2026-12-11 · **The mix plan is approved** (owner: "Yes" to the twelve parts, "Go") · source `control-room/plans/mix-plan.html`.
- 2026-12-11 · **The chapter list, small buttons and rising sheets come back, as in the reference** (owner) · this replaces his earlier "no buttons at all" and "no reading sheets": closeness to the reference is first, and the sheets are where the content of `sources/` is carried.
- 2026-12-11 · **Coverage check** (lead) · every page of the three decks and the brand book has a row in `control-room/plans/content-map.md` and a place in its cross-index (checked by script: 31/31, 21/21, 20/20, 22/22). This is coverage in the plan; on the site it becomes true part by part, and each part is checked against the map before it is called finished.
- 2026-12-11 · **Real places only; no modern object twice** (owner, on the first stills of part III) · a scene set on the Moon was "totally fictitious", and repeated headphones would look like "a website selling headphones". Every scene is a believable old-world place in the manner of the hall and the study; each modern object appears once on the whole site.
- 2026-12-11 · **The story waits while a sheet passes** (lead, technical) · the scenes follow a scroll that leaves the sheets out, so a sheet can be any length without re-timing a scene.
- 2026-12-11 · **No button that leads nowhere** (lead) · "more" buttons on cards and a contact button are added together with the pages they open.
- 2026-12-11 · **The frame and the sheets are off; the method of scenes 1 and 2 is the rule** (owner) · he saw the chapter list, pills and content sheets built and rejected them: "forced", "copied the content from the PDFs", "chaos", "cheap"; one solid story line, content carried by the scenes themselves. This replaces the same day's "bring them back". The method is written in `control-room/OWNER-DIRECTION.md`, section 0. `site/` was put back to the approved version.
- 2026-12-11 · **Every figure and thing in a scene stands for a piece of content** (owner: the part III stills were "without any meaning") · before a still is painted, each element's meaning is written down; elements come first from NJO's own world and the decks' own metaphors.
- 2026-12-11 · **"Looping" was called; one road page replaces picture-by-picture guessing** (owner) · three still ideas in a row were rejected; the concept, the five style rules, the build of a chapter, the connection and the order are now on one page (`control-room/plans/road.html`) and wait for his yes. Nothing is painted before it.
- 2026-12-11 · **The site is a slow voyage through time, with the company deck as the script** (owner: "this is a good plan… save this approach") · every chapter is a different era and art style in the deck's page order; he asked for more stops, more iconic inventions, people and events; the plan is `control-room/plans/voyage.html`.

- 2026-12-11 · **Back to the plan the project started with** (owner: "Yes this is the plan, follow it exactly 100%, start generating again") · every chapter is a painted place on the one stage, made as one painting and then cut into the empty room and its figures; the camera visits each figure with one short line; one story, a glowing thing opens the next painting · the sheets-of-cards page, the edited masterpieces as hero pictures and the newly painted stills are refused and removed. His scene ideas, shifts in time and finds from art and history may be added only where a scene has room, hidden and indirect.
- 2026-12-11 · **Chapter III is "Product": the night before the first balloon launch, 1783** (lead) · deck page 6, catch 02 (new products, range, launches); the page's headline «От "а что, если?" до "мы сделали это!"» is split over the first and last visit · three groups: brothers test a model with a pink hair dryer, a lady chooses a size with a pink shop basket, the launch master's hand over a pink button beside the first passengers (a sheep, a duck, a rooster: true, never explained) · the study's moon becomes the glowing balloon in the doorway.
- 2026-12-11 · **Figures on a light floor carry a painted contact shadow** (lead, technical) · the stage's cast shadow alone left a table floating over a detached strip; a soft shadow is painted under every foot, leg and hem in the figure's own picture, in a strip the scene sheet allows for.

- 2026-12-11 · **Three rules for every next chapter** (owner, after approving chapter III: "now we are finally on a right path") · no template: the place, era, art manner, number of figures and direction of travel shift from chapter to chapter, each time for a reason · the text composition is found anew in every chapter · every page of the sources is covered; the ledger is `control-room/plans/coverage.md`.
- 2026-12-11 · **Chapter IV is "Brand": one tall night poster of the 1890s** (lead) · the age of the poster, the label and the trademark, so the manner changes from old-master oil to an Art Nouveau lithograph, in night colours so the light does not jump · one muse instead of three groups; the camera rides down the poster and back up; the words are printed in the poster's own plaques · naming: a blank pink name badge; identity: a fan of pink swatches; packaging: a gift-wrapped peacock under the deck's own joke "Упакуем что угодно. Даже это." · a room with three more groups was not considered: it would have been the template he warned about.
- 2026-12-11 · **On a phone a tall poster hangs on a dark wall and its words stand on the wall** (lead) · text over the halo, the robe or the bench could not be read without a shade, and shades under text are refused.

## 11 Dec 2026 · Chapters V, VI and VII (decided by me under his rule "you decide technical questions")
- Chapter V (the first cinema): his real films play on the painted screen as silent looping clips with an old-projector look made in the stage (`video`, `old`); three test clips from his newest uploads, final choice and client approvals still his.
- Chapter VI (promotion): a constructivist photomontage that assembles itself; the camera stands still on wide screens and the poster is composed anew for each tool; words stamped on tilted bars (`tilt`).
- Chapter VII (how we work): a RIDE. The camera never moves; the ground runs and the halts come out of the distance. Why: the deck calls the process "5 остановок" (five stops), and after a hall, a barn, a poster, a cinema and a self-assembling poster a ride is a true change of motion. Manner: the surrealists of about 1936 (a small step in time after the 1920s, as he asked), which also carries his wish for an odd, dream-like layer. The ground is painted by a tool of ours, not by the picture account, so that it can run without a seam.
- Chapter VII camera: it looks aside by sliding its lens (`shift`), not by turning, so that posts stay upright and boards stay rectangles, as in a painting.
- Content split: the three formats and the free demonstration (company deck p8, p9) get their own next chapter; "what the business gets" (p19) moves to its place in the deck's own order, before the own product. Reason: one ride cannot carry five pages without becoming a list.
- The engine's steam is a generated film clip shot on black and laid on by its brightness (`key`), on his word ("maybe generate as video and inject it"); the drone is lifted out of its halt so that it hovers.
