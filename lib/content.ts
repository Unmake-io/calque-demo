import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Blog posts and changelog entries live in content/ as Markdown files (one per item, fields in front matter, the
// text as the body), edited in Calque's CMS. Read at build time: every page that uses them is static.
type Entry = { slug: string; title: string; date: string; body: string };

function front(text: string) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text);
  const data: Record<string, string> = {};
  if (!m) return { data, body: text.trim() };
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([\w-]+):\s*(.*)$/.exec(line);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v.startsWith('"') && v.endsWith('"')) { try { v = JSON.parse(v); } catch { v = v.slice(1, -1); } }
    else if (v.startsWith("'") && v.endsWith("'")) v = v.slice(1, -1).replace(/''/g, "'");
    data[kv[1]] = v;
  }
  return { data, body: m[2].trim() };
}

function folder(name: string): Entry[] {
  const dir = join(process.cwd(), 'content', name);
  return readdirSync(dir).filter((f) => f.endsWith('.md')).sort().reverse().map((f) => {
    const { data, body } = front(readFileSync(join(dir, f), 'utf8'));
    return { slug: f.replace(/\.md$/, ''), title: data.title || '', date: data.date || '', body };
  });
}

// Newest first: posts by their date, changelog entries by their file name (2026-11-…).
export const posts = folder('blog').sort((a, b) => b.date.localeCompare(a.date));
export const changelog = folder('changelog');

// Each post's cover, found by its slug (public/blog/covers/<slug>.svg).
export const coverOf = (slug: string) => `/blog/covers/${slug}.svg`;

export const features = [
  { slug: 'invoices', name: 'Invoices', text: 'Beautiful invoices in seconds, numbered and stored for you.' },
  { slug: 'reminders', name: 'Reminders', text: 'Friendly reminders before and after the due date, sent automatically.' },
  { slug: 'payments', name: 'Payments', text: 'Clients pay by card or bank transfer from the invoice.' },
  { slug: 'expenses', name: 'Expenses', text: 'Receipts, mileage and rebilling in one place.' },
  { slug: 'quotes', name: 'Quotes', text: 'Send a quote, get it signed, turn it into an invoice.' },
  { slug: 'reports', name: 'Reports', text: 'Know what you earned, what is late and what is coming.' },
];
