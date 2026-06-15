# Moonwalk Infraprojects — Website

Marketing site for **Moonwalk Infraprojects Pvt. Ltd.** — a Patauda (Jhajjar, Haryana) based PEB, structural steel and EPC firm.

Live (when deployed): https://moonwalkinfra.com
Repo: https://github.com/UINITISH/moonwalk-infra

---

## Stack

- **Vite 6** + **React 19** + **TypeScript** (strict mode off — see TODOs)
- **React Router 7** (with lazy-loaded route chunks)
- **Tailwind CSS 4** (using `@theme` in `src/index.css`)
- **Motion** (the framer-motion successor) for animation
- **lucide-react** for icons

No backend. Forms open the visitor's email client via `mailto:` to `moonwalk@moonwalkinfra.com`. When Moonwalk needs a real lead-capture endpoint, see "Forms" below.

---

## Running locally

```bash
npm install
npm run dev
```

Site at `http://localhost:3000`.

| Script | Use |
|---|---|
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Production bundle into `dist/` |
| `npm run preview` | Serve the production build at `localhost:4173` for QA |
| `npm run lint` | TypeScript check (no emit) |

---

## Project layout

```
src/
  App.tsx                  — Router + ErrorBoundary + lazy-loaded routes
  main.tsx                 — React entry point
  index.css                — Tailwind theme + custom keyframes (marquee, float, pulse-soft)
  components/
    Layout.tsx             — Navbar + Footer
    Sections.tsx           — All homepage sections + PROJECTS / STATS / CLIENT_CATEGORIES data
    ConsultationModal.tsx  — Modal form (mailto: handler)
    ErrorBoundary.tsx      — Top-level safety net
  pages/
    Home.tsx               — Composes sections from components/Sections.tsx
    AboutPage.tsx
    CapabilitiesPage.tsx
    ContactPage.tsx
    IndustriesPage.tsx
    ProjectsPage.tsx
    ProjectDetail.tsx
    GlobalOperationsPage.tsx
    PrivacyPolicy.tsx
    Terms.tsx
    NotFound.tsx
public/
  logo.svg, favicon.svg, favicon-*.png, og-image.png
  images/                  — project banners + galleries (each project has its own folder)
_archive/
  images/                  — orphan project folders kept out of the production bundle
```

---

## Where to edit common things

| You want to change… | Edit |
|---|---|
| Contact details (phone, email, address) | `src/components/Layout.tsx`, `src/components/ConsultationModal.tsx`, `src/pages/ContactPage.tsx`, `src/components/Sections.tsx` (`ContactSection`) |
| Hero copy | `Hero` export in `src/components/Sections.tsx` |
| Headline metrics (250+, 36k MT, etc.) | `STATS` array in `src/components/Sections.tsx` |
| Project list | `PROJECTS` array in `src/components/Sections.tsx` |
| Client logo wall | `CLIENT_CATEGORIES` in `src/components/Sections.tsx` (use `domain` for Clearbit logo, no domain → name pill) |
| Founder bio / leadership | `src/pages/AboutPage.tsx` |
| Capabilities, blueprint flows | `src/pages/CapabilitiesPage.tsx` |
| Industries taxonomy | `VERTICAL_TAXONOMY` in `src/pages/IndustriesPage.tsx` |
| Footer | `Footer` export in `src/components/Layout.tsx` |
| Site title / meta tags / favicon | `index.html` |

---

## Source-of-truth facts

These are the facts the deck published. Match anything you write back to these unless Moonwalk says otherwise.

| Item | Value |
|---|---|
| Legal name | Moonwalk Infraprojects Pvt. Ltd. |
| Founder & CEO | Manish Rustagi |
| Office & plant address | Kila No. 19/2, Village Patauda, Tehsil & Dist. Jhajjar, Haryana — 124108 |
| Phone | +91 98910 57773 |
| Email | moonwalk@moonwalkinfra.com |
| Plant area | 3,15,000 sq. ft. |
| Annual capacity | 36,000 MT |
| Monthly fabrication | 3,000 tons |
| Engineers & erectors | 300+ |
| In-house machines | 120+ |
| Projects delivered | 250+ |
| Certifications | ISO 9001, RDSO approved |
| Software | Tekla, Staad, 3D Detailing |
| USP — DBT | "Delivery Before Time" guarantee |
| USP — 360° roof | In-house 360° standing-seam machine + 10-year leak-proof warranty |

Note: the website intentionally uses **neutral, fact-led copy** — no superlatives like "premier", "authority", "world-class", "excellence". Per client direction.

---

## Forms

All three forms (`ConsultationModal`, `ContactPage`, homepage `ContactSection`) currently open the visitor's email client with a pre-drafted message to `moonwalk@moonwalkinfra.com`. This is good for launch; for higher-volume lead capture, swap the `onSubmit` handler to POST to a Formspree, Web3Forms or custom endpoint. Each form is self-contained — find `mailto:` to locate the wiring.

---

## Deployment

The production build is a static site (`dist/`). It will run on any static host.

Easiest path — Netlify drag-and-drop:

```bash
npm run build
# Then drag the dist/ folder onto https://app.netlify.com/drop
```

Alternatives: Vercel (`vercel --prod`), Cloudflare Pages, S3 + CloudFront.

After deployment, update the `og:url` and `og:image` URLs in `index.html` if the canonical domain differs from `moonwalkinfra.com`.

---

## Pending / TODOs

Substantive items still requiring Moonwalk input or future engineering work:

- **Leadership team** — 4 placeholder cards in `AboutPage.tsx`. Replace with names, roles, and headshots when supplied.
- **Customer testimonials** — none currently shown. The `Testimonials` section was removed; reintroduce only when verifiable customer quotes are supplied.
- **Client logos** — most pull from Clearbit. Some clients have no domain mapping (text pill fallback). Vikas and Moonwalk should confirm display permissions for consumer-facing brands.
- **About page timeline** — years 2014/2016/2018/2020 are reasonable estimates. Confirm with Moonwalk before the senior review.
- **Vertical Infra project** — site shows 3,000 sq. ft. at Patauda; deck says "Vertical Logistics, Koka, 3 lakh sq. ft." Confirm whether one project or two.
- **TypeScript strict mode** — currently off. Worth turning on after the content settles.
- **Sections.tsx** is large (~1,800 lines). Long-term, split into `src/components/sections/` and move data to `src/data/`.
- **Tests** — none. For a brochure site, defensible.

---

## License

All copy, images and brand marks © Moonwalk Infraprojects Pvt. Ltd. Source structure of this Vite/React scaffold is unrestricted.
