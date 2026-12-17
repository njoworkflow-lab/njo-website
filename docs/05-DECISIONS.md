# 05 — Decisions and why

| Decision | Why | Revisit if |
|---|---|---|
| **One continuous scroll story** (15 chapters, each exit an object that becomes the next entrance) | The brief's core: "all connected… one body whole identity website". Monolith is the spine. | Never drop it. Improve seams instead. |
| **Order: numbers → cases → work → clients first; principles, how, team later** | Brief: "give people first the things that they need to know about us with easy access". | Analytics later show where people drop. |
| **Vanilla JS, no framework, no build tools besides `tools/build.py`** | Speed of iteration, one-file hosting (Claude artifact + GitHub Pages), no npm for a non-developer team. | The site becomes a real production site with a CMS (then consider Astro/Next + GSAP). |
| **Sticky scenes + progress functions (`S[name](p)`)** instead of GSAP ScrollTrigger | Exact frame control over hand-overs, small and dependency-free. | A developer team prefers GSAP. Port scene by scene. |
| **Lenis 1.0.42 smooth scroll** | Matches the feel of the reference sites. Off for `navigator.webdriver`. | It conflicts with a CMS or accessibility needs (respect reduced motion). |
| **Frame sequences (WebP) for the eye dive, painting, laptop and toy box** instead of video | Scroll-scrubbing video is unreliable on phones. Frames are exact. | Bandwidth becomes an issue (lower the frame count or resolution). |
| **Seamless "joined" seams** (`margin-top:-100vh`, `pre` clip-path) instead of slide-overs | The slide-over showed a duplicate of the same picture ("several images from the same image" in message 13). | **Message 14:** Jelly felt this removed transition layers. The next step is a *designed* hand-over at each joined seam (see 09). |
| **Header band only on white chapters** (`HDBAND`) | It's needed where text scrolls under the logo; on painted chapters it hid the art (regression). | — |
| **Standards mode via the build's doctype wrapper** | Quirks mode broke Lenis and wheel scrolling on GitHub. | Never remove. |
| **`?v=hash` cache-busting** | GitHub Pages and browsers served stale css/js after deploys. | — |
| **AI concept art in the Shopify painted style** (captain, hall, OS room, USHA, cases) | No real material yet in that style. Jelly allowed generation; images use the **reference screenshot as input** (message 4). | Real NJO photos or illustration commissions arrive. Swap the files keeping names and aspect ratios. |
| **The captain is a human, not a fish** | "the fish captian is totally wrong" (message 8). | — |
| **Passports, one per idea/industry, logos as stamps** | Jelly's own idea in message 8 ("different passports for different ideas with some logos in every passport"). | — |
| **Cases grouped by industry with inside case pages** | Message 7, point 8. | — |
| **Real NJO videos for the work wall, tiles, team dots** | Credibility. Real work over AI wherever possible. | More videos arrive (50 exist on Drive; 19 used). |
| **Numbers always animate** (rolling cylinder, counters, stamps counter) | "numbers must be integrated with an idea never static" (message 7). | — |
| **Bilingual via `L2(en, ru)`** | NJO works in Russian, GCC and Egyptian markets; the RU version is equal, not an afterthought. Arabic is not built yet. | An AR version is wanted (needs RTL work). |
| **USHA appears as a character in the story** (OS app, ember eyes on the pink Mac, LISA chat) | NJO's own product; Neutomni and LISA references both call for a talking face. USHA brand rules apply: she never calls herself an AI. | — |
| **Public repo, private materials kept out** | Jelly made the repo public for Pages. Brand PDFs, client videos and screenshots stay in `_private/`. | The repo is made private (then `_private` could be committed, but Pages stops on the free plan). |
| **Shopify study videos not kept** | Downloaded only to study scene mechanics frame by frame. Third-party content. | Re-capture from the live Shopify site if needed. |
