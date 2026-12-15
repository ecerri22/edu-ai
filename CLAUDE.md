# EDU AI project website

Website for **EDU AI**, an EU-funded (Erasmus+) project on artificial intelligence in vocational education and training (VET). The developer builds, hosts and maintains the site alone for 7–8 years, so keep it simple, static and low-maintenance.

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

Logos are in `design-reference/assets/` (tree mark and wordmark, colour and white). Move them to `src/assets/brand/`.

## Pages
Home, About the project, Research methodology, Activities, Capacity building, Results, Partners, Press (news), Contact. Plus Privacy policy (/privacy, text in `src/content/legal/privacy.md`). No cookie policy: the site sets no cookies.

Every page: shared Header (logo, main nav, EU emblem) and Footer (contact email and coordinator address, EU emblem, mandatory EU disclaimer, copyright with project number).

Mandatory EU disclaimer text (keep on every page):
"Funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or [granting authority]. Neither the European Union nor the granting authority can be held responsible for them."

## Content model (src/content)
- `news/` – Markdown: title, date, category, image, summary. Used on Home and Press.
- `results/` – Markdown: title, workPackage, type, available (date), file (PDF path), cover image, summary.
- `partners.json` – name, country, type, logo, website, description, role, isCoordinator.
- `workPackages.json` – id (WP1–WP5), short name, title, months, lead, description, activities[], output.
- `project.json` – programme, project number, duration, start/end, coordinator, countries, target groups, EU grant, contact (email, coordinator organisation, address).
- Homepage hero slides come from a small `slides.json` (kicker, title, text, cta label, link).

Placeholder text in [square brackets] stays until the client sends real content.

## Interactivity (vanilla JS, small)
- Homepage hero slider: previous/next buttons, "1 / 3" counter with `aria-live`.
- Work package tabs on the homepage: real `role="tablist"` / `tab` / `tabpanel` with keyboard arrows.
- Results page: filter by work package.

## Conventions
- Semantic HTML, real buttons and links, labels on all form fields.
- Text contrast at least 4.5:1.
- Must work down to 360px wide.
- English first. Structure i18n so other languages can be added later.
