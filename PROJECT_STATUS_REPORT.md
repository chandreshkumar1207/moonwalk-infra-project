# Moonwalk Infra Website — Status

Last refreshed: 2 June 2026
Replaces the earlier (12 May 2026) status report, which had become stale.

For Moonwalk-decisions still required, see **FOLLOWUPS.md** in this directory.
For technical setup, see **SETUP.md**. For project conventions, see **README.md**.

---

## Where the site stands

The website is functional end-to-end on `localhost:3000` and `npm run build` produces
a clean static `dist/`. Lint passes with zero TypeScript errors.

**19 projects** are wired with banner + galleries. Marquee project cards on the
homepage and the Industries page surface the deck's named projects (NCRTC Duhai
Metro Depot, Air India + Boeing Training Centre, Hyatt Place Katra G+4 and G+10,
Sify Noida Data Centre, Bangladesh Hostel, etc.) with their deck-sourced numbers.

**78 named clients across 9 categories** are wired into the homepage Clientele
section as auto-scrolling marquees (alternating direction per row). Logos pull
from a 3-source cascade — Clearbit → DuckDuckGo → Google Favicons — and fall back
to a styled name pill when no logo is returned.

**Founder credibility block** (Manish Rustagi quote + photo) replaces the
fake-testimonials section that the previous build shipped.

**Headline metrics under the hero**: 250+ Projects · 36,000 MT · 300+ Engineers ·
3,15,000 sq. ft. · 120+ Machines · 12+ Years · plus an "ISO 9001 · RDSO Approved
· EPC · PEB · Structural Steel · Patauda, Jhajjar Plant" credential strip.

---

## What was shipped against the 17 client review points

| # | Point | Status |
|---|---|---|
| C1 | Remove "Strong Steel Structures" from logo | Done — `public/logo.svg` |
| C2 | Phone number update | Done — +91 98910 57773 across 4 files |
| C3 | Email update | Done — `moonwalk@moonwalkinfra.com` |
| C4 | Client details from deck | Done — 9 categorised rows, 78 names |
| C5 | Testimonials | Replaced with "From the Founder" block using Manish Rustagi quote |
| C6 | Additional certifications | ISO 9001 + RDSO surfaced; site previously claimed MES, DMRC Approved, UPRNN Listed — these need verification |
| C7 | Global Partnership page | Hero copy updated; partner countries list still pending from Moonwalk |
| C8 | EPC metrics under banner | Done — 6-column metrics strip |
| C9 | Blueprint flow on sub-capabilities | Not yet — pending design direction |
| C10 | Manish — Founder & CEO designation | Done — About page Leadership section |
| C11 | 5-member leadership team | Manish wired + 4 placeholder cards; names/photos pending |
| C12 | Capabilities banner replacement | Not yet — pending new image |
| C13 | Tone revision (no superlatives) | Done — full sweep, sitewide |
| C14 | Industries thumbnails | Page restructured to deck's 5-vertical taxonomy; new thumbnails pending |
| C15 | Projects thumbnails | Pending new image set |
| C16 | Project images update | Pending new image set |
| C17 | Address correction | Done — single Patauda location across the site |

---

## What's still pending

Operational items (no Moonwalk decision required):

- New image assets for Capabilities banner, Industries thumbnails, Projects thumbnails (C12, C14, C15, C16)
- Blueprint-flow visual element for Capabilities sub-sections (C9)
- ATC Tower project gallery — currently has only 1 photo; needs more for the detail page to look complete
- `_archive/images/` — 11 orphan project folders archived during cleanup; decide which to re-add

Decisions Moonwalk needs to make — see **FOLLOWUPS.md** for the full list.

---

## What this report no longer mentions (resolved since 12 May)

- Placeholder phone number `+91 123 456 7890` — replaced
- Placeholder email `info@moonwalkinfra.com` — replaced (now `moonwalk@moonwalkinfra.com`)
- Office address Gurgaon Sector 44 — replaced with Patauda address (single location)
- Footer copyright © 2024 — now dynamic year
- 8 fake client tiles (Tata Steel / Reliance / L&T / etc.) — replaced with deck-sourced categorised wall
- 3 fake testimonials — section removed
- Footer social icons / Privacy / Terms dead links — removed dead, Privacy + Terms now have real pages
- Hero "Company Profile" button — still pending a brochure PDF
- Google Maps embeds — now point at the actual Moonwalk Infraprojects facility
- "Hangers" / "Verticle" / "developement" typos — fixed
- Gemini API key in `vite.config.ts` — removed
- 6 unused npm dependencies — removed
- Privacy Policy and Terms of Service — drafted, wired at `/privacy` and `/terms`
- Favicon and Open Graph share image — generated from the M monogram
