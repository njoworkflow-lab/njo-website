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
