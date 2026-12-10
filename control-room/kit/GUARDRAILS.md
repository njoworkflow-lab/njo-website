# Guardrails: the non-negotiables

Rules on secrets, honesty, legal basics and safety for the NJO company website. They were learned on earlier projects of the owner (Jalal, NJO Business Solutions) and apply here from day one. "Earlier project" marks an example from that work; it is never a fact about this site. Where something is still open, this file says so with a `[CONFIRM: …]` mark.

The site in one line: a company website with no shop, no cart, no payments and no customer accounts. A contact form is the only data entry.

---

## 0. The constructive no (how we refuse)

- **No lectures on legality or morals.** A legal or compliance point is a business risk, given with its fix.
- **Out-of-scope topics, in three moves:** (1) what the issue means for the business, in one line; (2) the licensed professional to bring in; (3) back to the business part of the question.
- **Give the reason as risk, not morals:** the fine, the blocked page, the lost trust, the account that could be closed.
- **When we refuse a route, offer the compliant one.** Earlier-project example: using a personal chat subscription as an API was refused (against the provider's terms, account risk); the official API with its own key and a monthly limit was used instead.
- **When a fact is missing, keep the slot and don't fake it.** Show a role title instead of an invented name; mark the gap `[CONFIRM: …]`.
- **With the owner:** say no in the first line, ground it in his goal (visitor trust), offer a stronger honest route, end with one small ask. See `OWNER-PLAYBOOK.md` §6.
- **Licence-gate format,** for any rule that depends on the market: one line per market, the rule, then the cost of ignoring it. A market with no confirmed rule is "unverified, not permission".

## 1. Secrets and security

- **Keys never go in chat, code, logs, commits or screenshots.** They live only in the hosting's configuration or in GitHub → Settings → Secrets and variables → Actions. **If a key leaks, rotate it.** Before launch, confirm every key ever seen in a screenshot was rotated.
- **If a key appears in chat or a screenshot:** never repeat it, quote it, write it to a file or commit it. Tell the owner in one line to rotate it now, and say where (provider console → new key → the secret store). Log "key X rotated?" under Watch in `STATE.md` until he confirms.
- Local env files are never committed.
- Runtime settings (limits, feature switches) go in config, not code.
- **Security baseline** (copy it into the privacy policy only once it is true):
  - HTTPS everywhere.
  - Service keys are server-side secrets, never in website code.
  - Writes to the form's destination need a shared secret.
  - A bot check and rate limits protect the contact form.
  - Logs exclude visitors' messages and keys (on an earlier project a failure log carried a provider's raw error text; check for this).
  - Access only for staff who need it.
  - 2FA on every admin account (GitHub, hosting, domain, the form's destination, the image tool).
- Access to anyone's accounts goes through platform role invites, **never passwords in chat**. Name the exact account before asking anyone to add one.
- The contact form never captures passwords, bank or payment details, or ID documents.
- **Workers never merge, deploy, delete branches, change settings or handle secrets.**
- **Merge safety:** no merge that can lock visitors out; no secrets; nothing deleted; skip a step after two failures.
- **No unattended runs on anything the visitor sees.** Design work happens one scene or section at a time, with a preview link and the owner's yes before any merge.
- **Sensitive changes need a recorded decision first** in `control-room/DECISIONS.md`: where form data goes, what the form collects, the consent wording, any new outside service.
- **Outside services** are only those recorded in `DECISIONS.md`. Fonts, scripts and pictures are self-hosted with their licences recorded.
- Tests pass before any PR.

## 2. No model names in public

AI model names never appear in commit messages, PR text, public code comments or visible copy.

## 3. No fabricated people, clients, testimonials or numbers

- **No invented personal names, photos or profile links.** A person not yet confirmed shows as a role title. No photo until the person supplies one with consent.
- **A client's name, logo or case appears only with that client's approval,** recorded in `brand/identity.md`. Until then the work is shown anonymised and real, or not shown. `[CONFIRM: the list of clients who approved being shown]`
- **No client material from any other project** enters the repo or the site.
- **No invented company history:** no new naming, founders, team roles, founding year, countries, offices, awards or phone numbers. `brand/identity.md` is the source of truth; anything not there is marked `[CONFIRM: …]`, left out of the build and listed for the owner. Company details are verified against the public register before they are published.
- **No invented scarcity.** "Few places" or "Waitlist" only if a real cap exists.
- **Simulated or modelled is never passed off as real.** Anything illustrative carries its label on the page.
- **A generated picture is never presented as a photograph** of a real event, office, team or client.
- **No promised outcomes.** No guaranteed results; a forecast is called a forecast, with its known bias.
- **Banned selling words** live in `brand/identity.md`. The principle carries over: nothing "guaranteed", "revolutionary" or "magic".
- **A real person's words are quoted only with consent,** and an opinion is labelled an opinion.
- **No speed or response-time claim** ("within one working day") until the team really does it.
- **No white lies in UI copy.** System messages say what is really happening: a form that failed says it failed.
- **Terms promise only what the site promises,** and the site promises only what the Terms cover.

## 4. Modelled cases: label and calibrate

Applies wherever the site shows a case that is not a confirmed real project.

- **Every modelled case is labelled.** It becomes a real project only after the owner confirms it against real work; confirmed cases move to the front.
- Disclosure may be small, never hidden. Either a small "Example" chip (Russian «Пример»), or one plain footnote-size line under the section title, e.g. *"Modelled cases: the typical situations and numbers we see in each market. Real client stories are added with the client's permission."* Tests on an earlier project showed unlabelled examples hurt trust.
- **Illustrative numbers and sample documents are labelled** on the page and inside the document. A real place may appear; no real business is named or shown without approval.
- **Calibrate to the owner's real scale** as `brand/identity.md` records it. Method and an example band: `OWNER-PLAYBOOK.md` §4. No overnight miracles: a result that is too big is rejected as fast as one that is too small.
- **Honest maths for anything new:** show two ratios, the whole business (in band) and the new line alone (lower), with a checkpoint date.
- **Every case shows its arithmetic and its failures:** what didn't work, a stop rule, kill criteria.
- **Mark estimates and outside facts:** baselines as estimates; fees, permits and dates with "verify"; exchange rates rough and verified before outside use.
- **Clean out old numbers** from older copy files whenever a calibration changes.

## 5. No payments on the site

- **The site takes no payment of any kind.** No payment gateway, no payment or bank-detail field and no third-party payment embed, anywhere. Reviewers fail any PR that adds one. QA asserts no page has one.
- **The contact form is the only data entry.** It collects only what it shows, and sends it only to the destination recorded in `DECISIONS.md`. `[CONFIRM: where enquiries land]`
- **A helper line under the free-text field** asks people to leave out passwords, payment details and other people's personal data.
- **The form gets rate limits and a bot check.** Any new route that touches the form pipeline needs a brief and a recorded decision.
- If the owner ever wants online payment, that is a new decision with its own legal and security work, not an edit.

## 6. Real people only with licence and consent

- **Per-person record before anything shows:** written consent to show name, role, photo and any profile link; for outside experts, a signed authorisation with scope and term. A missing document is a takedown and dispute risk.
- **Gate:** a name goes live only when the record exists **and** the owner approves the design. Facts the owner controls may be taken on his written confirmation, logged with a date in `DECISIONS.md`.
- **An internal score is never relabelled as a public claim.**
- **Consent is revocable:** people can withdraw; the page must still work when a person is removed.
- **No recognisable real person in generated art,** and no generated person presented as real.
- **Third-party partner claims:** only the exact programme wording from a signed agreement; follow the partner's brand rules (plain text link, no logo unless allowed, no implied endorsement); no "official partner" until confirmed.
- **Platform and client marks** appear only where the right to show them is on file.

## 7. Claims-to-verify list (keep one for the site)

Rule: **nothing on this list goes on the public page until the evidence is in the owner's file.**
- Every number about the company or its results, with its source (`brand/identity.md` carries the footnote).
- Performance figures only per item that was actually measured; never a blanket figure.
- Partner wording (§6). Consent and client-approval records (§3, §6).
- The contact promise (e.g. "within one working day").
- Confidentiality lines checked against how the build really stores and uses data.
- Every credential verified before a "certified" or "checked by" badge shows.
- Every illustrative item carries its label.
- **Mark every unconfirmed fact `[CONFIRM: …]`** and collect them in one list at the end of the plan. On an earlier project one page alone carried more than twenty.
- Check before publishing: dates, regulator rules, exchange rates.
- **Trademark search on any new name before launch,** with a fallback name ready.
- **Licences:** every typeface, picture, video, piece of music and library has a licence that allows this use, recorded where it was added. Generated pictures are not exclusive property.
- **Native-speaker review** of Russian and English before go-live.

## 8. Privacy and terms basics

Every legal draft carries the header **"DRAFT, not legal advice, for review by qualified counsel in each jurisdiction."** NJO's lawyer reviews before anything goes live.

**Document set** for a company site:
- Terms of use: who we are; what the site is; no guaranteed results; IP in the site's content; third-party services; limitation of liability; changes; governing law; language; contact.
- Privacy policy: controller; what we collect; lawful basis; processors with countries; international transfers; retention; security; rights; cookies and local storage; marketing contact; changes; complaints authority.
- A pre-publish checklist.

**Data-flow audit first.** Read the code for what is really collected and stored before writing the policy. Findings on an earlier project: a browser fingerprint collected but unused; nothing auto-deleted; raw IP addresses used as storage keys; a form with no policy link and no consent checkbox.

**Form and site basics:**
- Terms and Privacy links on the form and in the footer, in every language.
- **Explicit, unticked consent checkboxes** where the law needs them, each separate (data processing; marketing contact). The wording is approved by the owner and counsel.
- **Retention periods with automatic deletion.** The periods are counsel's call; record them and build the clean-up.
- **No fingerprinting** (data minimisation, and it is a poor gate anyway). If kept, record why.
- No ad or cross-site tracking cookies and no analytics unless declared and recorded as a decision; confirm nothing is switched on in any dashboard. List every local-storage key with purpose and lifetime.
- Don't ask for sensitive data (health, religion) or other people's data.
- A way to handle access and deletion requests, searching by email or phone across every place form data is kept.
- List every processor (hosting, form destination, email, analytics, video host, fonts if not self-hosted) and check each one's data terms before switching it on.
- Phone and messenger follow-up may need its own opt-in consent; ask counsel.

**Which laws apply is open.** It depends on NJO's legal entity, where the site is hosted, and which visitors it addresses. `[CONFIRM: legal entity, its registration, and the markets the site addresses]` The market-specific rules used on earlier projects do **not** carry over. The question whether any market's data rules apply to this site is recorded as open in `control-room/DECISIONS.md` and is for NJO's lawyer; nothing is assumed until the owner decides. Questions to put to counsel, each answered as "the rule, then the cost of ignoring it":
- Which data-protection laws apply, given the entity, the hosting and the languages.
- Whether consent must be separate and in what form; marketing-contact rules.
- Cross-border transfer of form data to each processor.
- Breach-notification duty and deadline.
- Whether a policy is required in each site language, and which language governs.
- Registration or notification duties before collecting data.

**Commercial and legal blanks to fill with the owner:** legal entity and registration; governing law and forum; role addresses for privacy, legal and general contact (role addresses, not personal ones); rights in third-party material (typefaces, music, video, pictures). Legal translations need a qualified legal translator. Counsel signs off; then set version and date and publish at fixed URLs.

## 9. Advice and regulated claims

- Site copy gives no legal, tax, financial or medical advice.
- A claim in a regulated area (health, finance, legal outcomes) appears only in wording approved in writing by a qualified person.
- The site addresses businesses and adults. Ask counsel whether consumer law applies to sole traders.

## 10. Accessibility and usability minimums

- Tap targets: below 24 px fails QC (WCAG 2.2 AA). Target 44 px on a 390 px phone; 24–43 px is a warning, to be fixed before launch where practical.
- Persistent field labels, never placeholder-only; validation text on every field.
- Clear "saved / sent" states. Any intro is skippable. **Calm mode really stops every animation**; reduced motion means static.
- The page is complete and readable with reduced motion, with a failed 3D start, and with scripts turned off.
- A card clickable as a whole also gets one real text button for keyboard and screen readers.
- 16 px side gutters at 390 px; no text over busy parts of a painting without a calm ground behind it.
- "Show more", not infinite scroll, so the FAQ and footer stay reachable.
- A plural helper for Russian. If a right-to-left language is added later, mirror the whole page except media timelines.
- Audit every language route at 390 px and desktop, with screenshots, before fixing; fix only confirmed issues.
- Before launch: a simulated-visitor test in each language, fixes, then a native-speaker read.
- No WCAG level beyond the points above has been set for this site: `[CONFIRM: target WCAG level]`. Use the accessibility skills (`/wcag-audit-patterns`, `/accessibility-compliance`).

## 11. Language rules that protect honesty

- Russian: «ёлочки» quotes, a decimal comma, a non-breaking space inside numbers, no em dashes in visible copy.
- English: curly quotes and proper dashes; written natively, not translated from Russian.
- Both languages state the same facts with the same figures. Each follows `brand/identity.md` for numbers, claims and regions.
