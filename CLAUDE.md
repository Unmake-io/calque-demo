# Acme (Calque demo site)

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
| Hard-coded accent next to the token | `app/components.tsx` | palette, no token |
| Heavy, oversized hero image | `public/img/hero.png` | oversized / heavy image |
| Image without alt | `app/about/page.tsx` | accessibility |
| Link to /docs, which does not exist | footer | broken link |
| /plans → /pricing-2024 → /pricing | `next.config.ts` | redirect chain |
| No share image on /changelog, long description on /about | page metadata | sharing / SEO |
| Team is $29 on the home page, $24 on /pricing (since the second deploy) | `app/pricing/page.tsx` | price-mismatch, new in Changes |

Deploys: Vercel project `calque-demo` (team Unmake). Calque scans production after each deploy and reviews the
`staging` branch.
