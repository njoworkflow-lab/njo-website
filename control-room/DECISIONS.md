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
- **Typeface purchases.** Which of the reference's faces have Russian letters, their web licence prices, and the owner's yes on each purchase.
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

- **Decision pending with the owner:** buy PP Neue Montreal Bold for the big lettering, or keep the free match.
- **Free matches with Russian letters, used in the proof scene:** Inter Tight (grotesque), Noto Serif Display at a narrow width (serif), Great Vibes (script). All SIL OFL.
- The serif and the script cannot follow approach A in Russian, because the reference's faces have no Russian letters. For English they could; mixing two serifs across languages is not recommended.
- Not verified: the web licence texts themselves; whether a single-style purchase includes the variable file.

## 10 Dec 2026 · Proof scene: how it is built

- Plain page plus one fixed three.js stage (`site/`). No build step yet; the stack decision for the full site stays open until the owner has judged the proof scene.
- Scenes are painted layers at different depths, moved by scroll; the melt is one full-screen pass over two rendered scenes.
- Phones use the same stage with their own placing and a lower pixel density. Reduced motion and devices without graphics support get still pictures that cross-fade.
- `site/art/` holds stand-ins until the painted layers are made. Credits are spent only after the owner's yes.
