# Open follow-ups with Moonwalk

Single document listing every item Moonwalk needs to confirm, supply or decide before the site is ready for senior review and public launch. Everything else has been shipped.

Tick items as they're resolved.

---

## Must confirm before going public

- [ ] **Leadership team — 4 names + roles + headshots** (besides Manish Rustagi). About page currently shows 4 "Name pending / Role pending" placeholder cards.
- [ ] **Site copy in `PrivacyPolicy.tsx`** — Moonwalk's legal counsel should review and (1) name the designated **Grievance Officer** (mandatory under DPDP Act 2023), (2) confirm 24-month data retention window, (3) confirm Jhajjar jurisdiction is correct, (4) confirm registered office matches Patauda for ROC purposes.
- [ ] **Display permission for client logos** — Vikas confirmed Moonwalk has permission (2026-06-02). No action unless that changes.
- [ ] **Boilerplate certifications** — Site currently surfaces ISO 9001 + RDSO consistently. The previous version also claimed **MES, DMRC Approved, UPRNN Listed** — these appear nowhere in the corporate deck. Either provide the certificates and we'll re-add, or the site stays accurate with the current narrower claim.

## Years to confirm

- [ ] **About-page timeline** — currently shows 2014, 2016, 2018, 2020 as reasonable estimates. These are NOT in the deck. Confirm and replace with actual years:
  - 2012: Founded (✓ confirmed)
  - **2014: Plant established** — confirm
  - **2016: ISO 9001 certification** — confirm
  - **2018: RDSO approval** — confirm
  - **2020: First international project (Bangladesh)** — confirm
  - 2024: NCRTC Duhai depot delivered (placeholder — confirm actual year)
  - 2026: 250+ projects milestone

## Project data to verify

- [ ] **"Vertical Infra" vs "Vertical Logistics"** — site shows project #11 as "Vertical Infra" at Patauda, 3,000 sq. ft. Deck slide 20–21 says "Vertical Logistics, Koka, Jhajjar — 3 lakh sq. ft." (100× larger, different village in same district). Same project mis-entered, or two separate clients? Confirm.

- [ ] **Pataudi vs Patauda** — Project #1 is named "Pataudi" (a separate town in Gurgaon district), located in Pataudi town per current data. The plant village is "Patauda" in Jhajjar district. Vikas confirmed (2026-06-02) the Pataudi project name stays — i.e. it really is in Pataudi town. Keep an eye out if anyone tries to "correct" it.

- [ ] **ATC Tower (project #3)** — gallery has only 1 photo. The project detail page looks sparse. Either get 3–5 more on-site photos, or de-prioritise the project until photos are available.

- [ ] **Welspun Block-A (project #19)** — same image folder as Welspun Block-D? Confirm gallery photos exist and aren't duplicates.

- [ ] **Bihar State Warehousing** — Deck mentions ~50 lakh sq. ft. across 20+ districts. This would be Moonwalk's largest named project by area. Photos exist in `_archive/images/bihar-projects/` but were too imperfect for the original cleanup. If shippable photos are available, this should be a marquee project.

- [ ] **ams-2/ folder** — 7 photos sit in `public/images/ams-2/` unreferenced. Three options: (a) add an "AMS Phase II" project entry, (b) merge into existing "AMS" project gallery, (c) archive.

## Pending assets / images

- [ ] **Capabilities page banner** (C12) — current image at `public/images/site/capabilities-banner.jpg` is a placeholder. Replace.
- [ ] **Industries page thumbnails** (C14) — `public/images/industries/*.jpg` are placeholders for each of 5 verticals.
- [ ] **Projects page thumbnails** (C15) — current project banner images are pulled from the project galleries. New thumbnails would mean replacing or supplementing existing project banners.
- [ ] **Project images update** (C16) — broader replacement of existing project galleries with higher-quality photography.
- [ ] **Company Profile PDF** — Hero "Company Profile" button is currently not wired. Either supply a polished brochure PDF (we'll wire it), or temporarily wire to the corporate deck.
- [ ] **Blueprint flow design** (C9) — Capabilities sub-sections should show a visual process flow (Concept → Design → Fabrication → Logistics → Erection → Commissioning). Pending design direction from Moonwalk on the visual language.

## Pending business / strategic decisions

- [ ] **Customer testimonials** — currently hidden. Reintroduce only when 2–3 real customer quotes with names, companies, and (preferably) photos can be supplied. The deck contains zero customer testimonials, only the founder's quote.
- [ ] **Partner countries on Global Operations page** (C7) — current copy mentions Bangladesh export only. Provide the full list of export markets, partner companies, or international engagements to populate the page.
- [ ] **Phone — single or multiple lines?** Site shows +91 98910 57773 (deck). Google Maps lists +91 92896 37778. If both are operational, Moonwalk may want a sales line and an office reception line shown separately.
- [ ] **Office hours** — Site shows Mon–Sat 9 AM – 6 PM. Google Maps says "Open 24 hours" (probably plant hours). Confirm what to show on the contact page.
- [ ] **Domain mapping for clients without favicons** — clients currently rendering as text-only pills (because no website domain in the data): RLM, FSC, Vertical Infra, Palika Towns, Investors Hub, DEEP, ACE, Bansal Trading, Mark Tech Polymers, Rana Construction, Shree Krishna Industries, Ottoman, Ekta Rice Land, Tegamen, CitiArt, DEC Home, Bluecraft Reno, Ferron, Vimal, BG, Topgrow, Khushi Agro, Fruit Mont, Turtle Bay, G.S. Pharma, Little Flower Convent School, JRG, Pragati, Manifold, Cotton Craft, Vertex Links, Sun City, Anand Group, SMI, AssetMax, Sevenedge. If Moonwalk has their domains, send them and we'll wire the logos.

## IPO-specific (Investors page)

The `/investors` page is structurally complete but every IPO-specific value is a placeholder. As filings progress, replace each item below:

**IPO Details section:**
- [ ] **Issue Type** — Mainboard or SME route
- [ ] **Stock Exchanges** — BSE, NSE, or both
- [ ] **Issue Size** — total amount, split between fresh issue and OFS
- [ ] **Price Band** — published with RHP
- [ ] **Lot Size** — published with RHP
- [ ] **Listing Date** — once received
- [ ] **Lead Manager (BRLM)** — name + SEBI registration number
- [ ] **Registrar to the Issue** — name + contact details
- [ ] **IPO Stage** — update as Pre-DRHP → DRHP Filed → RHP Filed → Open → Listed

**Corporate Governance section:**
- [ ] **Board of Directors** — 4 more director names + roles. Independent Directors are mandatory for a listed entity (typically 1/3 to 1/2 of the board); confirm appointments
- [ ] **Company Secretary & Compliance Officer** — required appointment for a listed entity, name + contact
- [ ] **Statutory Auditors** — firm name (Chartered Accountants)
- [ ] **Secretarial Auditors** — firm name
- [ ] **Internal Auditors** — firm name
- [ ] **Registrar & Transfer Agent** — typically KFin Technologies or Link Intime, appointed post-listing
- [ ] **Depositories** — NSDL and CDSL credentials

**Document downloads:**
- [ ] **DRHP** — PDF upload to `public/documents/` (or external SEBI link)
- [ ] **RHP** — once filed
- [ ] **Prospectus** — once filed
- [ ] **Company Profile / Brochure** — upload existing deck or polished brochure PDF
- [ ] **Memorandum of Association** — needs to be available on the site
- [ ] **Articles of Association** — needs to be available on the site
- [ ] **Code of Conduct for Directors & KMP** — required pre-listing under SEBI LODR
- [ ] **Insider Trading Code** — required pre-listing under SEBI PIT Regulations
- [ ] **Whistle Blower Policy** — required under SEBI LODR
- [ ] **Related Party Transactions Policy** — required under SEBI LODR

**Investor contact:**
- [ ] **investors@moonwalkinfra.com** — create this email alias before the page is shared publicly. Currently a placeholder
- [ ] **Compliance Officer name + direct contact** — published once appointed

**SEBI / regulatory:**
- [ ] **Legal review** — the page has standard SEBI-mandated disclaimers but Moonwalk's IPO counsel should review the entire `/investors` page text before publication, especially during the silent period between DRHP filing and listing
- [ ] **Silent period restrictions** — once the DRHP is filed, the company enters the SEBI-mandated silent period. Marketing and forward-looking content elsewhere on the site (Hero copy, About page metrics) may need to be reviewed against the DRHP for consistency. Material inconsistencies between website claims and DRHP disclosures can trigger regulatory notices

## Production readiness — when ready to ship

- [ ] **Real domain pointed at the hosting provider** (likely Netlify, Vercel, or Cloudflare Pages)
- [ ] **Update `og:url` / `og:image` URLs in `index.html`** if the canonical domain is different from `moonwalkinfra.com`
- [ ] **Form lead capture** — currently forms open the visitor's email client. For higher-volume capture, swap to Formspree, Web3Forms, or a custom endpoint. Each form's `onSubmit` is a single function to swap.
- [ ] **Privacy / cookie banner** — currently not needed (no non-essential cookies). Re-evaluate if analytics is added later.
