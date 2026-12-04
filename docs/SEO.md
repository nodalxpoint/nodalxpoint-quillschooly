# SEO, AEO and GEO

How the QuillSchool website is set up for search engines (SEO), answer engines such as Google's AI answers and featured snippets (AEO), and generative AI assistants such as ChatGPT, Claude and Perplexity (GEO). Rules are summarised in [CLAUDE.md](../CLAUDE.md) section 5.

## What is in place

| Area | Where | What it does |
|---|---|---|
| Page metadata | `src/lib/seo.js` `pageMeta()` | Each page gets a title, description and canonical, plus its own og:title, og:url, og:image and twitter tags |
| Site defaults | `src/app/layout.js` `metadata` | Title template `%s \| QuillSchool`, keywords, author/publisher NodalXpoint, robots `max-image-preview: large` |
| Share image | `src/app/opengraph-image.js` | 1200×630 generated PNG. `pageMeta()` links it explicitly, because a page that sets openGraph loses the inherited file |
| Structured data | `layout.js` `@graph` | Organization (NodalXpoint, `https://nodalxpoint.com/#organization`), WebSite, SoftwareApplication (featureList, 3 offers in INR) |
| | `components/home/Faq.js` | FAQPage on home, pricing and the FAQs page |
| | `components/ui/PageHero.js` | BreadcrumbList on inner pages (crumbs without a link are skipped) |
| | `app/about/page.js` | AboutPage, pointing at the software and the organisation by `@id` |
| Sitemap | `src/app/sitemap.js` | Every route, with priority and changeFrequency |
| Robots | `src/app/robots.js` | Everything allowed; AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended and others) allowed by name |
| AI summary | `src/app/llms.txt/route.js` | `/llms.txt`: product summary, facts, modules, pricing, roles, all FAQs, page links, contact. Generated from `site.js` |
| Answer-first content | `/about`, `FAQS` in `site.js` | One-sentence definitions ("QuillSchool is …", "Who makes QuillSchool?"), facts in lists and tables |

## Adding a page (checklist)

1. Export `metadata = pageMeta({ title, description, path })`. The title should be at most 60 characters before " | QuillSchool", and the description 120–160 characters.
2. Use `PageHero` with `crumbs`, which gives one h1 and the breadcrumb JSON-LD.
3. Add the route to `src/app/sitemap.js` and to the "Pages" list in `src/app/llms.txt/route.js`.
4. Link to it from the nav, footer or a related page, so it is not an orphan.
5. Run the health check (below) and add an entry to `docs/CHANGELOG.md`.

## Health check

```bash
npm run build
npx next start -p 3201
python scripts/health.py
```

It checks every page for:
- status 200 and one h1;
- title length 30–70 and description length 110–165;
- canonical equal to og:url, and og:title equal to the title;
- og:image and twitter tags present;
- images with alt text;
- JSON-LD that parses;
- the WhatsApp number `918430864255`.

It also checks:
- that every internal link returns 200;
- robots, sitemap, llms.txt, the OG image and the icon;
- that an unknown URL returns 404.

**Last run (2026-12-05):** all 16 pages OK, and all 24 internal links OK. The Privacy title ("Privacy Policy", 28 characters) is short on purpose.

## After launch

- Submit `https://quillschool.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- Test the structured data with Google's Rich Results Test (FAQ and breadcrumbs) and the Schema.org validator.
- When nodalxpoint.com links to quillschool.com, that link strengthens the company–product relationship. Ask the NodalXpoint site to link to QuillSchool.
- Do not add analytics without first updating the Privacy Policy (see CLAUDE.md).
