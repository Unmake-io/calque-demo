import type { MetadataRoute } from 'next';
const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://acme-demo.getcalque.com';
// Flaw on purpose (Calque demo, agent readiness): GPTBot may not read the blog, so ChatGPT never learns from it.
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: '*', allow: '/' }, { userAgent: 'GPTBot', allow: '/', disallow: '/blog/' }], sitemap: base + '/sitemap.xml' };
}
