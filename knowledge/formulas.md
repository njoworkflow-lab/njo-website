# Formulas

> Source: NJO's own expert knowledge base, carried over on 2026-12-10. Product-specific material was removed; what remains is the source's own wording.

Every calculation NJO uses, with a worked example in AED (GCC) and in RUB (Russia). Fees in the examples are illustrative 2025–26 levels: **always "(verify)" against the seller portal before a client acts on them.**

**Conventions**
- All percentages are **of the buyer-facing price** unless stated. Say which base you're using when you show a number.
- "Contribution" = what a unit leaves after every variable cost. Fixed costs (rent, salaries) come after.
- Use **pre-ad contribution** for discount, ACoS and ROAS break-evens; use **after-ad contribution** to judge whether a SKU makes money.
- Show the arithmetic in one line when the number is the point.

**The two reference examples used throughout**

| | **AED: premium date-chocolate gift box on noon UAE (FBN)** | **RUB: home-goods card on Wildberries (FBW, ≈ 1.5 L)** |
|---|---|---|
| Price | AED 89 (VAT-inclusive, 5%) | 1,000 ₽ seller price, SPP assumed 0 |
| Referral / commission | ≈ 9% (noon food & beverages) | ≈ 24% (19% category + 5 pp July 2026) |
| Fulfilment / logistics | FBN fee ≈ AED 9.50 (assumed) | Forward ≈ 70 ₽ (good ИЛ, KTR ≈ 1); returns ≈ 5 ₽ buyout-adjusted (92% buyout) |
| Other variable | Damage/returns ≈ 2% | Storage 15 ₽; acceptance/packing 15 ₽; acquiring ≈ 1%; tax УСН 6% |
| COGS (landed) | AED 30 | 300 ₽ |
| Ads | TACoS 10% | ДРР 10% |

---

## 1. Contribution margin after marketplace fees

**Formula**
```
Unit contribution (pre-ad) = Net price − commission − fulfilment/logistics − storage − returns − payment/acquiring − tax on revenue − COGS
Unit contribution (after ads) = pre-ad contribution − ad cost per unit (TACoS or ДРР × price)
```
- GCC: net price = price ÷ (1 + VAT) when the price includes VAT. Treat VAT on fees as recoverable if VAT-registered.
- Russia: compute logistics **per sold unit**, not per order:
  `Logistics per sold unit = forward cost ÷ buyout + (1 ÷ buyout − 1) × return cost`

**AED example (noon)**
- Net of VAT: 89 ÷ 1.05 = 84.76
- Referral 9% × 89 = 8.01 · FBN 9.50 · Returns 2% × 89 = 1.78 · COGS 30.00
- **Pre-ad contribution = 84.76 − 8.01 − 9.50 − 1.78 − 30.00 = AED 35.47 (39.9% of price)**
- Ads 10% × 89 = 8.90 → **after-ad contribution AED 26.57 (29.9%)**

**RUB example (WB)**
- 1,000 − 240 commission − 70 logistics − 5 returns − 15 storage − 15 acceptance − 10 acquiring − 60 tax − 300 COGS
- **Pre-ad contribution = 285 ₽ (28.5%)**; after ДРР 10% (100 ₽) → **185 ₽ (18.5%)**
- Buyout sensitivity (apparel): forward 70 ₽, return 46 ₽. At 35% buyout: 70 ÷ 0.35 + (1/0.35 − 1) × 46 = **285 ₽ per sold unit**. At 45%: **212 ₽**. Ten points of buyout ≈ 73 ₽ per unit.
- Rule of thumb: on WB in 2026, COGS should be **≤ 25–30% of shelf price** for an ad-supported card to make money.

---

## 2. Discount break-even

**Quick formula** (all costs fixed per unit):
```
Volume uplift needed = d ÷ (m − d)
```
d = discount as % of price, m = pre-ad contribution margin %.

**Precise formula** (use on marketplaces, where VAT, commission, tax and returns scale with price):
```
Uplift needed = CM_before ÷ CM_after_discount − 1
```
The quick formula over-states the hurdle when many costs are % of price. Show the precise one when money is on the line.

**AED example:** 20% off the AED 89 box → AED 71.20.
- Quick: 0.20 ÷ (0.399 − 0.20) = **+101%**
- Precise: CM at AED 71.20 = 67.81 − 6.41 − 9.50 − 1.42 − 30 = 20.48 → 35.47 ÷ 20.48 − 1 = **+73%**
- Sensitivity: at COGS AED 35 the precise hurdle is **+97%**.

**RUB example:** 15% off the 1,000 ₽ card → 850 ₽.
- Quick: 0.15 ÷ (0.285 − 0.15) = **+111%**
- Precise: costs that scale with price = commission 24% + acquiring 1% + tax 6% = 31%; CM drops 150 × 0.69 = 103.5 → 181.5 ₽ → 285 ÷ 181.5 − 1 = **+57%**

Reminder: about a third of a promo bump is pull-forward and stockpiling (van Heerde 2003), so the real uplift needed is higher than the break-even suggests.

---

## 3. Break-even ACoS, target ACoS, max CPC

```
Break-even ACoS (or ДРР) = pre-ad contribution margin %
Target ACoS = break-even ACoS − desired profit margin %
Max CPC = price × target ACoS × CVR            (× buyout on WB/Ozon)
Max CPM = max CPC × CTR × 1,000
```

**AED example:** BE ACoS = **39.9%**. Want 15% profit → target ACoS **24.9%**. CVR 8% → max CPC = 89 × 0.249 × 0.08 = **AED 1.77**. Anything bid above that loses money on every click-sale at this CVR.

**RUB example:** BE ДРР = **28.5%**. Want 12% → target **16.5%**. CVR click→order 4%, buyout 92% → max CPC = 1,000 × 0.165 × 0.04 × 0.92 = **6.07 ₽**. With CTR 3% on a CPM campaign → max CPM = 6.07 × 0.03 × 1,000 = **182 ₽**.

Bid ladder (only after 20+ clicks per term): ACoS > 200% → cut 30–50%; 100–199% → cut 20%; target +10% to 99% → cut 10–15%; within ±10% of target → hold; below target → raise 10–20%.

---

## 4. Break-even ROAS

```
Break-even ROAS = 1 ÷ pre-ad contribution margin %
Required platform ROAS = break-even ROAS ÷ incrementality share
```

**AED:** 1 ÷ 0.399 = **2.51**. If 40% of platform-attributed sales would have happened anyway (incrementality 60%), the platform must show **4.18** just to break even.
**RUB:** 1 ÷ 0.285 = **3.51**; at 60% incrementality → **5.85**.

Use MER (total revenue ÷ total marketing spend) as the top-down sanity check against summed platform ROAS.

---

## 5. CAC payback

```
CAC payback (months) = CAC ÷ (monthly contribution per customer)
Monthly contribution per customer = AOV × orders per month × contribution margin %
```

**AED example (beauty DTC, Dubai):** CAC AED 120; AOV AED 180; 0.5 orders/month; CM 45% → 180 × 0.5 × 0.45 = AED 40.50 → **payback ≈ 3.0 months**. Healthy (< 12).
**RUB example (cosmetics own site + Ozon):** CAC 1,800 ₽; AOV 2,400 ₽; 0.4 orders/month; CM 35% → 336 ₽ → **payback ≈ 5.4 months**.

Use marginal CAC (the last 10–20% of spend), not blended, for scaling decisions.

---

## 6. Margin-based LTV

```
LTV (horizon H) = contribution per order × expected orders per customer within H (from observed cohorts)
Contractual shortcut: LTV = monthly contribution × r ÷ (1 + i − r)    r = monthly retention, i = monthly discount rate
Stress test: halve the expected orders; the business should still work.
```

**AED example:** contribution per order = 180 × 45% = AED 81; cohort shows 4.2 orders in 24 months → **LTV₂₄ = AED 340**. LTV:CAC = 340 ÷ 120 = **2.8:1** (just under 3:1). Stress (halved): AED 170 → 1.4:1. Verdict: scale only if CAC can come down or repeat rate is proven beyond 12 months.
**RUB example:** contribution per order 2,400 × 35% = 840 ₽; 3.1 orders in 24 months → **LTV₂₄ = 2,604 ₽**; vs CAC 1,800 ₽ → **1.45:1**. Fails. Either the CAC is too high or the repeat engine is missing.
Contractual example (café subscription, SAR): monthly contribution SAR 60, retention 85%, i = 1% → 60 × 0.85 ÷ 0.16 = **SAR 319**.

---

## 7. Ad-waste threshold

```
Waste threshold = average CPA (or CPO) × channel multiplier
Flag a term/cluster only if: spend > threshold AND 0 conversions AND clicks ≥ floor
Multipliers: branded search 2×, non-brand search 3×, display 3×, Meta/Snap/TikTok 2.5×, marketplace search 3×
Click floors: non-brand search 25, display 15, marketplace keyword/cluster 20
```

**AED example (noon/Amazon sponsored products):** average CPA AED 40. Keyword "chocolate gift" spent AED 135, 31 clicks, 0 orders. Threshold = 40 × 3 = 120. Spend > 120, clicks ≥ 20 → **negate**.
**RUB example (WB cluster):** average CPO 220 ₽. Cluster «подарочный набор» spent 700 ₽, 28 clicks, 0 orders. Threshold 660 ₽ → **minus-phrase it** (CPM campaign; CPC campaigns can't exclude clusters as of March 2026, verify).
Cheap items (< AED 30 / < 500 ₽): use the harvest rule instead: 10+ clicks and 0 sales → negative; 2+ orders → move to exact/manual and negate in the source campaign.

---

## 8. Promo true cost

```
Promo profit = (units in promo × CM_promo) − (baseline units × CM_base) − fixed promo costs (deal fees, extra ads, samples) − (pull-forward units × CM_base)
```
Pull-forward units = sales borrowed from the following weeks (stockpiling). Reference-price damage is real but not in the formula; name it.

**AED example (Yellow Friday-style deal, 2 weeks):** baseline 300 boxes at AED 35.47; promo 20% off → CM AED 20.48; 520 boxes sold, of which 60 pulled forward; deal fee AED 1,500 (assumed); extra ads AED 800.
- 520 × 20.48 = 10,648 − (300 × 35.47 = 10,642) − 1,500 − 800 − (60 × 35.47 = 2,128) = **−AED 4,422**
- 73% more boxes and the business lost AED 4.4k.

**RUB example (WB акция, 2 weeks):** baseline 400 at 285 ₽; promo 15% off → 181.5 ₽; 640 sold, 80 pulled forward; extra ads 10,000 ₽.
- 640 × 181.5 = 116,160 − 114,000 − 10,000 − (80 × 285 = 22,800) = **−30,640 ₽**

When a promo is still worth it: ranking momentum that persists (measure organic rank 2–4 weeks after), new-buyer acquisition with proven repeat, or clearing stock that would otherwise cost storage or expire.

---

## 9. Price-increase profit leverage

```
Max volume loss before a price rise p loses money:
  Quick: p ÷ (m + p)
  Precise: 1 − CM_old ÷ CM_new
Profit change at expected volume change v: (1 + v) × CM_new ÷ CM_old − 1
```

**AED example:** +5% → AED 93.45. CM_new = 39.22.
- Quick: 0.05 ÷ 0.449 = 11.1%. Precise: 1 − 35.47 ÷ 39.22 = **9.6%** of volume can be lost before profit falls.
- If volume drops 3% → profit **+7.3%**; drops 5% → **+5.0%**; drops 7.5% → **+2.3%**.

**RUB example:** +7% → 1,070 ₽. CM_new = 333.3 ₽.
- Quick 19.7%; precise **14.5%**.
- Volume −5% → profit **+11.1%**; −10% → **+5.3%**.

Company-level leverage (Marn & Rosiello logic): % profit change ≈ (price rise × share of price kept after %-based costs) ÷ operating margin. A business with 8% operating margin that keeps 85% of each extra unit of price gets ≈ +10.6% profit from +1% price, if volume holds.

---

## 10. Portfolio triage: SCALE / HOLD / INVEST / KILL

| Class | Criteria (all must hold) | Action | Review |
|---|---|---|---|
| **SCALE** | After-ad CM ≥ target (default 15%); velocity or rank rising; reviews ≥ 25 at ≥ 4.2★ (WB card ≥ 4.7); stock cover ≥ 45 days | Add ad budget in 20% steps while marginal ACoS < target; add regional stock | 30 days |
| **HOLD** | After-ad CM positive but below target, or growth flat; proof in place | Maintain; optimise bids, photo 1, price +3–5% test | 60 days |
| **INVEST** | Pre-ad CM positive, after-ad CM negative; < 90 days old **or** a fixable gap (reviews < 25, listing score < 70, buyout below category) | Time-boxed budget with a kill date and gate (e.g. 25 reviews + ACoS ≤ BE by day 60) | Kill date |
| **KILL** | Pre-ad CM negative at realistic price; or INVEST gates missed by kill date | Stop ads, liquidate stock (bundle, outlet, B2B), delist | Now |

**Capital-flow rule:** money moved into SCALE and INVEST must be funded by HOLD trims and KILL releases. The table must net to **zero or less**.

**AED example (noon sweets range, monthly):**
| SKU | After-ad CM | Trend | Reviews | Class | Capital move (AED) |
|---|---|---|---|---|---|
| 20-pc gift box | 29.9% | rising | 64 at 4.5★ | SCALE | +6,000 ads |
| 12-pc sharing box (new) | −4% | new, 40 days | 9 | INVEST (gate: 25 reviews, CM ≥ 0 by day 60) | +5,000 |
| Dates 500 g | 8% | flat | 120 at 4.3★ | HOLD | −2,000 ads trimmed |
| Sugar-free bar | −12% pre-ad | falling | 14 at 3.8★ | KILL | −9,500 stock liquidated + ads stopped |
| **Net** | | | | | **−500** ✓ |

**RUB example (WB home range, monthly):**
| SKU | After-ad CM | Trend | Rating | Class | Capital move (₽) |
|---|---|---|---|---|---|
| Storage box set | 18.5% | rising | 4.8 (210) | SCALE | +60,000 |
| Bamboo organiser | −6% | 35 days | 4.6 (12) | INVEST | +40,000 |
| Hooks 10-pack | 6% | flat | 4.7 (880) | HOLD | −25,000 |
| Vacuum bags | −9% pre-ad | falling | 4.4 (95) | KILL | −90,000 |
| **Net** | | | | | **−15,000** ✓ |

---

## 11. Listing score (out of 100)

Eight dimensions. Score each, sum, then fix the biggest gap per weight first. Rule-out for the low-CVR ladder: **≥ 75**.

| Dimension | Weight | Full marks | Half marks | Zero |
|---|---|---|---|---|
| **Title** (WB/Ozon: name + type + main cluster) | 15 | Main search term + brand + key attribute (size/count/flavour), readable; density matched to positioning (value 5–7 terms, mid 3–4, premium 1–2) | Relevant but missing the main term or stuffed | Irrelevant or brand-only for an unknown brand |
| **Bullets / characteristics** | 15 | 5 benefit-led bullets answering the top hesitations; WB/Ozon: 100% of attributes filled (filters = impressions) | Features listed, not benefits; or 60–90% attributes | Empty or copy-paste |
| **Images** (photo 1 + sequence + video) | 15 | Photo 1 readable at thumbnail, product fills 70–80%, one 3–5 word benefit; 7+ images covering size, contents, use, comparison, proof; short video | Good photo 1, thin sequence | Unreadable photo 1, white-box only |
| **A+ / rich content** (noon/Amazon A+, Ozon rich JSON, WB "Ваш бренд") | 10 | Modules chosen from buyer hesitations (comparison chart, why worth the premium, gift use); in Arabic and English on .sa/noon KSA | Generic brand story only | None |
| **Description** | 10 | Answers the job, occasion and objections in the buyer's words; bilingual where needed | Generic | Missing |
| **Pricing** | 10 | Within band vs 3 verified competitors of comparable pack/rating/badge; on the right side of a threshold (AED 50/100; ₽ 999/1 990); Ozon index green | Above band without proof to justify it | Red index or far outside band |
| **Reviews** | 15 | 25+ at 4.2–4.7★ (WB ≥ 4.7), recent, photo reviews, every review answered within 24 h | 5–24 reviews or unanswered negatives | 0–4 reviews |
| **SEO coverage** | 10 | ≥ 90% of priority keywords covered across title/bullets/description/backend; Arabic backend terms on noon/Amazon KSA; WB/Ozon search-query report clusters present | 70–89% | < 70% |

**AED example (noon gift box):** Title 12 · Bullets 9 · Images 8 (photo 1 says "chocolate", not "gift") · A+ 0 · Description 6 · Pricing 7 · Reviews 12 · SEO 5 (no Arabic terms) = **59/100**. First fixes by weight: Images (+7 possible), A+ (+10), SEO (+5). Projected **≈ 80** after a photo-1 reshoot, Arabic A+ and Arabic keywords.
**RUB example (WB pyjamas):** Title 13 · Characteristics 10 (size table missing) · Images 9 · Rich content 0 · Description 6 · Pricing 8 · Reviews 9 (4.6, size complaints) · SEO 7 = **62/100**. First fix: size grid in characteristics and photo 2 (also lifts buyout), then rich content.

---

## 12. Supporting formulas

**Price floor**
```
Price floor = (COGS + per-unit fees + ad cost per unit) ÷ (1 − %-based fees − target margin)
```
AED: (30 + 9.50 + 0) ÷ (1 − 0.0476 VAT share − 0.09 − 0.02 − 0.15 target) ≈ 39.50 ÷ 0.692 ≈ **AED 57** before ads. RUB: (300 + 105 fixed logistics/storage/acceptance) ÷ (1 − 0.31 − 0.12) ≈ 405 ÷ 0.57 ≈ **711 ₽** before ads.

**ESOV budget (brand)**
```
ESOV = share of voice − share of market. +10 pts ESOV ≈ +0.5 pt share per year.
Budget to grow = category media spend × (target SOV)
```
AED: category spends ≈ AED 4m/yr, brand share 5% → hold at ≈ AED 200k (SOV 5%); to grow ≈ 0.5 pt a year, aim for SOV 15% ≈ AED 600k. RUB: category ≈ 120m ₽, share 3% → hold ≈ 3.6m ₽; grow → SOV 13% ≈ 15.6m ₽. If the gap is unaffordable, choose a narrower category frame or region where the maths works.

**Goal-based acquisition budget**
```
New customers needed = revenue gap ÷ annual revenue per new customer
Budget = new customers needed × marginal CAC   (divide by first-year retention if churn is material)
```
AED: gap AED 600k/yr; a new customer is worth AED 900/yr revenue → 667 customers × CAC 120 = **AED 80k**. RUB: gap 12m ₽; 7,200 ₽/yr per customer → 1,667 × 1,800 = **3.0m ₽**.

**Review velocity**
```
Months to N reviews = N ÷ (monthly orders × review rate)    review rate ≈ 1–3% (use 2%)
```
AED: 150 orders/month → 25 reviews in ≈ **8.3 months** organically. That's why a launch needs Vine/request-a-review. RUB: 400 orders/month → ≈ **3.1 months**; "отзывы за баллы" can cut it to weeks.

**Out-of-stock cost**
```
Lost contribution = daily units × days OOS × share lost to brand (≈ 40%) × CM + rank-recovery cost
```
AED: 22 boxes/day × 10 days × 40% × 26.57 ≈ **AED 2,340**, before the rank loss. RUB: 30/day × 14 days × 40% × 185 ≈ **31,080 ₽**.

**Stress-test inputs** (see `reasoning-protocol.md`, Section 3): Mild COGS +10% / CVR −5% / ads +10%; Severe +20% / −15% / +30%; Catastrophic +30% / −25% / ×2. Block if the catastrophic case puts > 20% of monthly revenue at risk.
