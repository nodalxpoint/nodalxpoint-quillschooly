# QuillSchool website - build plan

Rules and facts: see `/CLAUDE.md`. This file tracks phases and test results.

## Audit of the existing project (2026-12-04)

| Finding | Action |
|---|---|
| Site already exists in `src/` (home, pricing, solutions, resources, contact), builds fine | Keep structure, rebuild design and copy |
| Brand colour green/teal; brochure is blue/navy | Switch to blue design system |
| Copy is Hinglish | Rewrite in English |
| `next.config.ts` and `next.config.mjs` both present (mjs wins) | Delete `next.config.ts` |
| `eslint.config.mjs` imports packages that are not installed | Delete (Next 16 has no `next lint`) |
| `src/components/home/Portals.js` unused and broken (`p.title`, missing `PortalIcon`) | Delete |
| Company written "Nodal X Point" | Use "NodalXpoint Private Limited" |
| Solutions list Parent/Teacher portals but not School Admin | Roles: Super Admin, School Admin, Accountant, Exam Controller, Teachers, Parents |
| "Features" nav goes to `/#features` | New `/features` page |
| No 404, no icon, no OG image, no breadcrumbs JSON-LD | Add in Phase 6 |
| README is create-next-app boilerplate | Replace |

## Phases

| # | Phase | Scope | Status |
|---|---|---|---|
| 0 | Foundation | Cleanup above, blue design tokens, base components CSS, data file in English | done |
| 1 | Layout | Navbar (dropdowns, mobile menu, Login + Book a Demo), Footer, Logo, WhatsApp float | done |
| 2 | Home | Hero + dashboard mock, module strip, portals scroll, stats, highlights, WhatsApp section, why-us, pricing teaser, FAQ, CTA | done |
| 3 | Features | `/features` with 8 brochure sections and mocks | done |
| 4 | Solutions | `/solutions` + 6 role pages, access matrix | done |
| 5 | Pricing, Resources, Contact | Plans, table, calculator, how-it-works, FAQs, demo form | done |
| 6 | SEO / a11y / polish | 404, icon, OG image, breadcrumbs JSON-LD, sitemap, README, final review | done |

## Test checklist (run after every phase)
1. `npm run build` passes.
2. `npm start`, then every route returns 200 and contains its `h1`.
3. No Hinglish left in rendered HTML (grep for common words: `karo`, `hai`, `aur`, `ke saath`, `dekho`).
4. Facts match `CLAUDE.md` section 2 (prices, roles, modules).
5. Visual check at 1280 and 390 widths (headless Edge screenshots).
6. Keyboard: tab through nav and form; focus is visible.

## Test log
### 2026-12-04, phases 0-6

Test method: phases were checked on the dev server (routes compile one at a time), then with a full `next build` and `next start` once every page used the new data model. Screenshots came from headless Edge with reduced motion: 1280px desktop, and 390px mobile inside an iframe, because headless Edge cannot make a window narrower than 504px.

| Check | Result |
|---|---|
| `next build` | Pass. 19 static routes, including 6 SSG role pages, `icon.svg`, `opengraph-image`, `sitemap.xml` and `robots.txt` |
| Route smoke test (`next start`) | All 13 pages return 200 with exactly one `h1`. Unknown routes return 404 with the custom page |
| Hinglish check on rendered HTML | 0 matches on every page |
| Pricing facts | ₹6/9/14, ₹72/108/168, ₹1,500 minimum, ₹3,600 = 2,000 messages example, ₹0.25, 18% GST all present. Calculator: 400 × Premium = ₹3,600 |
| Metadata | Unique title and canonical on every page; OG image renders (1200×630); sitemap has 13 URLs |
| Visual, desktop | Home, Features, Pricing, Accountant role page reviewed |
| Visual, mobile 390px | Home and Contact reviewed. No horizontal overflow; burger menu shown |

Fixed during review:
- Hero mini-list wrapped onto 2 rows on desktop.
- Calculator footnote was nearly invisible (selector was too broad).
- "(optional)" hints in the form dropped onto their own line.
- "Built for fees and accounts team" was missing "the".
- Page titles repeated the brand name ("… | QuillSchool | QuillSchool").
- Desktop dropdown closed when clicked with a mouse after hover had opened it.

Not yet tested (needs a real browser):
- Clicking: mobile menu, dropdowns, calculator, form submit through mailto and WhatsApp.
- Keyboard tab order.
- The pinned portals scroll animation while scrolling.

## Update 2026-12-05: hydration fix, SEO / AEO / GEO, NodalXpoint

- Hydration warning (`cz-shortcut-listen` on `<body>`, from the ColorZilla extension): `suppressHydrationWarning` on `<html>`/`<body>`. Documented in CLAUDE.md section 6.
- WhatsApp: every link goes through `waLink()` -> wa.me/918430864255 (verified on all 14 pages).
- SEO: `src/lib/seo.js` `pageMeta()` gives every page its own og:title, og:url, twitter tags and og:image (before this, inner pages had no og:image and inherited the home og:url). Titles and descriptions trimmed to length. Breadcrumb JSON-LD skips crumbs without links.
- JSON-LD `@graph`: Organization (NodalXpoint), WebSite, SoftwareApplication (featureList, offers). AboutPage on /about.
- AEO/GEO: `/about` (answer-first summary + facts), FAQs "Who makes QuillSchool?" and "Do we need to install anything?", `/llms.txt` generated from site.js, robots.txt names AI crawlers, sitemap has changeFrequency.
- NodalXpoint mentions: home "About us" band, /about, footer, FAQ, JSON-LD, llms.txt, nav (Resources > About us).
- Health check (production build): 14 pages 200, one h1 each, titles 30-65 chars and unique, descriptions 120-165, canonical = og:url, og:image + twitter on all, JSON-LD parses, 22 internal links all 200, robots/sitemap/llms.txt/OG image 200, /nope 404.

## Update 2026-12-05 (2): removeChild fix, screenshot, legal pages

- `removeChild` crash on leaving home: fixed in `PortalsScroll.js` (wrapper div owned by React, GSAP pins the inner section). `scripts/navtest.mjs`: crash with the old code, 0 errors with the new code (home → pricing / features / about and back, section pinned first).
- Real dashboard screenshot on home, /features, super-admin and school-admin pages, and /about.
- `/privacy` and `/terms` added. Build passes with 23 routes; `scripts/health.py` finds all 16 pages OK and 24 internal links OK.
- Details: [CHANGELOG.md](CHANGELOG.md).

## Update 2026-12-05 (3): nodalxpoint.com/quillschool

- `BASE_PATH` env sets `basePath`; second Vercel project with `BASE_PATH=/quillschool` is proxied by nodalxpoint.com. See CLAUDE.md section 8.
- Builds pass with and without `BASE_PATH`. Proxy test through NodalXPoint_UI: 15 URLs 200, 13 `_next` assets 200, unknown route 404, canonical stays on quillschool.com. Details: [CHANGELOG.md](CHANGELOG.md).
- Not yet tested: the real Vercel deployment (needs the zone project and `QUILLSCHOOL_ZONE_URL` set by the user).
