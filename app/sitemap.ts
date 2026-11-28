import type { MetadataRoute } from 'next';
import { posts, features } from '@/lib/content';

const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://acme-demo.getcalque.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/pricing', '/features', '/blog', '/about', '/contact', '/careers', '/changelog', '/legal/privacy', '/legal/terms', '/integrations',
    ...features.map((f) => `/features/${f.slug}`), ...posts.map((p) => `/blog/${p.slug}`),
    // Flaw on purpose: two posts deleted months ago are still listed.
    '/blog/invoice-templates-2024', '/blog/best-invoicing-apps-2024'];
  return paths.map((p) => ({ url: base + p }));
}
