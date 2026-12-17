# 01 — The brief

## Who asked, and why

Jelly (Jalal Tarek), founder and Marketing Director of NJO Business Solutions, asked on 12 Dec 2026 for a new company website as a proof of concept. NJO should come across as **senior business and market experts**, not a digital agency of designers and video editors. Positioning used on the site: "Business is an adventure"; "Seven tools. One number: revenue."; "A portfolio shows past projects. But how do you know what we can do for your company? Start with a free demo."

## The original request (verbatim, 12 Dec 2026)

> look bro / i wanna try something / i want you to study all your references and all your recommendation / and build up for me a website that has nothing basic at all / and full of transition and crazy odd and journies and morphing / and all connected / that you for example if you wathcing something if its human forexample you morphing from his eye to go to second and if its a stautus holding something this something its a world that you go through it / and then you find that its not a world its a toy box on a disk and so on / and at the same time make balance about the customer experience and readibilty of logic of the website / and match with hour elements and how styling and fonts and so on and cover all our content / and we can add more elements / feel free to use Higgsfield or access my chat gpt from my broweser to generate anything image or video or anything / we need to know how we gonna sell our self / give people first the things that they need to know aout us with easy access / number and cases and cliets and o on / and later talk about otehrs and princeble and how we work and so on / that was our old website files: [old website Drive folder: link in _private/README.md] / you can to modify out content based on what is the website needs / what i mean that if there is a part needs some more content or something add it ased on your understand and tell me and we can add / using of any tool or skil or plugin that can help us of course we are open for that 100% / we have also our media production videos [media production Drive folder: link in _private/README.md] / also for images needed / take screenshot from the websites and generate the same to have an acuurate review later / and teh we can replace them but most important to match 100% the websites / even humans, projects mockups, styles everything / do not just depend on the prompt / study all the references and fusion them together please / the most references that i really like: leonardo.ai · theneue.academy · lisa.locomotive.ca/en · garcy.studio/projects · burocratik.com · neutomni.com · grids03.obys.agency (good for cases i think) · format.obys.agency (i like the morph and transitions) · grail-app.com · themonolithproject.net · lamalama.com · shopify.com/editions/winter2026 / and litrelly brother i want them all together not one thing / because each one has a different and accent

Follow-ups the same day: "the videos link has 50 videos". Then: "for the POC download like some and duplicate them and for the buttoms please create for us buttons and icons unque for us do not use defaults please… work more advanced level do not just take our slides and position them in a web preview".

## Requirements, distilled

| # | Requirement | Where it's met now |
|---|---|---|
| 1 | Nothing basic. Constant transitions, morphing, odd journeys, all connected as one body | 15 joined chapters, each exit an object (`docs/03-CHAPTERS.md`) |
| 2 | Morph through objects: from a human's eye into the next scene; a statue holds an object that is a world; the world is really a toy box on a record | Edition: dive into the captain's eye. Clients: Alexander statue's laptop opens a world, which shrinks into a toy box on a vinyl record |
| 3 | Customer logic first: numbers, cases, clients early and easy; principles, how we work and team later | Order: Hero → Edition → Numbers → Cases → Wall → Clients → Passports → Tools → How → Formats → Principles → Team → OS → USHA → Demo |
| 4 | Match NJO's elements, styling, fonts; cover all content; suggest extra content | NJO pink/ink/cream, NJO copy from the brand book and decks, plus new copy (marked) |
| 5 | Fuse all 12 references together, a close replica of each one's accent | `docs/02-REFERENCES.md` |
| 6 | Custom buttons and icons, never defaults | Custom SVG icon sprite, pills, stamps, sticker icons |
| 7 | Use generated images and videos where real ones don't exist yet, styled like the references, to be replaced later | Higgsfield concept art (`docs/06-ASSETS.md`) |
| 8 | Bilingual EN/RU | `L2(en, ru)` everywhere, EN/RU switch in the header |
| 9 | Use NJO's real videos | 19 real videos → work wall frames, tiles, team dot-matrix |

## Brand basics used

- Colours: ink `#1C1719`, NJO pink `#EF3067`, cream `#F4EFEC`, paper `#F2EEEC`, blush `#F7C9D4`, deep `#7A1032` (from `src/v3.css`).
- Fonts (Google Fonts): Oswald (display), Manrope (text), Instrument Serif / Cormorant Garamond (editorial italics), JetBrains Mono (labels), Archivo Black, Pinyon Script (swash, Shopify-style).
- Facts: since 2016, 10 years, 22 countries, 7 offices (Cairo HQ, Dubai, Doha, Riyadh, Lomé, Tbilisi, Moscow), 700+ projects, 55+ industries, record ROI ×200 ("$1 of advertising → $200 of sales", one client), 17 of 18 clients from the deck still work with NJO, 30+ specialists.
- USHA by NJO (NJO's own business-intelligence engine) appears as the guide and in the last chapters. Its own brand rules: Void `#0B0A0F`, Pearl, Ember `#FF5A1F`; Unbounded / Onest / IBM Plex Mono; calm, exact voice; she never calls herself an AI.
- Source documents are in `_private/01_brand_and_content/` (brand book, brand knowledge base, two proposal decks, RU presentation, old website PDFs: about, cases, myths).

## What Jelly asked to avoid (standing rules)

- Basic, old-fashioned, childish ("for kids"), clichéd or obviously AI-generated visuals.
- Static numbers. Numbers must animate, morph or roll, tied to an idea.
- Forced text, crowded text, text overlapping images.
- Duplicated layers, the same image repeated several times in a transition, jerky cuts.
- Templates and generic effects. Each scene has to come from the reference and from NJO's story.
