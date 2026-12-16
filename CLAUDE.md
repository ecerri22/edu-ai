# EDUAI-Global project website

Website for **EDUAI-Global** (Empowering Digital Universities through AI Ethics in Cross-Regional Education Systems), an Erasmus+ Capacity Building in Higher Education (CBHE) project on ethical AI in **higher education (universities)**, not vocational education. It runs for **24 months** with **9 partners in 4 countries** (Nigeria, Albania, Spain, Italy), coordinated by the University of Nigeria, Nsukka, and is organised in **6 work packages** (WP1–WP6). Granting authority: EACEA. The developer builds, hosts and maintains the site alone for 7–8 years, so keep it simple, static and low-maintenance.

Naming: write "EDUAI-Global" in text and page titles. The logo reads "EDU AI" and stays as it is.

Source of the real content: `EDUAI-Global-content.md` (from the approved application form). Items marked OPEN there are still [placeholders] on the site.

## Stack and hosting
- Astro (static output), no CMS, no database.
- Hosting: Cloudflare Pages, deployed on every push to `main`.
- Content lives in the repo as Markdown/JSON (Astro content collections).
- Contact by email only (mailto link); no forms, no cookies, no tracking. The site makes no external requests (GDPR).
- Images through `astro:assets` so they are optimised at build time.
- Plain CSS with custom properties (no Tailwind needed). One global stylesheet plus component-scoped styles.

## Design
The approved design is `design-reference/homepage-v4.html` (open it in a browser). Match it closely. Every other page follows the same system.

Tokens:
- Fonts: "Red Hat Display" (headings, 700/800) and "Red Hat Text" (body, 400/500/600), self-hosted with @fontsource (never load fonts from Google).
- Colours: ink `#16154A` (text), indigo `#2E3192` (primary, footer, buttons), deep sky `#00669A` (links, impact band), sky `#0088CC` (focus ring, accents), pale sky `#E5F3FA` (section background), muted text `#3E4366` / `#4C5170`, borders `#E2E8F0`.
- Max content width 1320px, side padding 40px (smaller on mobile).
- Radii: 20px large photos/panels, 16px cards, 999px pill buttons.
- Visible focus outline (3px `#0088CC`). Respect `prefers-reduced-motion`.
- Grey `data-picture-slot` boxes in the reference are where real photos go.

Logo: there is no final project logo yet. The tree mark is NOT the project logo and must not be used anywhere. Until the real logo arrives, `src/components/Logo.astro` renders a temporary text logo, "EDUAI-Global" in Red Hat Display bold (indigo in the header, white in the footer); swap the real logo in there only. The favicon (`public/favicon.svg` / `favicon.ico`) is a temporary white "E" on indigo.

## Pages
Home, About the project, Research methodology, Activities, Capacity building, Results, Partners, Press (news), Contact. Plus Privacy policy (/privacy, text in `src/content/legal/privacy.md`). No cookie policy: the site sets no cookies.

Every page: shared Header (logo, main nav, EU emblem) and Footer (contact email and coordinator address, EU emblem, mandatory EU disclaimer, copyright with project number).

Mandatory EU disclaimer text (keep on every page):
"Funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or [granting authority]. Neither the European Union nor the granting authority can be held responsible for them."

## Content model (src/content)
- `news/` – Markdown: title, date, category, image, summary. Used on Home and Press. Empty for now (`.gitkeep` keeps the folder): Home hides its news section, Press shows "The first news … will appear here soon."
- `results/` – Markdown, public deliverables only (11): title, workPackage, type, format, dueMonth (M1 = start month), available (real publication date, optional), file (PDF path), cover image, summary, featured (shown on Home). Due dates show as "Month X" until `project.json` has a real start date, then as calendar months (`src/lib/results.ts`).
- `events.json` – planned events (id = code, e.g. E1.1): title, workPackage, host, place, days, participants, date, status (planned/completed). Shown on the Activities page.
- `partners.json` – name, country, type, logo (file in `src/assets/partners/`, only official logos from the partner's own site), website, description, role, isCoordinator. Shown coordinator first, then in file order.
- `workPackages.json` – id (WP1–WP6), short name, title, months, lead, coLead, status (planned / in-progress / done, shown as a label on the tabs and the Activities page), description, activities[], deliverables[] (title, month; public ones only).
- `project.json` – title, acronym, programme, call, project number, duration, start/end (date or placeholder), coordinator, countries, target groups (+ secondary), EU grant, granting authority, contact (email, coordinator organisation, address).
- Page copy: `home.json`, `about.json`, `methodology-page.json` (4 methodological pillars, research instruments table; `ethics.show` turns the ethics section on), `capacity-page.json` (training topics as a plain list), `activities-page.json`, `results-page.json`, `partners-page.json`, `press-page.json`, `contact-page.json`.
- Homepage hero slides come from a small `slides.json` (kicker, title, text, cta label, link).

Placeholder text in [square brackets] stays until the client sends real content.

## Interactivity (vanilla JS, small)
- Homepage hero slider: previous/next buttons, "1 / 3" counter with `aria-live`.
- Work package tabs on the homepage: real `role="tablist"` / `tab` / `tabpanel` with keyboard arrows.
- Results page: filter by work package (buttons generated from `workPackages.json`).

## Conventions
- Semantic HTML, real buttons and links, labels on all form fields.
- Text contrast at least 4.5:1.
- Must work down to 360px wide.
- English first. Structure i18n so other languages can be added later.
