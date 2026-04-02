<!-- APPROVED 2026-04-01 -->
# Japan Advanced Finance Guide — Spec

> Design: 2026-03-31

---

## Basic Info
- **Name:** Japan Advanced Finance Guide
- **Tagline:** Complex tax & finance cases for expats in Japan — answered with real scenarios and an interactive decision tool.
- **Need:** High-income foreigners in Japan face fragmented info on RSU taxation, US-citizen NISA/PFIC, inheritance tax, and post-NISA investing. No free structured case-study resource exists.
- **Type:** Static site
- **Deploy:** GitHub Pages

---

## Code to Use

### Main: Interactive Decision Tree
- **URL:** https://github.com/emaag/interactive-decision-tree
- **Why:** 45+ stars, vanilla JS, JSON-driven Q&A flow, no build step, MIT license. Walks users through nested questions to reach the right case study.
- **License:** MIT

### Sub: Tailwind Landing Page (layout reference only)
- **URL:** https://github.com/tailwindtoolbox/Landing-Page
- **Why:** Clean responsive template. We take only the structural pattern (hero + card grid), not the repo itself.
- **License:** MIT

### GitHub Search Log
| Query | Result |
|---|---|
| `japan tax guide expat flowchart interactive` | No direct match. expattaxtools org exists but empty. |
| `decision tree flowchart javascript quiz tool static site` | FlowQuestJS, question-tree, interactive-decision-tree found. |
| `case study template static site html tailwind` | Generic Tailwind templates only. No finance case-study template. |

---

## Build Instructions

### Step 1: Scaffold
```
mkdir japan-advanced-finance && cd japan-advanced-finance
```
Create from scratch using interactive-decision-tree's JSON-driven pattern (clone for reference, do not ship their demo content).

### Step 2: File Structure
| File | Purpose |
|---|---|
| `index.html` | Landing + case study cards + decision tool embed |
| `js/decision-tree.js` | Flowchart engine (adapted from interactive-decision-tree) |
| `js/data.js` | Case study content + decision tree JSON graph |
| `css/style.css` | Tailwind CDN + custom overrides |
| `404.html` | Custom 404 with nav back |

### Step 3: Pages & Sections (single-page app, anchor sections)

**Hero** -- "Which Japan finance rule applies to YOU?" + Start Decision Tool CTA.

**Decision Tool** (#tool) -- JSON-driven flowchart. Entry questions:
1. Are you a US citizen or green card holder? (Yes/No)
2. Do you receive RSU/stock compensation? (Yes/No)
3. How long have you lived in Japan? (<5yr / 5-10yr / 10+yr)
4. What is your visa type? (Table 1 work visa / Table 2 PR-spouse / Other)
5. Have you maxed your NISA contributions? (Yes/No)

Branching leads to one of the case study sections below.

**Case Studies** (#cases) -- 4 cards for MVP (Priority A from report):

1. **US Citizens & NISA/iDeCo** (#us-nisa)
   - Problem: "Americans can't do NISA" myth vs reality
   - Key facts: PFIC rules, IBSJ NISA for US-domiciled ETFs, iDeCo treaty ambiguity
   - Sources: r/JapanFinance wiki US page (wiki.japanfinance.org/countries/us/), RetireJapan US citizens thread (retirejapan.com/forum/viewtopic.php?t=120), Japan Times 2025/9/24 article (japantimes.co.jp/community/2025/09/24/how-tos/american-residents-investment-options-japan/), Bogleheads dual-citizen thread (bogleheads.org/forum/viewtopic.php?t=425030)
   - CTA: Link to nisa-investment-guide for basics

2. **RSU Tax Filing Step-by-Step** (#rsu)
   - Problem: RSU vesting = salary income in Japan, most people don't know they must file
   - Key facts: FMV on vest date x TTB rate x shares = employment income, Form 9(3), yotei nozei
   - Sources: Shimada & Associates guide (shimada-associates.com/en/filing-a-tax-return-for-restricted-stock-units-rsus-in-japan.html), RetireJapan RSU thread (retirejapan.com/forum/viewtopic.php?t=1651), Baker McKenzie RS/RSU matrix (resourcehub.bakermckenzie.com/en/resources/global-equity-matrix/asia-pacific/japan/topics/rsrsu)
   - CTA: Link to japan-tax-calculator for basic tax estimation

3. **Inheritance Tax for Foreign Residents** (#inheritance)
   - Problem: Up to 55% tax rate, scope depends on visa type + residence duration
   - Key facts: Table 1 vs Table 2 visa distinction, 10-year rule, unlimited vs limited taxpayer
   - Sources: r/JapanFinance wiki (wiki.japanfinance.org/tax/inheritance/), PWC Japan summary (taxsummaries.pwc.com/japan/individual/other-taxes), Vialto Partners alert (vialtopartners.com/regional-alerts/japan-tax-immigration-japan-inheritance-gift-tax-and-exit-tax-implications-based-on-visa-status-in-japan)
   - CTA: "Consult a zeirishi" + link to NTA English site

4. **After Maxing NISA: What Next?** (#post-nisa)
   - Problem: New NISA 18M yen lifetime cap reached, unclear next steps
   - Key facts: Tokutei koza (20.315% tax), iDeCo top-up, overseas broker (IBSJ), JGBs
   - Sources: RetireJapan beyond-NISA thread (retirejapan.com/forum/viewtopic.php?t=931), Bogleheads wiki (bogleheads.org/wiki/Investing_from_Japan_for_US_citizens_and_US_permanent_residents)
   - CTA: Link to nisa-investment-guide for comparison tool

**Cross-links footer** (#related) -- Cards linking to:
- japan-tax-calculator (basic tax calc)
- nisa-investment-guide (NISA comparison)
- money-transfer-japan (remittance + large transfer)

**Legal Disclaimer** (sticky footer banner + each case study top):
> This site provides general information only and does not constitute tax, legal, or financial advice. It is not a substitute for professional consultation with a licensed zeirishi (tax accountant) or other qualified professional. The authors are not licensed tax practitioners under Japan's Zeirishi Act. Always verify information with official sources (NTA, treaty texts) before making financial decisions.

### Step 4: Deploy
```
git init && git remote add origin git@github.com:humancronadmin/japan-advanced-finance.git
git add -A && git commit -m "Initial MVP"
git push -u origin master
```
Enable GitHub Pages on master branch root.

---

## Design Constraints
- **Mobile first:** viewport meta, 480px media query, tap targets 44px+, no horizontal scroll
- **English first:** All content in English
- **HTML 200-line limit:** Case study content stored in `js/data.js` as JS objects, rendered dynamically
- **Tailwind via CDN:** sm:/md: breakpoints, dark theme (bg-gray-900)
- **No dummy data:** Every fact sourced from official/public resources listed above
- **Zeirishi Act compliance:** No personalized tax advice. Every page says "general information only"

---

## Revenue Model
- **Initial:** Free (user acquisition via r/JapanFinance, RetireJapan, cross-links from existing 3 services)
- **Monetization:** Zeirishi referral affiliate (English-speaking tax accountants), Wise/IBSJ affiliate links on relevant case studies
- **Specific points:** RSU page -> Shimada & Associates referral; remittance page -> money-transfer-japan affiliate; NISA page -> IBSJ link

---

## Publish Info
- **URL:** https://humancronadmin.github.io/japan-advanced-finance/
- **Target:** High-income foreigners in Japan (tech workers with RSUs, US citizens, permanent residents)
- **Hook:** "Stop Googling for hours. Find YOUR Japan finance rule in 60 seconds."
- **Subreddits:** r/JapanFinance, r/japanlife, r/JapanJobs (RSU angle)
- **Note angle:** "How I built a free tool that saves expats from 230,000 yen tax consultations"

---

## MVP Exclusions
- Expert Q&A / community features
- Paid content / premium tier
- Multi-language support
- Tax calculator integration (separate service)
- Real-time data feeds
