// Draws each blog post's cover (public/blog/covers/<slug>.svg) from its slug: rows of a ledger in Acme's colours,
// periwinkle for sent, mint for paid, amber for late. Run `node scripts/covers.mjs`; a cover replaced from Calque's
// CMS is kept (only missing covers are drawn, unless --all).
import { readdirSync, existsSync, writeFileSync } from 'node:fs';

const all = process.argv.includes('--all');
const C = { bg: '#0e1013', row: '#13161a', line: 'rgba(255,255,255,0.08)', sent: '#8e8cff', paid: '#5be3a1', late: '#f2b84b', dim: '#2a2e35' };
const seed = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; };

function cover(slug) {
  const r = seed(slug);
  const rows = 6, top = 100, h = 56, gap = 18, left = 120, width = 960;
  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="${C.bg}"/>`;
  out += `<rect x="${left}" y="52" width="${90 + Math.round(r() * 60)}" height="14" rx="7" fill="${C.dim}"/>`;
  for (let i = 0; i < rows; i++) {
    const y = top + i * (h + gap);
    const state = r(); const col = state < 0.45 ? C.paid : state < 0.8 ? C.sent : C.late;
    const amount = 120 + Math.round(r() * 160), name = 180 + Math.round(r() * 260);
    out += `<rect x="${left}" y="${y}" width="${width}" height="${h}" rx="14" fill="${C.row}" stroke="${C.line}"/>`;
    out += `<rect x="${left + 28}" y="${y + 22}" width="${name}" height="12" rx="6" fill="${C.dim}"/>`;
    out += `<rect x="${left + width - 28 - amount - 140}" y="${y + 22}" width="${amount}" height="12" rx="6" fill="${C.dim}"/>`;
    out += `<rect x="${left + width - 28 - 104}" y="${y + 16}" width="104" height="24" rx="12" fill="${col}" opacity="0.18"/><circle cx="${left + width - 28 - 84}" cy="${y + 28}" r="5" fill="${col}"/><rect x="${left + width - 28 - 70}" y="${y + 24}" width="52" height="8" rx="4" fill="${col}" opacity="0.8"/>`;
  }
  return out + '</svg>\n';
}

for (const f of readdirSync('content/blog').filter((f) => f.endsWith('.md'))) {
  const slug = f.replace(/\.md$/, ''), file = `public/blog/covers/${slug}.svg`;
  if (all || !existsSync(file)) writeFileSync(file, cover(slug));
}
