# Moonwalk Infra Website — Code Quality Review

Stack: React 19 + Vite 6 + React Router 7 + Tailwind CSS 4 + Motion (Framer Motion successor) + lucide-react. Single Page Application, 8 routes, no backend wiring.

This review focuses on code quality and best practices. Findings are grouped by severity. Each item names the file(s), the issue, and the concrete fix.

---

## Critical

### 1. `Sections.tsx` is a 1000+ line monolith mixing data and UI
File: `src/components/Sections.tsx`

The file exports 12 page sections (`Hero`, `Highlights`, `Certifications`, `About`, `Capabilities`, `Projects`, `Manufacturing`, `GlobalOperations`, `Industries`, `Clientele`, `Testimonials`, `ContactSection`) plus the `PROJECTS` data array (29 entries with image galleries), `CAPABILITIES`, `STATS`, and four custom SVG icon components. It is the file every other file imports from, and it is too large to read in one pass.

Fix:
- Move the data to `src/data/` (e.g. `projects.ts`, `capabilities.ts`, `stats.ts`).
- Split each section into its own file under `src/components/sections/` (`Hero.tsx`, `About.tsx`, etc.).
- Move custom SVGs to `src/components/icons/`.
- Re-export from an `index.ts` barrel so existing imports keep working.

### 2. TypeScript strict mode is disabled
File: `tsconfig.json`

`strict`, `noImplicitAny`, `strictNullChecks` are all off, which is why `(cap: any, i)`, `({ size = 24, ...props }: any)`, `cap.icon as React.ReactElement`, and `setFilter(cat as any)` appear throughout the code. Strict mode would catch these and surface real bugs.

Fix: turn on `"strict": true` in `tsconfig.json`, then work through the resulting errors. Most of the `any`s in this codebase are unnecessary and would resolve with proper component prop types.

### 3. `vite.config.ts` inlines a Gemini API key into the client bundle
File: `vite.config.ts:11`

```ts
define: {
  'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
},
```

`define` performs a literal substitution at build time — anything compiled with this config that references `process.env.GEMINI_API_KEY` will have the real key string baked into the JavaScript bundle that gets shipped to every visitor's browser. Today the key is unused (no `@google/genai` imports anywhere in `src/`), so nothing is exposed yet, but the wiring is a footgun: the next person to add `process.env.GEMINI_API_KEY` to a component will leak the production key.

Fix: remove this `define` entry. If Gemini is genuinely needed, proxy calls through a server route so the key stays server-side.

### 4. Forms are inert placeholders
Files: `src/components/ConsultationModal.tsx:84`, `src/pages/ContactPage.tsx:73`

Both forms have no `onSubmit` handler, no controlled state, no validation, and the submit `<button>` has no `type` attribute. Clicking "Submit Request" or "Send Message" will either do nothing useful or reload the page with form values in the URL (because the default `<button>` inside a `<form>` is `type="submit"` and `<form>` defaults to GET to the current URL). The forms look complete to a visitor but discard their data.

Fix: add a real submit handler (e.g. POST to a `/api/contact` endpoint or a service like Formspree, Web3Forms, or your own backend). At minimum, wire React state, validate required fields, show a success/error state, and add `type="button"` to any button that isn't a submit.

---

## High

### 5. Unused dependencies bloating the dependency surface
File: `package.json`

These packages are installed but never imported anywhere in `src/`:
- `@google/genai` (1.29.0)
- `express` and `@types/express` (and `tsx`) — implies a server that doesn't exist
- `dotenv` — Vite already handles `.env` files
- `recharts` — no chart usage anywhere

`vite` is listed in both `dependencies` and `devDependencies`. It should only be a devDependency.

Fix: `npm uninstall @google/genai express @types/express tsx dotenv recharts`, and move `vite` to `devDependencies` only. The bundle gets smaller and the security audit surface shrinks.

### 6. Placeholder/broken external content visible in production
Files: multiple

- `src/components/Layout.tsx:287` and `src/pages/ContactPage.tsx:226` embed a Google Maps iframe with a clearly fake URL (`!1d3509.123456789...!4v1234567890`). The map will not render the intended location.
- Phone number `+91 123 456 7890` and email `info@moonwalkinfra.com` are hardcoded in Layout, Modal, and ContactPage. If they ever need to change, you'll be editing three files.
- Social links use `href="#"` (Layout.tsx:225–234). Same with "Privacy Policy" and "Terms of Service" (lines 304–305). All four social icons and both legal links go nowhere.
- All section imagery is hot-linked from `images.unsplash.com`. This is fragile (Unsplash can rate-limit or revoke), and several photos may not be licensable for commercial use. The Hero video is hot-linked from `assets.mixkit.co`.

Fix:
- Replace the Maps `src` with a real embed URL from `https://www.google.com/maps/place/...` → Share → Embed.
- Extract contact info to a `src/data/contact.ts` and import it everywhere.
- Either remove the placeholder social/legal links or wire them to real URLs.
- Self-host images under `public/` (or use a CDN you control) and verify licensing.

### 7. Route definition routes an unknown path silently to Home
File: `src/App.tsx:47`

```tsx
<Route path="/manufacturing" element={<Home />} />
```

This silently shows the homepage for `/manufacturing`. There is also no catch-all route — any other unknown URL (`/about-us`, `/careers`, typos) renders the Navbar and Footer with no body content, which looks broken rather than friendly.

Fix:
- Remove the `/manufacturing` fallback (or make it a real page).
- Add a catch-all `<Route path="*" element={<NotFound />} />` rendering a proper 404 with a link back to home.

### 8. No error boundary
File: `src/App.tsx`

A runtime error in any page (e.g. an undefined project id, a missing image causing a thrown error in a `motion` child) will white-screen the entire site. Production React apps should wrap routes in an error boundary.

Fix: add a top-level error boundary component (React 19 supports `<ErrorBoundary>` via libraries like `react-error-boundary`) and wrap `<Routes>` with it.

### 9. No code splitting — every page ships in the initial bundle
File: `src/App.tsx`

All 8 page components are imported eagerly. The user pays for `ProjectDetail` (with its lightbox state) on the homepage. With `motion` and `lucide-react` already heavy, this adds up.

Fix: lazy-load routes.

```tsx
const About = lazy(() => import('./pages/AboutPage'));
// ...
<Suspense fallback={<PageLoader />}>
  <Routes>...</Routes>
</Suspense>
```

---

## Medium

### 10. Index-as-key in lists
Files: most pages and section components

Examples in `AboutPage.tsx:121`, `AboutPage.tsx:269`, `AboutPage.tsx:324`, `Sections.tsx:783`, etc. Pattern:

```tsx
{values.map((value, i) => (
  <motion.div key={i} ...>
```

Index keys break React reconciliation if the array is ever reordered or filtered (the `Projects` section *does* filter — see point 11). Always prefer a stable id.

Fix: `key={value.title}` (or `value.id` when present). For `PROJECTS` use `key={project.id}` (already done in Sections.tsx:913 — good).

### 11. `Projects` filter uses index keys despite reordering
File: `src/components/Sections.tsx:851–907`

`featuredProjects` is computed by filtering `PROJECTS`, then mapped with `key={project.id}` (correct here). But the filter buttons map with `key={cat}` (string, fine). The bigger issue: the `motion.div` uses `layout` + `AnimatePresence mode="popLayout"` which depends on stable keys to animate exits correctly. The keys are stable, so this works — but if the filter logic ever moves to index-based animation it will break.

Also, `setFilter(cat as any)` defeats the purpose of the `'All' | 'Structural Steel' | 'EPC' | 'PEB'` union type. The category array should be typed as `const categories: Filter[] = ['All', 'Structural Steel', 'EPC', 'PEB']` and the cast can disappear.

### 12. `React.cloneElement(item.icon as React.ReactElement, { size: 32 })` everywhere
Files: `AboutPage.tsx:129`, `Sections.tsx:740`, `Sections.tsx:805`, etc.

This pattern is used 10+ times to inject a `size` prop into a pre-rendered icon JSX element. It works but it's awkward and loses type safety. The intent is to pass icon configuration alongside data.

Fix: store the *component reference*, not a rendered element. Then render with whatever props you want at the call site.

```ts
// data
const values = [
  { title: 'Integrity', desc: '...', Icon: ShieldCheck },
  // ...
];

// render
<value.Icon size={32} />
```

This is faster (no cloneElement traversal), type-safe, and reads better.

### 13. Custom icon components typed as `any`
File: `src/components/Sections.tsx:494, 514, 535, 557`

```tsx
const OperaHouse = ({ size = 24, ...props }: any) => (
```

Define a shared `IconProps` type and use it for the custom monument icons so consumers get autocomplete.

```ts
type IconProps = React.SVGAttributes<SVGSVGElement> & { size?: number };
const OperaHouse: React.FC<IconProps> = ({ size = 24, ...props }) => (...)
```

### 14. Active link logic duplicates React Router's `NavLink`
File: `src/components/Layout.tsx:51, 88–94, 161–163`

You wrote `isActive(path) = location.pathname === path` and manually toggle classes. `react-router-dom` already ships `<NavLink>` which gives you `isActive` via a className callback and handles edge cases (trailing slashes, sub-routes).

Fix:
```tsx
<NavLink
  to={link.href}
  className={({ isActive }) =>
    `... ${isActive ? 'text-primary' : 'text-slate-600 hover:text-primary'}`
  }
>
```

### 15. Scroll-to-top uses synchronous `useEffect`, causes flicker
File: `src/App.tsx:14–29`

`useEffect` fires after the browser has painted, so the user briefly sees the new page scrolled to its previous position. Using `useLayoutEffect` for the `scrollTo(0,0)` branch eliminates the flash.

### 16. The `process.env.DISABLE_HMR` check is read at server start, not per-build
File: `vite.config.ts:21`

```ts
hmr: process.env.DISABLE_HMR !== 'true',
```

This is fine for local dev but the comment ("AI Studio") suggests this was scaffolded for a different deployment. Document it or remove it.

### 17. Hero, Footer, and Manufacturing images have no width/height — layout shift
Files: `Sections.tsx` (multiple), `Layout.tsx:212`, all pages

`<img>` tags are missing `width` and `height` attributes, so the browser can't reserve space before the image loads. This produces CLS (Cumulative Layout Shift), one of the Core Web Vitals Google penalizes.

Fix: either set explicit `width`/`height` or wrap in a fixed `aspect-ratio` container and add `loading="lazy"` to below-the-fold images. For the hero video, set `poster=` to a still frame so the page has something to show during the video download.

### 18. Forms have unassociated labels — accessibility and UX issue
Files: `ConsultationModal.tsx:86–104`, `ContactPage.tsx:76–106`

`<label>` and `<input>` are siblings with no `htmlFor`/`id` link. Clicking the label doesn't focus the input. Screen readers can't announce the label correctly.

Fix: add `id` to each input and `htmlFor` to each label. While at it, give the icon-only mobile menu toggle and modal close button `aria-label`s.

### 19. `iframe` missing `title` attribute
Files: `Layout.tsx:286`, `ContactPage.tsx:225`

WCAG requires a `title` on iframes. Add `title="Office location map"` to both.

### 20. Typos in data
File: `src/components/Sections.tsx`

- Project 23 description: "Large-scale PEB **developement**" → "development"
- Multiple "Aircraft **Hangers**" should be "Hangars" (a hanger holds clothes; a hangar holds aircraft) — `Sections.tsx:465`, `Sections.tsx:1039`
- Project 14 gallery has an image URL ending `...47eaf33a97b4?...` that doesn't match the others. Looks like a stray edit.
- "Focussed approach" — British spelling, fine if intentional, but inconsistent with the rest of the copy which is US English.

### 21. Indian number formatting inconsistency
Files: `Sections.tsx:87, 312, 366, 393, 447, 487, 1017`

You use `'3,15,000'` (Indian lakh format) in most places but `'1,10,000'` and `'1,50,000'` are also Indian-style — that's consistent. However "45,000 sq. ft." mixes Indian and Western formatting. Pick one convention site-wide. If the audience is Indian, use lakh format throughout; if global, use western (`110,000`).

---

## Low / Polish

### 22. `package.json` name is `react-example`
This is the scaffolded default. Rename to something like `moonwalk-infra-website`.

### 23. `README.md` is the AI Studio template, not project documentation
File: `README.md`

The README still says "Run and deploy your AI Studio app" and links to ai.studio. It mentions `GEMINI_API_KEY` which the app doesn't use. Rewrite for the actual project: setup, scripts, deployment, brand guidelines, where to edit copy/data.

### 24. No linting beyond `tsc --noEmit`
File: `package.json:11`

The `lint` script only type-checks. Add ESLint with the `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y` configs to catch issues like missing keys, missing alt text, and a11y problems automatically. Add Prettier for consistent formatting.

### 25. No tests
There are no `*.test.tsx` files and no test runner configured. For a marketing site this is defensible, but the routing logic (ScrollToTop, ProjectDetail param parsing) and the filter logic in Projects would benefit from a couple of Vitest tests.

### 26. `tsconfig.json` has `"allowJs": true` but no `.js` files exist
Either add JS files or drop the option for stricter type discipline.

### 27. Repetitive Tailwind utility strings could be component classes
Patterns like `"text-[11px] font-bold uppercase tracking-[0.4em] text-primary"` (eyebrow label), `"text-3xl md:text-5xl font-display font-bold text-slate-900 tracking-tight"` (h2), `"rounded-[4rem] bg-slate-50 border border-slate-100"` (card), and `"bg-primary text-white px-16 py-8 rounded-2xl font-bold text-sm hover:shadow-2xl hover:shadow-primary/40 transition-all uppercase tracking-[0.3em]"` (CTA button) recur 20+ times each across files. Two practical approaches:

- Tailwind 4 `@theme` already defines colors/fonts — extend it with `@utility` definitions for `.btn-cta`, `.eyebrow`, `.h2-display`, `.card-soft`.
- Or extract small React components: `<Eyebrow>Our Legacy</Eyebrow>`, `<SectionHeading>...</SectionHeading>`, `<PrimaryButton>...</PrimaryButton>`. This pays for itself the first time you tweak design system values.

### 28. Animation `delay: i * 0.1` on long lists creates excessive stagger
Files: multiple

For a 6-item grid that's a 600ms total stagger; for the timeline (5 items) and clientele (likely 8+) it gets long. Consider capping with `Math.min(i * 0.08, 0.3)` or using `staggerChildren` on a parent.

### 29. `<button onClick={() => setFilter(cat as any)}>` creates a new function on every render
File: `Sections.tsx:893`

For a 4-button list this doesn't matter performance-wise, but inline arrows do prevent memoization. Same pattern is fine throughout; only worth refactoring if you wrap a child in `React.memo`.

### 30. Scroll selector hack for hash links
File: `src/App.tsx:18–22`

```tsx
const element = document.getElementById(hash.substring(1));
```

This works only if the target element has already mounted by the time the effect fires. On a fresh navigation to `/about#infrastructure` the target may not exist yet. A retry with `requestAnimationFrame` or `setTimeout` would make this more robust:

```tsx
useEffect(() => {
  if (hash) {
    requestAnimationFrame(() => {
      document.getElementById(hash.substring(1))?.scrollIntoView({ behavior: 'smooth' });
    });
  } else {
    window.scrollTo(0, 0);
  }
}, [pathname, hash]);
```

---

## Quick wins (do these first)

1. Turn on `"strict": true` in `tsconfig.json` and fix the resulting errors. Touches almost every file but the deltas are small.
2. Delete the `define: { 'process.env.GEMINI_API_KEY': ... }` block in `vite.config.ts`.
3. Uninstall unused deps: `@google/genai`, `express`, `@types/express`, `tsx`, `dotenv`, `recharts`. Move `vite` to devDependencies only.
4. Extract `PROJECTS`, `CAPABILITIES`, `STATS` from `Sections.tsx` into `src/data/`. This alone shrinks the file by ~450 lines.
5. Add a real 404 route and remove the `/manufacturing` → Home shim.
6. Wire the two forms to a real submit handler (or display an "email us at ..." card until the backend exists).
7. Replace `key={i}` with stable keys in all `.map(...)` calls.
8. Replace `React.cloneElement(icon, {...})` with the "store component reference" pattern.
9. Fix the Maps iframe URLs and add `title` attributes.
10. Rename `package.json` and rewrite `README.md` for the project.

## Longer-term refactors

- Split `Sections.tsx` into `src/components/sections/*.tsx`.
- Lazy-load routes with `React.lazy` + `Suspense`.
- Add an ErrorBoundary at the route level.
- Migrate hot-linked Unsplash images and the Mixkit video to assets you control (or a licensed CDN).
- Add ESLint (with `jsx-a11y`), Prettier, and a few Vitest tests for routing/filter logic.
- Decide on an i18n strategy if the global-operations expansion is real.
