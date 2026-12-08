# Acme (Calque demo site)

Design (7 Dec 2026, after Antoine's landscape reference): dark, under photographs. The hero is a dusk landscape (`public/img/land/hero.webp`, generated in Figma, also behind the closing block); features are large ruled cards with a misty photograph and Acme's product laid over it as glass panels (HTML, not images), plus a black-and-white photo card. Newsreader (a local variable font in `app/fonts/`, OFL, so the lockfile stays as it is) for headlines and big numbers, Instrument Sans for text, JetBrains Mono for amounts; white pill buttons (`.btn`, `.btn.dark` on cards, `.btn.glassy` over photographs); periwinkle (`--accent`) for what Acme sends, mint (`--paid`) for what got paid, amber (`--late`) for late. No animation. Product fragments are HTML, except the dashboard shot (generated from an HTML mock, kept heavy on purpose).

Content (3 Dec 2026): blog posts and changelog entries are Markdown files, edited in Calque's CMS (the demo of that
feature): `content/blog/<slug>.md` and `content/changelog/<yyyy-mm-name>.md`, fields in front matter, the text as the body,
read at build time by `lib/content.ts` (a small front matter reader, no dependency added: the lockfile stays as it is).
Each post's cover is found by its slug, `public/blog/covers/<slug>.svg` (declared as a media folder in Calque, so it can be
replaced there); `node scripts/covers.mjs` draws the missing ones (`--all` redraws every one). Features stay in code.

This is the demo site that Calque scans for its public demo at https://getcalque.com/demo. Acme is a fictional
invoicing app. **Its flaws are on purpose**: each one shows a Calque check. Do not fix them unless the change is meant
to update the demo, and keep this list in step.

| Flaw | Where | Calque finding |
|---|---|---|
| Grey text too light | `--muted` in `app/globals.css` | contrast, grouped at the token |
| Pro is $12 on the home page, $14 on /pricing | `app/page.tsx` | price-mismatch |
| 7-day trial on the home page, 14 days elsewhere | `app/page.tsx` | trial-mismatch |
| Sitemap lists two deleted posts | `app/sitemap.ts` | sitemap-404 |
| /careers is noindex but in the sitemap | `app/careers/page.tsx` | sitemap noindex |
| Three primary button variants | `.btn`, `/contact`, `/about` | button drift |
| Half-pixel text sizes | `app/globals.css` | type scale |
| Hard-coded accent (#8f8dff) next to the token (--accent #8e8cff) | `app/components.tsx` | palette, no token |
| Heavy, oversized dashboard image ("Your whole month at a glance", 2400 px, ~870 KB) | `public/img/hero.png` | oversized / heavy image |
| Image without alt | `app/about/page.tsx` | accessibility |
| Link to /docs, which does not exist | footer | broken link |
| /plans → /pricing-2024 → /pricing | `next.config.ts` | redirect chain |
| No share image on /changelog, long description on /about | page metadata | sharing / SEO |
| Team is $29 on the home page, $24 on /pricing (since the second deploy) | `app/pricing/page.tsx` | price-mismatch, new in Changes |
| GPTBot may not read /blog/ | `app/robots.ts` | ai-partial (agent readiness) |
| Pages answer HTML when an agent asks for Markdown (`Accept: text/markdown`) | no content negotiation | markdown-agents (agent readiness, about 16 points) |
| postcss 8.4.31 (installed by Next.js) has a published vulnerability | `package-lock.json` | dep-vulnerable (OSV.dev); keep the lockfile as it is |

Deploys: Vercel project `calque-demo` (team Unmake). Calque scans production after each deploy and reviews the
`staging` branch.
