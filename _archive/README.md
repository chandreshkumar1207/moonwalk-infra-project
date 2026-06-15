# _archive/images

Project photo folders moved out of `public/images/` during the 2026-06 site cleanup
because no entry in the `PROJECTS` data array referenced them.

These appear to be real Moonwalk projects with imperfect/partial photo sets. If any
of these should be re-added to the website portfolio:

1. Move the folder back: `mv _archive/images/<folder-name> public/images/`
2. Add a matching entry to `PROJECTS` in `src/components/Sections.tsx`

Archived folders:
- 60m-store-shed — PEB store shed
- 120m-store-shed — PEB store shed
- ace-site — EPC site
- avon-project — PEB
- bansal-trading — Structural steel
- bihar-projects — Likely the Bihar State Warehousing rollout (50 lakh sq ft across 20+ districts per deck)
- deven-textile — Structural steel
- gs-pharma — Structural steel
- kanpur-metro — Likely a UPMRC metro project
- llr-metro-station — Metro station
- llrh-metro — Metro work
- rlm-site — EPC

These are excluded from the production build by virtue of being outside `public/`.
