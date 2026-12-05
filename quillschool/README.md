# QuillSchool website

Marketing website for QuillSchool, the school ERP by NodalXpoint Private Limited.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the build
```

- Next.js 16 (App Router), React 19, plain JavaScript, one global stylesheet, GSAP for motion.
- All product facts (modules, roles, pricing, FAQs) live in `src/data/site.js`.
## Documentation

| File | What it holds |
|---|---|
| [CLAUDE.md](CLAUDE.md) | Project rules, product facts, design system, known issues, open questions |
| [docs/CHANGELOG.md](docs/CHANGELOG.md) | Every change, dated: what, why, files, how it was tested |
| [docs/PLAN.md](docs/PLAN.md) | Site plan, phases and test log |
| [docs/SEO.md](docs/SEO.md) | SEO / AEO / GEO setup and the checklist for new pages |

Test scripts (run against `npx next start -p 3201` after `npm run build`):
- `python scripts/health.py`: SEO and route health check.
- `node scripts/navtest.mjs`: navigation crash test in headless Edge.

## Pages

`/`, `/features`, `/solutions`, `/solutions/[role]`, `/pricing`, `/resources/how-it-works`, `/resources/faqs`, `/about`, `/contact`, `/privacy`, `/terms`, plus `/llms.txt`, `/sitemap.xml` and `/robots.txt`.

The demo form has no backend: it opens the visitor's email app or WhatsApp with the details filled in.
