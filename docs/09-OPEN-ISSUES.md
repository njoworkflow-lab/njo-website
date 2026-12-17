# 09 — Open issues and next steps (as of 17 Dec 2026)

## 1. Designed transitions at the four joined seams — highest priority
Jelly's last feedback (message 14): "you removed layers of transition… missing layers." Inside the chapters nothing was removed (frame-checked against `/v41/`). What went away were the slide-over hand-overs at **Edition, Numbers, Casebook, USHA open**, which showed duplicate pictures. He never named a specific layer.
**Do:** build a real Monolith-style object hand-off at each seam, keeping the seamless join underneath. For example: stars from the engraving become the particles of the act card; the iris on Numbers becomes the frame of the casebook painting; the torn-paper rip carries the CASES letters; the pink Mac's screen glow becomes USHA's ember eyes.
**Then:** show Jelly a before/after clip of each seam (about 20 s each) and ask which still feels missing, comparing with `/v41/`.

## 2. Reference gaps (from 02-REFERENCES)
- Format: more "shapes that go inside each other", a stronger "wow" in the morph (message 8).
- Leonardo: curved words ribboning around media cards.
- Neue: torn-collage CTA; livelier doodles.
- LISA: banner video frames morphing into a new video.
- Garcy: light/shadow realism; text animation on hover.
- Burocratik: chrome 3D intro object.
- Grids: self-explaining grid captions; B&W image blinds.
- Lama Lama: happy-clients slider.
- Neutomni: line circle travelling block to block.

## 3. Content
- Replace AI concept art with real NJO material (`06-ASSETS.md`), starting with the painted scenes. Note: Jelly approved the painted-Renaissance-with-NJO-props direction.
- 31 more videos on Drive are unused (50 total, 19 used).
- `a/captain.webp` and `a/r_captain.webp` (the rejected fish captain) are unused leftovers in `a/`, as are the old v1–v3 "Ask the captain" strings in `content.js` (`g_open`, `g_hi`) and the `.endwall` rule in `v3.css`. Safe to clean up.
- Check every case number with NJO before launch (sources: cases deck and proposals). Some figures are marked ≈ or with footnotes.
- Arabic version (GCC/Egypt), if wanted.

## 4. Technical
- Scroll length is long (about 70 screens). Consider shortening the slow parts once the transitions are final.
- Motion smoothness can only be confirmed on real devices, especially mid-range Android.
- Reduced-motion mode: respect `prefers-reduced-motion` with a calmer path.
- SEO/meta, favicon, Open Graph image, analytics: not done (proof of concept).
- If the site becomes production: move hosting off GitHub Pages if the repo goes private.

## 5. Process reminders
- Small, reversible commits with plain-language messages.
- After every round, a screenshot sheet or clip to Jelly, plus the side-by-side with the reference.
- Never remove a layer to hide a glitch.
