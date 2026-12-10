# Skills and plugins: the full catalogue

Three layers exist. This file lists all three, grouped by job, design and creativity first. ★ marks what matters most for this website. Inventory date: 10 Dec 2026.

- **Layer 1: on the owner's account.** Plugins, skills and connected tools installed in the owner's Claude. Available in every session without copying. They are not in this repo: call them by name.
- **Layer 2: in this repo.** `.claude/skills/`: six house skills and 106 third-party skills with their licences (`.claude/skills/THIRD-PARTY.md`).
- **Layer 3: NJO's other repos.** Checked; nothing to carry over (see the end).

A plugin whose server did not connect in a cloud session still shows its skills (the instructions load), but its live tools are missing. On 10 Dec the cloud session could not reach: the animated-site template library, Figma, Miro, and several analytics and finance servers. The plan does not depend on them.

---

## Layer 1: on the owner's account

### Design and creativity

| Plugin or skill | When to use it |
|---|---|
| `design-superpowers` ★ (`creative`, `design`, `design-review`, `map-design`, design-system skills, Figma set-up) | Exploring a visual direction, designing a section, reviewing a design, extracting the design language of a reference |
| `design-skills` ★ (`design-elevation`, `design-critique`, `interaction-design`, `ux-strategy`, `ux-writing`, `journey-mapping`, `accessibility-audit`, `design-systems`, `ux-research`, `design-ops`) | Lifting a finished section to a higher level; structured critique; microcopy; accessibility audits |
| `design` (`design-critique`, `design-handoff`, `design-system`, `ux-copy`, `accessibility-review`, `user-research`, `research-synthesis`) | Second-opinion critique and handoff specs |
| `animatedwebs` (`site`, `hero`, `background`, `gradient`, `component`, `style`, `design`, `browse`) | Ready animated heroes, video backgrounds, WebGL gradients and components. Needs its server; use as inspiration and for small components, never as the site's look |
| `zizi-skills` (`design-guide`, `design-assets`, `frontend`, `information-architecture`, `plain-language`, `i18n`, and more) | Visual and UX judgment, logo and icon assets, page structure, plain language, the two-language set-up |
| `anthropic-skills:njo-deck-production` | NJO client decks in the house style. For decks, not for the site |
| `anthropic-skills:packaging-design`, `premium-product-catalogue` | Packaging and catalogue work for clients. Not for the site |
| `dataviz` | Any chart or number tile on the site or on a plan page |

### Pictures, video and sound

| Plugin or tool | When to use it |
|---|---|
| **Higgsfield** ★ (connected tool: pictures, video, 3D objects, scenes, upscaling, background removal) | Every generated painting, clip and 3D object. Estimate first, owner's yes, one batch at a time. Never its website-builder or publish tools |
| `social-media-skills` picture and video prompting (`image-prompt`, `nano-banana`, `flux`, `ideogram`, `veo-3`, `kling`, `runway`, `luma`, `ai-image-editing`, `ai-video`) | Prompt craft for a specific generator when the repo's imagery skills are not enough |
| `remotion` ★ (create, markup, render, captions) | Short looping interface animations and case videos made in code |
| `ffmpeg-llm` ★ | Cutting NJO's production videos into small silent loops; compressing; frame extraction |
| `video-shotcraft`, `motion-reel`, `it-reelsmaker` | Product-style clips, showreels and vertical edits from existing footage |
| `audiopod` | Transcripts of NJO's videos (for captions and search text). Needs its server |

### Copy, marketing and search

| Plugin | When to use it |
|---|---|
| `marketing` (`brand-review`, `content-creation`, `seo-audit`, `campaign-plan`, `competitive-brief`, `performance-report`, `email-sequence`) | Reviewing site copy against the brand voice; SEO audit |
| `social-media-skills` (strategy, writing and platform skills) | The launch on social channels. Not for site copy |
| `small-business` (`seo-ai-visibility`, `brand-style`, `speed-to-lead`, `lead-triage`, and more) | Search and AI-assistant visibility; what happens to an enquiry after the form |
| `product-management` (`brainstorm`, `write-spec`, `competitive-brief`, `roadmap-update`) | Specs for larger features |
| `postiz` | Scheduling posts at launch |
| **Supermetrics**, **Windsor.ai** (connected tools) | Reading advertising and analytics accounts, to back the site's numbers with data |
| **Firecrawl**, **TinyFish** (connected tools) | Reading public web pages, research, checking the live site |

### Documents and data

| Plugin or tool | When to use it |
|---|---|
| Artifact pages ★ | Every plan, copy page and brief for the owner. He does not open `.md` files |
| `pdf-viewer`, `anthropic-skills:pdf`, `docx`, `pptx`, `xlsx` | Reading the owner's decks and documents; producing files when he asks for one |
| **Google Drive, Docs, Sheets, Slides, Gmail, Calendar** (connected tools) | The owner's material. Large folders cannot be pulled whole: ask for the few files needed |
| `data` (`analyze`, `build-dashboard`, `create-viz`) | Analysis behind a number or a case |
| `enterprise-search` | Finding a fact across connected sources |

### Process and engineering

| Plugin | When to use it |
|---|---|
| `zizi-skills` (`planning`, `orchestration`, `git-sync`, `handoff`, `adversarial-review`, `code-quality`, `security-and-hardening`, `monitoring`, `source-driven-development`) | Independent review of a risky diff; planning larger work. The house skills come first |
| Built-in `code-review`, `security-review`, `simplify`, `run` | Review before a merge; running the site locally |
| `anthropic-skills:skill-creator` | Writing and revising `njo-*` skills |

### On the account, not for this site

`anthropic-skills:usha-brand` and the brand skill of another client project (other brands); `unity`, `qt-development-skills` (other platforms); `numbers-game`, the finance skills of `small-business` (accounting); `anthropic-skills:reels-council-editing` (the owner's own video routine).

---

## Layer 2: in this repo

### House skills (automatic)

| Skill | When to use it |
|---|---|
| `njo-route` ★ | Before starting or delegating any task: who does it, on which model and effort, how it is checked |
| `njo-brief` ★ | Whenever work is delegated to Codex, a worker session or a subagent |
| `njo-qc` ★ | Before any merge, and before art is shown as final |
| `njo-handoff` ★ | End of session, or before the context runs out |
| `njo-motion` ★ | Any work on the 3D stage, a scene's timeline, the melt, scroll behaviour, the phone fallback |
| `njo-art-judge` ★ | Every generated picture, layer set, 3D object or clip, before anyone sees it |

### Third-party skills (manual-only: call by name)

### Design and creativity

| Skill | When to use it |
|---|---|
| `/frontend-design` ★ | Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one |
| `/impeccable` ★ | Use to design, redesign, critique, audit, polish or animate a frontend: websites, landing pages, dashboards, app UI, components, native iOS/Android… |
| `/ui-ux-pro-max` ★ | UI/UX design intelligence for web, mobile, and desktop |
| `/visual-design-foundations` | Apply typography, color theory, spacing systems, and iconography principles to create cohesive visual designs |
| `/design-system-patterns` | Build scalable design systems with design tokens, theming infrastructure, and component architecture patterns |
| `/responsive-design` | Implement modern responsive layouts using container queries, fluid typography, CSS Grid, and mobile-first breakpoint strategies |
| `/interaction-design` | Design and implement microinteractions, motion design, transitions, and user feedback patterns |
| `/theme-factory` | Toolkit for styling artifacts with a theme |
| `/canvas-design` | Create beautiful visual art in .png and .pdf documents using design philosophy |
| `/algorithmic-art` | Creating algorithmic art using p5.js with seeded randomness and interactive parameter exploration |
| `/web-component-design` | Master React, Vue, and Svelte component patterns including CSS-in-JS, composition strategies, and reusable component architecture |
| `/web-artifacts-builder` | Suite of tools for creating elaborate, multi-component claude.ai HTML artifacts using modern frontend web technologies (React, Tailwind CSS,… |

### Motion

| Skill | When to use it |
|---|---|
| `/choreograph` ★ | Coordinate several elements that animate together — decide what moves, in what order, how much they overlap, and what stays still — so a group reads… |
| `/animate` | Build an animation from scratch, making the decisions in the order that determines whether it feels right — should it animate at all, what purpose,… |
| `/animation-vocabulary` | Reverse-lookup glossary that turns a vague description of a web animation or motion effect into its exact term ("the bouncy thing when a popover… |
| `/find-animation-opportunities` | Search a codebase or UI for places that don't animate but should, and reject everything that shouldn't |
| `/review-animations` ★ | Reviews animation and motion code against a high craft bar derived from Emil Kowalski's design engineering philosophy |
| `/improve-animations` | Survey a codebase's animation and motion code as a senior motion advisor, then produce a prioritized audit and self-contained implementation plans… |
| `/remove-animations` | Find the animations an interface doesn't need and remove them — motion on keyboard actions, high-frequency surfaces, functional data, and decoration… |
| `/animation-performance` ★ | Keep web animations inside the frame budget — animate composite-only properties, keep motion off the main thread when the page is busy, and find the… |
| `/fixing-motion-performance` | Audit and fix animation performance issues including layout thrashing, compositor properties, scroll-linked motion, and blur effects |
| `/mobile-native` ★ | Make a web app feel native on a phone — the small CSS and meta-tag fixes that separate "a website in a browser" from something that feels installed |
| `/cinematic-scroll-storytelling` ★ | Create cinematic scroll-driven landing pages with Lenis smooth scrolling, GSAP ScrollTrigger, scroll-linked progression, staggered text reveals,… |
| `/gsap-scrolltrigger-storytelling` | Build cinematic sticky product storytelling with GSAP ScrollTrigger, progressive UI reveals, scroll-synced animation, smooth interpolation, and… |
| `/scroll-scrubbed-visual-sequence` | Build reversible scroll-controlled visual transformations with a pinned or sticky stage, normalized progress, and video, image-sequence, canvas, SVG,… |
| `/scroll-scrubbed-word-reveal` | Reveal marked-up text word by word as scroll progress advances, while preserving semantic inline links, emphasis, responsive line wrapping, and… |
| `/gsap-core` | Official GSAP skill for the core API — gsap.to(), from(), fromTo(), easing, duration, stagger, defaults, gsap.matchMedia() (responsive,… |
| `/gsap-scrolltrigger` ★ | Official GSAP skill for ScrollTrigger — scroll-linked animations, pinning, scrub, triggers |
| `/gsap-timeline` ★ | Official GSAP skill for timelines — gsap.timeline(), position parameter, nesting, playback |
| `/gsap-plugins` | Official GSAP skill for GSAP plugins — registration, ScrollToPlugin, ScrollSmoother, Flip, Draggable, Inertia, Observer, SplitText, ScrambleText, SVG… |
| `/gsap-utils` | Official GSAP skill for gsap.utils — clamp, mapRange, normalize, interpolate, random, snap, toArray, wrap, pipe |
| `/gsap-performance` | Official GSAP skill for performance — prefer transforms, avoid layout thrashing, will-change, batching |

### Generated pictures and video

| Skill | When to use it |
|---|---|
| `/directorskill` ★ | - Acts as a director and previs supervisor for film, video, and AI filmmaking |
| `/visual-image` ★ | Image prompting skill for Nano Banana (NBP/NB2) and GPT Image 2.5 (Flare/Sunburst) |
| `/visual-video` ★ | Ever the user asks to create, improve, audit, or split prompts for AI video generators (Seedance, Kling, Veo, Runway, Luma, Pika, Sora, any… |
| `/flux-image-best-practices` | Comprehensive guide for BFL FLUX image generation models |
| `/image` | Create, generate, edit, or optimize images for marketing — blog heroes, social graphics, product mockups, profile banners, listing visuals, or brand… |
| `/video` | Create, generate, or produce video content using AI tools or programmatic frameworks |

### Copy and conversion

| Skill | When to use it |
|---|---|
| `/product-marketing` | Create or update their product marketing context document |
| `/site-architecture` ★ | Plan, map, or restructure their website's page hierarchy, navigation, URL structure, or internal linking |
| `/copywriting` ★ | Write, rewrite, or improve marketing copy for any page, including homepage, landing pages, pricing pages, feature pages, about pages, or product pages |
| `/copy-editing` | Edit, review, or improve existing marketing copy, or refresh outdated content |
| `/avoid-ai-writing` ★ | Audit and rewrite prose so it stops reading as machine-generated |
| `/cro` | Optimize, improve, or increase conversions on any marketing page or form — including homepage, landing pages, pricing pages, feature pages, lead… |
| `/marketing-psychology` | Apply psychological principles, mental models, or behavioral science to marketing |
| `/content-strategy` | Plan a content strategy, decide what content to create, or figure out what topics to cover |
| `/customer-research` | Conduct, analyze, or synthesize customer research |
| `/competitor-profiling` | Research, profile, or analyze competitors from their URLs |
| `/competitors` | Create competitor comparison or alternative pages for SEO and buyer-facing use |
| `/lead-magnets` | Create, plan, or optimize a lead magnet for email capture or lead generation |
| `/offers` | Design, construct, or improve an offer — the thing they actually sell — including value framing, bonus stacking, guarantee design, scarcity/urgency,… |
| `/pricing` | When the user wants help with pricing decisions, packaging, or monetization strategy |
| `/popups` | Create or optimize popups, modals, overlays, slide-ins, or banners for conversion purposes |
| `/emails` | Create or optimize an email sequence, drip campaign, automated email flow, or lifecycle email program |
| `/launch` | Plan a product launch, feature announcement, or release strategy |
| `/ab-testing` | Plan, design, or implement an A/B test or experiment, or build a growth experimentation program |

### Search and measurement

| Skill | When to use it |
|---|---|
| `/seo-audit` ★ | Audit, review, or diagnose SEO issues on their site |
| `/schema` ★ | Add, fix, or optimize schema markup and structured data on their site |
| `/ai-seo` ★ | Optimize content for AI search engines, get cited by LLMs, or appear in AI-generated answers |
| `/programmatic-seo` | Create SEO-driven pages at scale using templates and data |
| `/link-building` | Earn backlinks or third-party mentions that lift rankings and AI citations |
| `/analytics` | Set up, improve, or audit analytics tracking and measurement |
| `/conversion-tracking` | Set up, audit, verify, or fix website conversion tracking |
| `/attribution` | Figure out which marketing actually drives conversions and revenue, choose or interpret an attribution model, or reconcile conflicting numbers across… |

### Testing, accessibility and speed

| Skill | When to use it |
|---|---|
| `/webapp-testing` ★ | Toolkit for interacting with and testing local web applications using Playwright |
| `/e2e-testing-patterns` | Master end-to-end testing with Playwright and Cypress to build reliable test suites that catch bugs, improve confidence, and enable fast deployment |
| `/javascript-testing-patterns` | Implement comprehensive testing strategies using Jest, Vitest, and Testing Library for unit tests, integration tests, and end-to-end testing with… |
| `/wcag-audit-patterns` ★ | Conduct WCAG 2.2 accessibility audits with automated testing, manual verification, and remediation guidance |
| `/accessibility-compliance` | Implement WCAG 2.2 compliant interfaces with mobile accessibility, inclusive design patterns, and assistive technology support |
| `/screen-reader-testing` | Test web applications with screen readers including VoiceOver, NVDA, and JAWS. Use when validating screen reader compatibility, debugging… |
| `/core-web-vitals` ★ | Optimize Core Web Vitals (LCP, INP, CLS) for better page experience using field and lab evidence |
| `/web-performance` | Optimize web performance for faster loading and better user experience |

### Planning

| Skill | When to use it |
|---|---|
| `/before-you-build` ★ | Pre-build product and feature risk review for founders, product managers, and AI-assisted builders |
| `/brainstorming` | You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning anything… |
| `/grill-with-docs` | A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go |
| `/grilling` | Grill the user relentlessly about a plan, decision, or idea |
| `/domain-modeling` | Build and sharpen a project's domain model |
| `/to-spec` | Turn the current conversation into a spec and publish it to the project issue tracker: no interview, just synthesis of what you've already discussed |
| `/to-tickets` | Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published to the configured… |
| `/writing-plans` ★ | You have a spec or requirements for a multi-step task, before touching code |
| `/executing-plans` | Executing an implementation plan in the current session as the implementer yourself — your human partner chose inline execution, or no subagent tool… |
| `/dispatching-parallel-agents` | Facing 2+ independent tasks that can be worked on without shared state or sequential dependencies |
| `/subagent-driven-development` | Executing implementation plans with independent tasks in the current session |
| `/using-git-worktrees` | Starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated workspace exists via… |
| `/finishing-a-development-branch` | Implementation is complete, all tests pass, and you need to decide how to integrate the work |

### Code discipline and review

| Skill | When to use it |
|---|---|
| `/ponytail` ★ | Lazy senior dev mode: the smallest change that fully solves the task, and a reply a busy human understands in one read |
| `/ponytail-review` | Quality review of a change: is the logic right, is it safe, does it hold under real load, is risky code tested, is it fast enough, and is every line… |
| `/ponytail-audit` | Quality audit of a whole repo: bugs, security holes, what breaks under real load, risky code without tests, slow paths, and what to delete, merge or… |
| `/ponytail-debt` | List every `shortcut:` comment (and older `ponytail:` ones) as a debt ledger |
| `/test-driven-development` | Implementing any feature or bugfix, before writing implementation code |
| `/systematic-debugging` | Encountering any bug, test failure, or unexpected behavior, before proposing fixes |
| `/diagnosing-bugs` | Diagnosis loop for hard bugs and performance regressions |
| `/requesting-code-review` | Completing tasks, implementing major features, or before merging to verify work meets requirements |
| `/receiving-code-review` | Receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires… |
| `/verification-before-completion` ★ | About to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and confirming output… |
| `/differential-review` | Performs security-focused differential review of code changes |
| `/sharp-edges` | Identifies error-prone APIs, dangerous configurations, and footgun designs that enable security mistakes |
| `/modern-javascript-patterns` | Master ES6+ features including async/await, destructuring, spread operators, arrow functions, promises, modules, iterators, generators, and… |
| `/typescript-advanced-types` | Master TypeScript's advanced type system including generics, conditional types, mapped types, template literals, and utility types for building… |

### Writing for agents and skills

| Skill | When to use it |
|---|---|
| `/writing-for-agents` | Writing documents for agents |
| `/writing-skills` | Creating new skills, editing existing skills, or verifying skills work before deployment |
| `/skill-creator` | Create new skills, modify and improve existing skills, and measure skill performance |
| `/prompt-engineering-patterns` | - This skill should be used when the user asks to "optimize a prompt", "improve prompt performance", "design a prompt template", "write better… |
| `/find-skills` | Helps users discover and install agent skills when they ask questions like "how do I do X", "find a skill for X", "is there a skill that can...", or… |
| `/wait-what` | Stop |
| `/setup-matt-pocock-skills` | Configure this repo for the engineering skills: set up its issue tracker, triage label vocabulary, and domain doc layout |

**De-duplication.** Fifty-three of these existed in both source libraries and were identical file for file; one copy was taken. Where two skills cover the same ground, use the first: `/impeccable` before `/frontend-design` for critique and polish; `/choreograph` before `/animate` for planning a move; `/seo-audit` (repo) before the account's `marketing:seo-audit`; the repo's motion set before the account's animated-site plugin.

**Left out on purpose:** store-platform skills (the site has no shop), attack-technique checklists (no login, no payments), and growth skills written for software products (sign-up flows, paywalls, referral loops, app-store listing and similar). They can be added later with the same review.

---

## Layer 3: NJO's other repos

Checked on 10 Dec 2026. The public site of NJO's own product holds a working pattern for a static site in three languages with a build-time SEO script, and no skills. Four small page repos hold one page each and no skills or rules. Nothing was copied from them.

## Elsewhere

`[CONFIRM: are there skills or plugins on the owner's own computer or in his Claude settings that a cloud session cannot see?]`
