# Changelog

Every change to the website is recorded here, newest first: what changed, why, which files, and how it was tested.
Rules for this file are in [CLAUDE.md](../CLAUDE.md) section 5 ("Documentation").

---

## 2026-12-05 (4): moved into the NodalXPoint repo, static export at /quillschool

- **What:** this app now lives in `quillschool/` of repo `nodalxpoint/nodalxpoint-quillschooly` (history kept with `git mv`). The repo root is the NodalXPoint website. Its build exports this app as static HTML under `/quillschool` and serves it from `public/quillschool`. This replaces the two-Vercel-project setup of entry (3).
- **Why:** the user wants one Vercel project: NodalXPoint at `/`, QuillSchool at `/quillschool`.
- **Files:** `next.config.mjs` (`STATIC_EXPORT`, `turbopack.root`), `src/app/opengraph-image.js`, `sitemap.js`, `robots.js` (`dynamic = "force-static"`, required by static export), `CLAUDE.md` section 8. Root: `scripts/build-quillschool.mjs`, `next.config.ts`, `package.json`.
- **Test:** root `npm run build` passes (23 QuillSchool pages exported, 30 NodalXPoint pages). `next start`: 15 QuillSchool URLs 200 with correct content types, all 30 links and assets on `/quillschool/features` 200, `/quillschool/nope` 404, NodalXPoint pages 200.

## 2026-12-05 (3): site also served at nodalxpoint.com/quillschool (multi-zones)

- **What:** `basePath` now comes from the `BASE_PATH` env var. A second Vercel project built with `BASE_PATH=/quillschool` is proxied by nodalxpoint.com (rewrite in NodalXPoint_UI `next.config.ts`), so the site opens at nodalxpoint.com/quillschool with that URL kept in the address bar. quillschool.com is unchanged (`BASE_PATH` not set).
- **Why:** the user wants nodalxpoint.com/quillschool to show this website.
- **Files:** `next.config.mjs` (basePath + `NEXT_PUBLIC_BASE_PATH`), `src/data/site.js` (`BASE_PATH`, `asset()`; dashboard screenshot `src` uses it, because `next/image` does not add basePath), `CLAUDE.md` section 8.
- **SEO:** canonical, og:url, JSON-LD and sitemap still use quillschool.com in both builds, so the /quillschool copy points search engines to quillschool.com.
- **Test:**
  - `npm run build` passes with and without `BASE_PATH=/quillschool` (23 routes each). Root build keeps `/images/...`; zone build uses `/quillschool/images/...`.
  - Local proxy test: zone on :3101, NodalXPoint_UI on :3100 with `QUILLSCHOOL_ZONE_URL=http://localhost:3101`. Through :3100: `/quillschool`, `/features`, `/pricing`, `/solutions/accountant`, `/resources/faqs`, `/about`, `/contact`, `/privacy`, `/terms`, `/llms.txt`, `icon.svg`, `opengraph-image`, the screenshot and the optimised image all 200; all 13 `_next` JS/CSS files 200; `/quillschool/nope` 404; home `h1` rendered; canonical `https://quillschool.com/features` on /features.
- **Spelling check:** all `src/`, `CLAUDE.md`, `README.md` and `docs/` words reviewed; no mistakes found.

## 2026-12-05 (2): removeChild crash fix, real screenshot, NodalXpoint brand, legal pages, docs

### 1. Fixed: `NotFoundError: Failed to execute 'removeChild' on 'Node'`
- **Symptom:** runtime error (stack shows `section`) when leaving the home page after scrolling past the roles section.
- **Cause:** GSAP ScrollTrigger `pin: true` was on the `<section>` that React renders. Pinning moves that node into a `div.pin-spacer`, so on unmount React tried to remove it from a parent it was no longer in.
- **Fix:** React now owns an outer `div.ps-wrap`; GSAP pins only the inner `section#roles`.
- **Files:** `src/components/home/PortalsScroll.js`
- **Test:** `scripts/navtest.mjs` (headless Edge, desktop 1440px):
  - It pins the section, client-navigates home → pricing / features / about, then goes back.
  - Old code: React crash with a stack trace. New code: 0 errors, and the section is back after navigating back.

### 2. Real product screenshot
- Added `public/images/quillschool-dashboard.png`: the real admin dashboard from a demo school, 1920×892, supplied by the user.
- New `SHOTS` registry in `src/data/site.js`, and a new `src/components/ui/Screenshot.js` component (browser frame, `next/image`).
- **Where it is used:**
  - Home: "This is QuillSchool" block inside Highlights.
  - `/features`: Administration section (replaces the drawn mock).
  - `/solutions/super-admin` and `/solutions/school-admin`: replaces the mock.
  - `/about`.
- Served optimised: about 45 KB at 1200px.

### 3. NodalXpoint brand
- **Wordmark:** `NxWordmark` in `src/components/svg/Illustrations.js`.
  - Reads "nodal" + teal "X" + "point".
  - Colours `--nx` / `--nx-x` in `globals.css`, taken from the nodalxpoint.com screenshot the user supplied.
- **Where it appears:**
  - Footer: "A product of nodalXpoint".
  - Home About band and `/about`: a brand row in the facts card.
- **Company description:** "an IT solutions company", taken from the nodalxpoint.com hero. Added to `ABOUT.company` and to the facts list.

### 4. Privacy Policy and Terms of Service
- **New files:**
  - `src/data/legal.js`: the text.
  - `src/components/ui/LegalPage.js`: the renderer.
  - `src/app/privacy/page.js` and `src/app/terms/page.js`: the routes.
  - `LEGAL_UPDATED` in `site.js`.
- **What the text is based on:**
  - The facts in CLAUDE.md section 2.
  - How the site really works: no backend, no analytics, no cookies, and the form only opens email or WhatsApp.
- **What it covers:**
  - The ERP data a school enters, and role-based access.
  - Automatic backup.
  - WhatsApp, plus SMS where needed.
  - Children's data (the school's consent responsibility).
  - Rights under India's DPDP Act, 2023.
  - Billing rules, WhatsApp credits, acceptable use and liability.
- **Not invented:** encryption type, hosting location, uptime, certifications, refund terms, office address and a grievance officer name. These are listed as open questions in CLAUDE.md section 7.
- **Linked from:** footer bottom, contact form fine print, `sitemap.xml` and `llms.txt`.
- ⚠ Needs a lawyer's review before launch.

### 5. Documentation
- New `docs/CHANGELOG.md` (this file), `docs/SEO.md`, `scripts/health.py` and `scripts/navtest.mjs`.
- `CLAUDE.md` updates:
  - New routes.
  - Rules for screenshots, the brand and legal pages.
  - The documentation rule.
  - The removeChild known issue.
  - Updated open questions.
- `README.md`: docs index.

**Test (production build):**
- Build passes with 23 routes.
- `scripts/health.py`: all 16 pages 200, unique titles, canonical = og:url, og:image and twitter on every page.
- 24 internal links all 200, and `/nope` returns 404.
- Visual check: `/privacy`, `/about`, home screenshot block.

---

## 2026-12-05 (1): Hydration warning, SEO / AEO / GEO, NodalXpoint mentions

- **Hydration warning** (`cz-shortcut-listen="true"` on `<body>`):
  - Comes from the ColorZilla browser extension, not our code.
  - Fixed with `suppressHydrationWarning` on `<html>` and `<body>` in `src/app/layout.js`.
  - Documented in CLAUDE.md section 6.
- **WhatsApp:** confirmed that every link uses `waLink()` → `wa.me/918430864255` on all pages. Added the rule to CLAUDE.md.
- **Per-page metadata:** new helper `src/lib/seo.js` `pageMeta()`, used by every page.
  - Bug fixed: inner pages had no og:image and inherited the home og:url and og:title.
- **JSON-LD:** layout now has one `@graph` with Organization (NodalXpoint), WebSite and SoftwareApplication (featureList, offers). `/about` has AboutPage JSON-LD.
- **Breadcrumb JSON-LD** now skips crumbs without links. Before, Google would flag the "Resources" crumb.
- **Titles and descriptions** trimmed to length. Accountant gets a `seoTitle`; short role descriptions get "Part of QuillSchool school ERP." added.
- **AEO/GEO:**
  - New `/about` page with an answer-first summary.
  - New FAQs "Who makes QuillSchool?" and "Do we need to install anything?".
  - New `src/app/llms.txt/route.js`.
  - `robots.js` names AI crawlers.
  - Sitemap has `changeFrequency`.
- **NodalXpoint mentions:** home About band (`src/components/home/AboutBand.js`), `/about`, footer, nav (Resources > About us), FAQ, JSON-LD and llms.txt.
- **Test:** `next build`, plus a health check of all pages (titles, descriptions, canonical, OG, JSON-LD, links).

---

## 2026-12-04: Website built (phases 0–6)

- **CLAUDE.md** created: product facts from the brochure, the blue design system and the rules.
- **Audit and plan:** `docs/PLAN.md`.
- **Cleanup:**
  - Removed `next.config.ts`, `eslint.config.mjs` and the unused `Portals.js`.
  - Moved the app to `src/`.
  - Corrected the company name to "NodalXpoint".
- **Design system:** `src/app/globals.css`, using blue `#1D4ED8`, navy `#0B1B45`, Plus Jakarta Sans and Inter.
- **Data:** every fact lives in `src/data/site.js`.
- **Pages built:**
  - Home.
  - `/features`: 9 sections.
  - `/solutions` and 6 role pages.
  - `/pricing`: calculator, comparison table, WhatsApp credits.
  - `/resources/how-it-works` and `/resources/faqs`.
  - `/contact`: mailto and WhatsApp form.
  - The 404 page, the OG image, the icon, the sitemap and robots.txt.
- **Test:**
  - Build passes and all routes return 200.
  - No Hinglish in the UI.
  - Prices checked against the brochure.
  - Desktop and mobile screenshots reviewed.
  - 6 review fixes, listed in `docs/PLAN.md`.
