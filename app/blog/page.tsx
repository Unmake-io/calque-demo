import Link from 'next/link';
import type { Metadata } from 'next';
import { posts } from '@/lib/content';

export const metadata: Metadata = { title: 'Blog', description: 'Practical advice for freelancers on invoicing, getting paid and keeping your books tidy.' };

export default function Blog() {
  return (
    <div className="wrap page">
      <h1>Blog</h1>
      <p className="lead">Getting paid, explained.</p>
      <div className="posts">{posts.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="post"><b>{p.title}</b><span>{p.date}</span></Link>)}</div>
    </div>
  );
}
