# Integrations, platforms and connectors

What a company website may need to connect, what each is for, the gate before it is switched on, the secrets rule, and the gotchas met on earlier projects. For the NJO company website almost every choice below is still open: a choice not yet made is marked `[CONFIRM: …]` and is recorded in `control-room/DECISIONS.md` when the owner makes it. Nothing here is a decision.

The site has no shop, no payments and no customer accounts. A contact form is the only data entry, so the list is short on purpose.

---

## Ground rules

1. **Secrets.** Never put a key in chat, code, logs, commits or screenshots. Keys live only in the hosting's configuration or in GitHub → Settings → Secrets and variables → Actions. If one leaks, rotate it. Local env files are never committed. Non-secret settings go in config.
2. **A decision first.** No outside service is connected, embedded or loaded by the site until it is recorded in `DECISIONS.md`. Outside services are only those recorded there.
3. **Add a platform only when it owns a clear role.** Add another only for a measured bottleneck.
4. **Re-check before relying on anything:** plan limits, prices, features, data terms.
5. **Workers and agents never deploy, merge, change settings or handle secrets.**
6. **Write actions on live platforms** (CRM, ads, social, search tools) run only after the owner confirms the specific change. Before asking anyone to add an account anywhere, name the exact account.
7. **Never fabricate data** from analytics or any other connector.
8. **Every paid service gets a monthly spend limit and email alerts.**
9. **Every processor of visitors' data is listed in the privacy policy,** and its data terms (retention, region, reuse) are checked before it is switched on.

---

## What the site may connect

| Need | Status | Gate before it is switched on | Secrets rule | Lessons from earlier projects |
|---|---|---|---|---|
| **Hosting and CDN** | `[CONFIRM: hosting, domain and CDN]` Decided with the stack, after the proof scene. | Decision recorded. Deploy only through the build workflow, only on the owner's "go live". 2FA on the hosting and domain accounts. Confirm the host works with a private repo. | Deploy tokens only in GitHub Secrets or the hosting's configuration. | Anything committed inside a published folder is public: a 311 MB QA report was once nearly served with a site. Keep `qa/` and evidence out of what is published. Commits made by a workflow's own token may not start a rebuild on some hosts; the workflow must request it. Pin the CI runner image. Hosting logs count as data processing and belong in the privacy policy. |
| **Fonts** | `[CONFIRM: typefaces and their web licences]` Recorded in `brand/visual-world.md` when bought. | The owner sees the price before anything is bought. The licence covers web use and is recorded where the font is added. Each face carries every script the site uses. | — | Self-host, subset to `.woff2`, preload. An unsubset font file was the suspected cause of a layout-shift failure on an earlier project. A font service that loads from its own servers is an outside service and needs its own decision. No font file is taken from the studied reference site. |
| **Image generation** (Higgsfield) | In use for the painted scenes. | Brief → scene plan → credit estimate → the owner's yes → one batch at a time → every file through `njo-art-judge` before anyone sees it. Record job IDs, prompts and references. | Paid credits. No credentials in chat. | Never use its website-builder, deploy or publish tools. Never generate a realistic face or persona presented as team, client or testimonial. One model per chain: never mix models inside one sequence. Text and logos are never drawn by the tool. Generated pictures are not exclusive property. |
| **Video** (NJO's own production videos) | `[CONFIRM: self-hosted files or a video host; which videos and the right to show each]` | Decision recorded. A third-party player adds its own tracking and loads from its own servers: it needs its own decision and a line in the privacy policy. | Any upload key only in the secret store. | Web copies at 720p, under about 4 MB each, with a poster, `preload="none"`, lazy-loaded. Large raw files stay in the owner's cloud folder; only what the build needs is in the repo. Ask for the few files needed, one step at a time. Don't scrub long videos with `currentTime` on phones. |
| **Contact form handling / CRM** | `[CONFIRM: where enquiries land]` | Decision recorded for the destination, the fields and the consent wording. Rate limits and a bot check `[CONFIRM: bot-check method]`. Retention with automatic deletion. One real end-to-end send before go-live. | A shared secret of 20+ characters for writes; never in chat. Keys only in the secret store. | Verify the bot check on the server; each submit needs a fresh token; QA mocks it and never hits the real one. If the destination is down, the form says so honestly and the message is not lost. Logs exclude the visitor's message. After changing a hosted script, publish a new version or the old one keeps running. |
| **Email** (notifications to the team, replies to visitors) | `[CONFIRM: sending service and sender address]` | Decision recorded. Role addresses, not personal ones. One real send checked before go-live. | Sending keys only in the secret store. | A notification carries only what the team needs. Marketing email needs its own consent; a contact enquiry is not a newsletter sign-up. |
| **Analytics** | `[CONFIRM: analytics tool, or none at launch]` | Decision recorded first: analytics adds data collection, so it is declared in the privacy policy and follows the consent rules counsel sets. Real-user speed monitoring counts as analytics. | Any write key only in the secret store. | Confirm nothing else is switched on in the tool's dashboard. Never fabricate or round up figures. |
| **Search-engine tools** | `[CONFIRM: which search engines' tools to register with, and under which account]` | Name the exact account that will own each property before anyone adds it (a mix-up once made the wrong account the owner). Ownership codes kept in one config file. | Ownership codes and an IndexNow key file are public by design. | Only the build workflow notifies search engines after a deploy; workers never do. Submit the sitemap once the live `sitemap.xml` matches the build. |

---

## Work tools (not part of the site)

These are how the work is done, not things the site loads. Rules for each are in `PROCESS.md` and `QA-AND-PREVIEW.md`.

- **GitHub** (repo `njoworkflow-lab/njo-website`, private): issues as the tracker, PRs, Actions as verifier and deployer. `gh` where installed, otherwise the GitHub MCP tools. Secrets only in Settings → Secrets and variables → Actions.
- **Codex:** the implementer for bounded build tasks and a second reviewer. It works on a branch and opens a PR; it never merges, deploys or sees secrets.
- **Private preview pages** (claude.ai Artifacts or a preview link): how the owner reads plans and scrolls builds. No keys in pages. Method: `QA-AND-PREVIEW.md` §3.
- **Browser tools:** Playwright in the cloud session or in Codex's environment. The cloud browser has no graphics card; a real-iPhone check and the owner's own devices decide smoothness.
- **Account connectors and plugins** are reconnected per session. Some did not connect in cloud sessions on earlier projects; the skills in those bundles still work without their servers. The plan must not depend on a connector that has not been seen working.

---

## Library candidates for a premium WebGL site

Candidates checked on an earlier project. The stack is a pending decision; nothing here is adopted until it is recorded. Every library is pinned, self-hosted and has its licence recorded.

**Candidates:**
- three.js (import only the modules used).
- GSAP (ScrollTrigger, SplitText, Flip) as the single animation engine. Its licence is the vendor's own "no charge" licence, not an open-source one: read it before use.
- Lenis smooth scroll (off under `prefers-reduced-motion` and on touch).
- A post-processing library, importing only the effects used.
- detect-gpu tiers, with a still-picture fallback for the lowest tiers.
- glTF-Transform for model compression; Tweakpane (dev-only).
- Playwright + @axe-core/playwright; Lighthouse CI + size-limit budgets; lychee link check.
- Browser-inspection MCP tools for design review.

**Avoid:**
- A second animation or 3D library alongside the chosen ones.
- Archived or unmaintained packages, and polyfills for scroll timelines.
- Shader libraries and tutorial code whose licence forbids commercial use. Check every snippet's licence.

**Site rules from the same review:** text stays in the DOM (search, accessibility, translation); dev tools stay out of production; don't scrub long MP4s with `currentTime` on mobile; use native View Transitions first; real-user web-vitals monitoring adds analytics, so it needs a recorded decision first.
