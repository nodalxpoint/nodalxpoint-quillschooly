# NodalXPoint company website

Marketing website of **NodalXpoint Private Limited**, an IT services company: software development,
QA testing, maintenance, third-party implementation, technology expertise, industries, work and careers.
Repo: **github.com/nodalxpoint/nodalxpoint-quillschooly** (branch `main`), one Vercel project (nodalxpoint-quillschooly.vercel.app), meant for nodalxpoint.com.
Goal: explain the services and get leads through the contact form, phone and brochure download.

The same repo also contains the QuillSchool website (`quillschool/`), served at **/quillschool** (section 4).

---

## 1. Stack and commands

- Next.js **16** App Router (`next dev --webpack`), React 19, **TypeScript**, React Compiler (`reactCompiler: true`).
- Styling: **Tailwind CSS v4** (`@import "tailwindcss"` + `@theme` tokens in `src/app/globals.css`). Helpers: `clsx`, `tailwind-merge`, `class-variance-authority`.
- Motion: `framer-motion` (shared variants in `src/lib/motion.ts`), `lenis` smooth scroll, `react-countup`, `react-intersection-observer`.
- Icons: `react-icons`. Forms: `react-hook-form` + `zod`. Toasts: `sonner`. Email: `@emailjs/browser`.
- Alias `@/*` → `src/*`.
- Commands: `npm run dev` (:3000), `npm run build` (builds QuillSchool first, then this site; **must pass**), `npm start`, `npm run lint` (ESLint 9), `npm run build:quillschool` (only the QuillSchool export).

Next.js 16 rules: `params` / `searchParams` are Promises (`const { slug } = await params`). `middleware` is renamed `proxy`. Read `node_modules/next/dist/docs/` before using an unfamiliar API.

## 2. Project structure

```
src/app/            routes (page.tsx per route, [slug] for detail pages with generateStaticParams)
src/components/
  common/           shared blocks: FAQ, PageHero, ProcessTimeline, FeatureShowcase, SectionBadge
  layout/           Navbar (Desktop/Mobile/MegaMenu/Dropdown/Logo), Footer, ScrollToTop
  sections/<Page>/  sections used by one page (About, Careers, Contact, Hero, Home, Industries,
                    Leadership, Services/{Maintenance,QA-Testing,SoftwareDevelopment,thirdpartyImp}, Technology)
src/data/           all page content (navigation, services, technologies, industries, projects, process, stats, policies...)
src/lib/            motion variants, industriesData
src/types/          TypeScript types for data
src/assets/         images imported by code (project screenshots)
public/             static files: brochure PDF, hero images, Google site-verification file
```

Each page renders `<Navbar />` and `<Footer />` itself (the root layout only sets font and metadata).

## 3. Pages

| Route | Content |
|---|---|
| `/` | Hero, services, process, stats, work, testimonials, CTA |
| `/about`, `/about/our-story`, `/about/leadership`, `/about/policies` | Company, story, team, policies |
| `/services` | Overview, brochure download |
| `/services/software-development[/slug]` | web-app, mobile-app, java, php, python, dotnet, ui-ux |
| `/services/qa-testing[/slug]` | manual-testing, automation-testing, api-testing |
| `/services/maintenance`, `/services/third-party-implementation` | |
| `/technology[/slug]` | clouds, ai-ml, data-science, blockchain, devops |
| `/industries[/slug]` | healthcare, education, ecommerce, finance |
| `/work[/slug]` | khilat, schoolerp, restaurant-ordering |
| `/careers`, `/contact` | Roles; EmailJS contact form |
| `/quillschool/*` | QuillSchool website, static export from `quillschool/` (section 4) |

Navigation lives in `src/data/navigation.ts` (mega menus). Add a new page there and in the footer `COLUMNS`.

## 4. QuillSchool at /quillschool

`quillschool/` is a separate Next.js app (plain JS, its own `package.json`, its own `CLAUDE.md`: read it before editing).
It is built as **static HTML** and served by this app:

1. `npm run build` runs `scripts/build-quillschool.mjs`: `npm ci` in `quillschool/` (on Vercel/CI or when `node_modules` is missing), then `next build` there with `BASE_PATH=/quillschool` and `STATIC_EXPORT=1` (`output: "export"`).
2. The script copies `quillschool/out/` to `public/quillschool/` (generated, git-ignored).
3. `next build` for this site. `next.config.ts` has `afterFiles` rewrites: `/quillschool` → `/quillschool/index.html`, `/quillschool/:path+` → `/quillschool/:path+.html`. Real files (JS, CSS, images, `llms.txt`, `sitemap.xml`) are served before the rewrites.

Rules:
- Never add a route under `src/app/quillschool`; it would clash with the export.
- Link to QuillSchool with `<a href="/quillschool">`, not `next/link` (different app, full page load).
- QuillSchool must stay fully static: no server actions, API routes, dynamic rendering, `cookies()`/`headers()`, or image optimisation. Metadata routes need `export const dynamic = "force-static"`.
- `npm run dev` does not rebuild QuillSchool. Run `npm run build:quillschool` once to see `/quillschool` in dev, or work on it directly: `cd quillschool && npm run dev` (served at the root of :3000 there).
- `tsconfig.json`, ESLint and Tailwind (`@source not`) ignore `quillschool/` and `public/quillschool/`.
- Canonical URLs of QuillSchool pages point to quillschool.com (from its `site.js`).
- `quillschool/next.config.mjs` sets `supportsImmutableAssets: false` for the export. On Vercel the Next.js adapter otherwise writes chunks to `_next/static/immutable/`, and Vercel refuses to deploy that folder from `public/` ("reserved for immutable files generated by a framework"). The build script fails early if that folder appears. Do not remove it.

### Deploying (Vercel)
- One Vercel project, `nodalxpoint-quillschooly`, connected to this repo. Every push to `main` deploys. Framework preset Next.js, default build command (`npm run build`), default install (`npm install`), Root Directory empty, Output Directory default.
- Env vars to set in Vercel (Settings → Environment Variables), needed by the contact form: `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` (same values as local `.env`). Redeploy after adding.
- Domain: Settings → Domains → add `nodalxpoint.com` (and `www`) to this project once it is checked; remove it from the old NodalXPoint_UI project first.
- Check after deploy: `/`, `/services`, `/contact`, `/quillschool`, `/quillschool/features`, `/quillschool/pricing`, `/quillschool/images/quillschool-dashboard.png`, `/nodal-Brochure.pdf`.
- Pushing on this network: use `git -c http.version=HTTP/1.1 push` (HTTP/2 pushes were dropped). Large files (the 25 MB brochure) time out; push them in their own commit.

## 5. Design guidelines

Tokens in `@theme` (`globals.css`); use the Tailwind classes they create (`bg-canvas`, `text-node`, `border-line`...), not raw hex.

| Token | Value | Use |
|---|---|---|
| `canvas` | `#faf9f6` | Page background (warm off-white) |
| `surface` | `#ffffff` | Cards, panels, menus |
| `node` | `#2e3192` | Primary brand indigo: buttons, links, accents |
| `node-soft` | `#4b4fcb` | Hover / secondary emphasis |
| `signal` | `#0e9f6e` | Data points, live figures |
| `body` | `#14171f` | Main text |
| `muted-ink` | `#6b7280` | Secondary text |
| `line` | `#e7e4dd` | Hairline borders |

- Backgrounds: `.node-grid` (dot grid) and `.grid-lines` utilities for hero/section texture.
- Fonts: Geist is loaded in `layout.tsx`. `--font-display` / `--font-body` / `--font-mono` point to Space Grotesk / Inter / JetBrains Mono variables that are **not loaded** yet, so they fall back to the system sans/mono (open issue, section 7).
- Motion: framer-motion with shared variants; `prefers-reduced-motion` turns animations off globally (keep it).
- Light, clean, enterprise look: generous whitespace, rounded cards on `surface`, indigo accents, one `h1` per page.

## 6. Development rules

- Content lives in `src/data/*`; components read from it. Don't hard-code repeated copy in JSX.
- One component per file, PascalCase file names, no spaces or typos in file/folder names. Rename with `git mv`; imports must match the file name's case exactly (Vercel builds on Linux).
- Client components (`"use client"`) only where needed (state, effects, framer-motion).
- Every page exports `metadata` or `generateMetadata` with a unique title and description.
- Images: `next/image`; static imports from `src/assets/` or files in `public/`.
- Secrets: EmailJS keys are `NEXT_PUBLIC_EMAILJS_*` in `.env` (git-ignored) and in Vercel env vars. Never commit `.env`.
- Spelling: English identifiers and UI copy, checked before commit. Code comments in English.
- `npm run build` must pass before a push. Do not commit or push unless asked.

## 7. Open issues

- Fonts: Space Grotesk / Inter / JetBrains Mono referenced in `globals.css` are not loaded (only Geist is).
- No `sitemap.ts` / `robots.ts` for the NodalXPoint pages yet. Layout metadata has no `metadataBase` / Open Graph.
- README is the create-next-app boilerplate.
- `public/nodal-Brochure.pdf` (25 MB) may be missing from the repo if its push timed out; the brochure links then 404.
- `npm ci` reports the root lockfile out of sync (npm nested-dependency issue); `npm install` works and is what Vercel runs.
- `src/components/layout/Footer/Footer.tsx` has a Hinglish code comment about the Contact link.
