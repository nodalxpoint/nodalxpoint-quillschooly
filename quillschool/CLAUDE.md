@AGENTS.md

# QuillSchool marketing website

Public marketing site for **QuillSchool**, a school ERP (school management system) for Indian schools.
Product of **NodalXpoint Private Limited**. Goal of the site: explain the product, show pricing, and get
schools to **book a demo** (primary conversion) or call/WhatsApp.

The ERP app itself is NOT in this repo. It lives at `https://quillschool.com/login`; we only link to it.

Source of truth for product facts: `QuillSchool Brochure.pdf` (13 pages, summarised below).
Visual reference for the hero layout: the "Manage Your School Smarter, Together" mockup (layout only; colours come from the brochure).

---

## 1. Stack and commands

- Next.js **16.5** App Router, Turbopack, React 19.2. **Plain JavaScript** (`.js`), not TypeScript. `tsconfig.json` exists only for the `@/*` path alias and type checking during build.
- Source lives in `src/` (`src/app`, `src/components`, `src/data`). Alias `@/*` -> `src/*`.
- Styling: one global stylesheet, `src/app/globals.css`, plain CSS with custom properties. No Tailwind, no CSS-in-JS.
- Animation: **GSAP** + ScrollTrigger only (already installed). No other animation libraries.
- Fonts: `next/font/google`, Plus Jakarta Sans (display) and Inter (body).
- Config: `next.config.mjs` is the only config file.
- Commands:
  - `npm run dev` - dev server on :3000
  - `npm run build` - production build. **Must pass after every phase.**
  - `npm start` - serve the build (used for route smoke tests)
- `next lint` no longer exists in Next 16 and ESLint is not installed. Do not add lint scripts without asking.

### Next.js 16 rules (read `node_modules/next/dist/docs/` before using an API you are unsure of)
- `params` / `searchParams` are **Promises**: `const { slug } = await params`.
- Metadata via `export const metadata` / `generateMetadata`; robots, sitemap, icons, OG images via file conventions in `src/app`.
- Server Components by default. Add `"use client"` only for state, effects, event handlers, GSAP.
- `middleware` is renamed `proxy`. We do not need either.

## 2. Product facts (do not invent beyond these)

**Tagline:** One Platform. Complete School Management.
**Description:** A centralised digital platform to manage students, teachers, academics, attendance, examinations, fees, communication and school operations, all from one place.

**15 modules:** Dashboard, Students, Faculty, Classes, Sessions, Attendance, Timetable, Exams, Fee Collection, Reports, Notice Board, UDISE+, Users & Roles, Remarks, Configuration.

| Area | Confirmed capabilities |
|---|---|
| Dashboard | Active students, faculty members, total notices, attendance rate; weekly institutional attendance chart; Operational Launchpad shortcuts: Add New Student, Add Faculty, Exam Marks, Assign Class Teacher |
| Sessions / Classes / Subjects | New sessions stay inactive until activated; teachers then promote students to the next class. Add/view/edit classes (standards). Subjects with title + unique course code |
| Students | Add student: first/last name, gender, DOB, admission date, roll number, class, section, target academic session. Parent linkage: create new parent or link existing. Directory filter by name, session, class, section; view/edit/delete |
| UDISE+ | Records with PEN, academic session, status (Filed / Pending); search a student then add; update any time |
| Faculty | Register: name, official email, employee code, highest qualification, joining date. Class teacher assignment by session/class/section, linked to active session, removable. Subjects add/edit/delete |
| Attendance | View, take or change by session, class, section, date. Fetch students, mark Present/Absent |
| Remarks | Category, severity, observation, **parent-view toggle** |
| Timetable | Day, period, subject, teacher, start/end time, room or lab. Daily and weekly view |
| Exams | 1 Exam term (session, name, start/end; one active exam at a time) -> 2 Subject paper (class, subject, exam date checked against exam period, max + passing marks) -> 3 Examination teacher (by session/class/section/subject/exam; role conduct or evaluate) -> 4 Marks (filter, enter, update) |
| Fees | Collect fees per class/section; record payment (mode, reference no., remarks); waive fee or remove fine with reason; apply discount; send reminder; pay in advance (3 months, 6 months, all remaining); invoice for every transaction. Fee structure: tuition, admission, facility, examination, registration, other; amount + optional due day. Late fee rules per class and session: flat fine per overdue month, grace days. Percentage discounts by fee type with status. Student fee report filters (session, class, section, status, fee type, month), Excel export. Fee history per student and session |
| Reports | Report cards by session/class/section/exam, bulk download. Student directory with gender filter, CSV export |
| Notices | Title, description, audience, publish date, expiry date. Audience: entire school, a specific student or class, one teacher or all teachers. Notice board: recent notices from teachers and admin; class notices |
| Communication | **WhatsApp notifications** (absence alerts when a child is marked absent; message credits). **SMS is used in some cases** - mention it only as a secondary channel ("WhatsApp, and SMS where needed"). Never promise SMS quantities, SMS plans, email campaigns, or a mobile app |
| Backup | Automatic data backup (all plans) |

**Roles (role-based access):**
- **Super Admin** - school owner/management. Full control including user management.
- **School Admin** - principal/office head. Same full access, for day-to-day running.
- **Accountant** - Fee Collection only (fees, late fee rules, fee structure, fee reports, history, discounts).
- **Exam Controller** - Exams only (term setup, subject papers, marks, examination teachers).
- **Teachers** and **Parents** are users of the system (teachers take attendance, enter marks as examination teachers, promote students, publish class notices; parents receive WhatsApp alerts and see parent-view remarks). Describe them only with these facts.

Access matrix: Super Admin + School Admin = all modules. Accountant = Fee Collection. Exam Controller = Exams.

**Pricing (per active student, excl. 18% GST):**

| | Basic | Premium (most popular) | Pro |
|---|---|---|---|
| Per student / month | ₹6 | ₹9 | ₹14 |
| Per student / year | ₹72 | ₹108 | ₹168 |
| All 15 modules | yes | yes | yes |
| WhatsApp absence alerts | - | Free | Free |
| Automatic data backup | yes | yes | yes |
| WhatsApp messages / student / month | - | 5 | 12 |
| Same-day priority support | - | - | yes |
| On-site staff training | - | - | yes |
| Year-end printout of all records | - | - | yes |

Rules: billed once per academic session on the active student count; minimum billing ₹1,500 per school per month; extra WhatsApp messages ₹0.25 each; unused credits do not carry forward.
Worked example: Premium, 400 students = ₹3,600/month and 2,000 WhatsApp messages/month + free absence alerts.

**Contact:** phone +91 84308 64255 (WhatsApp `918430864255`), email lesani@nodalxpoint.com, company site nodalxpoint.com, ERP login quillschool.com/login. Company name is written **NodalXpoint Private Limited** (one word, capital X).

### Content rules
- Language: **English** (Indian English spelling: centralised, organised, enrol). No Hinglish in UI copy.
- Never invent: customer counts, testimonials, school logos, awards, ratings, uptime %, integrations, homework, leave management, transport, library, hostel, payroll, mobile apps, online payment gateways. If a section needs these, leave it out or ask.
- Numbers in UI mocks (1,248 students, 94% etc.) are **sample data**; mark mock screens as illustrative where context could mislead.
- Sample names: Aarav Sharma, Diya Meena, Kabir Singh; teachers Mrs. R. Verma, Mr. A. Khan, Ms. S. Gupta, Mr. Joshi.
- Currency: `₹` with Indian grouping (`toLocaleString("en-IN")`).
- All product data lives in `src/data/site.js`. Components read from it; do not hard-code facts in JSX.

## 3. Design system (brochure-derived, blue)

### Colour tokens (defined in `:root` in `globals.css`; use tokens, never raw hex in components)
| Token | Value | Use |
|---|---|---|
| `--blue` | `#1D4ED8` | Primary: buttons, links, active states, key numbers |
| `--blue-d` | `#1E40AF` | Primary hover/pressed |
| `--blue-l` | `#93B4F8` | Chart bars, accents on dark |
| `--blue-50` | `#EEF3FE` | Chips, soft fills, icon tiles |
| `--navy` | `#0B1B45` | Headings, dark sections, sidebar of mock screens |
| `--navy-2` | `#132A66` | Cards on dark sections |
| `--ink` | `#0B1B45` | Body headings text (same as navy) |
| `--mute` | `#55617A` | Secondary text |
| `--bg-soft` | `#F3F6FD` | Alternate section background |
| `--line` | `#DDE5F4` | Borders, dividers |
| `--ok` / `--ok-bg` | `#15803D` / `#DCFCE7` | Present, Pass, Filed |
| `--warn` / `--warn-bg` | `#B45309` / `#FEF3C7` | Pending, Absent |
| `--wa` | `#25D366` | WhatsApp only |

Contrast: body text on white must be >= 4.5:1 (`--mute` passes). Never put `--blue-l` text on white.

### Typography
- Display: Plus Jakarta Sans 700/800, letter-spacing `-0.02em`, line-height 1.1.
- Body: Inter 400/500/600, line-height 1.6, base 16px.
- Scale: h1 `clamp(2.2rem, 4.6vw, 3.6rem)`, h2 `clamp(1.8rem, 3.4vw, 2.7rem)`, h3 `1.2-1.4rem`, lead `1.1rem`.
- Eyebrow (brochure style): uppercase, `.14em` tracking, 0.8rem, 700, `--blue`, preceded by a 32px line.

### Shape, spacing, depth
- Radius: cards 18px, buttons 12px, chips/pills 999px, mock screens 20px.
- Section padding 5.5rem desktop, 4rem mobile. Container `min(1200px, 92%)`.
- Shadows: soft and blue-tinted, `0 24px 48px -24px rgb(11 27 69 / .25)`.
- Alternate white / `--bg-soft` sections; use **navy** sections for emphasis (portals, exams, why-us, CTA), mirroring the brochure rhythm.

### Components (class names in `globals.css`)
`btn` (`--solid`, `--line`, `--white`, `--lg`), `eyebrow`, `pill`, `chip`, `card`, `ico` (icon tile), `section` (`--soft`, `--navy`), mock screens (`mock`, `app` sidebar + main), `table-mock`, `badge` (`--ok`, `--warn`), `faq`, `cta`.
Icons: inline SVG via `src/components/ui/Icon.js` (24px grid, stroke 1.8). Add new icons there, no icon libraries.
Logo: quill on a rounded blue tile (`Logo` in `src/components/svg/Illustrations.js`).

### Motion
- GSAP reveals via `data-reveal` (+ `data-delay`) and counters via `data-count`, handled in `ScrollFx.js`.
- Pinned portals scroll on desktop only (>900px). Everything must work with JS off and with `prefers-reduced-motion`.

## 4. Information architecture

| Route | Purpose |
|---|---|
| `/` | Home: hero + dashboard mock, module strip, feature highlights + **real dashboard screenshot**, modules, role portals scroll, stats, communication (WhatsApp), how it works, why-us, pricing teaser, About band (NodalXpoint), FAQ, CTA |
| `/features` | All 15 modules in brochure sections; real screenshot for the dashboard section, UI mocks for the rest |
| `/solutions` | Role overview |
| `/solutions/[slug]` | super-admin, school-admin, accountant, exam-controller, teachers, parents |
| `/pricing` | Plans, comparison table, cost calculator, WhatsApp credits, billing notes, pricing FAQs |
| `/resources/how-it-works` | Onboarding steps + why choose |
| `/resources/faqs` | All FAQs (FAQPage JSON-LD) |
| `/contact` | Book a demo form (mailto + WhatsApp), contact details |
| `/about` | What QuillSchool is, who makes it (NodalXpoint), key facts, modules (AboutPage JSON-LD) |
| `/llms.txt` | Plain-text product summary for AI assistants, generated from `site.js` (route handler, force-static) |
| `/privacy` | Privacy Policy (text in `src/data/legal.js`, rendered by `LegalPage`) |
| `/terms` | Terms of Service (same) |
| `not-found` | Custom 404 |

Nav: Home, Features, Solutions (dropdown), Pricing, Resources (dropdown: How it works, FAQs, About us, Contact); CTAs "Login" (text link), "Book a Demo" (solid). Footer bottom: Privacy Policy, Terms of Service.

## 5. Development rules

- Work **phase-wise**. After each phase: `npm run build` must pass, then smoke-test every route (HTTP 200 + key text), then review (copy accuracy vs section 2, responsive at 375 / 768 / 1280, keyboard focus, reduced motion). Record results in `docs/PLAN.md`.
- Keep components small and data-driven. One component per file, PascalCase file names, default export.
- Server Components unless interactivity is needed.
- Accessibility: semantic landmarks, one `h1` per page, labelled form fields, `aria-expanded` on toggles, visible `:focus-visible`, decorative SVG `aria-hidden`, alt text on images, colour contrast AA.
- SEO: every page builds metadata with `pageMeta({ title, description, path })` from `src/lib/seo.js` (title, description, canonical, its own og:title/og:url, twitter). Never set `openGraph` in a page by hand, and never put a page-specific `url` in the layout's openGraph. Titles <= ~60 chars before " | QuillSchool", descriptions 120-160 chars. Sitemap generated from data; add every new route to `sitemap.js` and `llms.txt/route.js`.
- JSON-LD: layout has one `@graph` (Organization = NodalXpoint `@id` nodalxpoint.com/#organization, WebSite, SoftwareApplication with offers); FAQPage (FAQ sections); BreadcrumbList (PageHero; crumbs without a link are left out of the JSON-LD); AboutPage (/about). Reference the org/software by `@id`, do not duplicate them.
- AEO/GEO: answer-first copy (a one-sentence definition before detail), question-style headings where natural, facts in lists/tables, FAQs in `FAQS` (they feed the FAQ pages, JSON-LD and `/llms.txt`). `robots.js` allows AI crawlers by name. Never add facts for SEO that section 2 does not confirm.
- Company mention: QuillSchool is a product of **NodalXpoint Private Limited** (nodalxpoint.com). It appears in the footer, home "About us" band, `/about`, the FAQ "Who makes QuillSchool?", and JSON-LD. Company copy lives in `ABOUT` in `site.js`.
- Screenshots: real product screenshots live in `public/images/` and are registered in `SHOTS` in `site.js` (src, width, height, alt, caption); render them with `<Screenshot id="..." />`. Prefer a real screenshot over a mock wherever one exists; mocks stay only for screens we have no screenshot of, and stay marked "illustrative".
- NodalXpoint brand: the company wordmark is text, `<NxWordmark />` ("nodal" + teal "X" + "point", tokens `--nx` / `--nx-x`, taken from nodalxpoint.com). Use it only where the company is named (footer, About band, /about), never as the QuillSchool logo. In running text write "NodalXpoint Private Limited".
- Legal pages: text lives in `src/data/legal.js`, built only from section 2 facts and how the site really works (no backend, no analytics, no cookies, self-hosted fonts). If you add analytics, cookies, a form backend or a new data use, update the Privacy Policy first and bump `LEGAL_UPDATED` in `site.js`. Never claim encryption type, server location, uptime or certifications unless confirmed.
- Performance: no new heavy deps; images via `next/image`; keep client JS minimal.
- No secrets in code. The contact form uses `mailto:` and WhatsApp deep links; there is no backend.
- Do not commit unless the user asks.
- **Documentation (required for every change):** add a dated entry to `docs/CHANGELOG.md` (what changed, why, files, how it was tested). Update this file when a rule, route, data shape or known issue changes, `docs/SEO.md` for SEO/AEO/GEO changes, and the test log in `docs/PLAN.md` after testing. Tell the user which docs were updated.

## 6. Known issues (do not "fix" again)

- **Hydration warning on `<body>` (e.g. `cz-shortcut-listen="true"`)**: caused by browser extensions (ColorZilla, Grammarly, password managers) adding attributes to `<html>`/`<body>` before React loads. Not a bug in our code. Fixed by `suppressHydrationWarning` on `<html>` and `<body>` in `src/app/layout.js` (it only silences attribute mismatches on those two elements, not their children). Do not remove it. Any hydration error that points *below* `<body>` is a real bug: fix the code (no `Date.now()`, `Math.random()`, `typeof window` branches or locale formatting in render).
- **`NotFoundError: Failed to execute 'removeChild' on 'Node'` (stack shows `section`)**: caused by GSAP ScrollTrigger `pin`, which moves the pinned node into a `div.pin-spacer`. When React later unmounts the page it tries to remove the node from its original parent and crashes. Rule: **never pin a node whose parent React renders directly.** React owns an outer wrapper and GSAP pins the inner element (`PortalsScroll.js`: `div.ps-wrap` > `section#roles`, `pin: root.current.firstElementChild`). Tested with `scripts/navtest.mjs` (headless Edge over CDP: pin, client-navigate away, back) — 0 errors after, crash before.
- WhatsApp: every WhatsApp link must go through `waLink()` in `site.js`, which uses `SITE.wa` = `918430864255` (+91 84308 64255). Never hard-code `wa.me` URLs.

## 7. Open questions for the product team
- Do parents and teachers get their own login screens? (Brochure lists only 4 admin roles.) Copy currently says what they *can do*, not that they have a dedicated app.
- Real QuillSchool logo file (SVG/PNG). The drawn quill logo is still a placeholder.
- More product screenshots (students, attendance, exams, fees, WhatsApp alert on a phone) to replace the remaining mocks. Done so far: admin dashboard (`public/images/quillschool-dashboard.png`, received 2026-12-05).
- Legal review of `/privacy` and `/terms` (written 2026-12-05 from confirmed facts; not yet reviewed by a lawyer). Also confirm: registered office address, a named grievance officer (DPDP Act), refund/cancellation terms, and where data is hosted.
- Is NodalXpoint's own logo file available? The site currently uses a text wordmark matching nodalxpoint.com.

## 8. Served inside the NodalXPoint site at /quillschool

This folder lives in repo `nodalxpoint/nodalxpoint-quillschooly`, whose root is the NodalXPoint website.
The root `npm run build` runs `../scripts/build-quillschool.mjs`, which builds this app with `BASE_PATH=/quillschool` and `STATIC_EXPORT=1` (`output: "export"`, `images.unoptimized`) and copies `out/` to `../public/quillschool`. See `../CLAUDE.md` section 4.

Rules:
- The site must stay fully static (no server actions, API routes, dynamic rendering, request APIs). Metadata routes (`robots`, `sitemap`, `opengraph-image`, `llms.txt`) declare `dynamic = "force-static"`.
- `next/link`, `usePathname` and metadata files handle basePath. `next/image` and `<img>` do not: files from `public/` go through `asset("/images/...")` in `site.js`.
- Canonical / og:url / JSON-LD / sitemap stay on `SITE.url` (quillschool.com). Do not change `metadataBase`.
- Keep `supportsImmutableAssets: false` in the export config: on Vercel, chunks in `_next/static/immutable/` inside `public/` make the deployment fail.
- Without `BASE_PATH` (plain `npm run dev` / `npm run build` in this folder) the site runs at the root, as on quillschool.com.
- Test: from the repo root, `npm run build && npx next start`, then open `/quillschool` and its pages.
