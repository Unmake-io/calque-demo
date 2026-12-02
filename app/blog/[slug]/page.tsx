import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { posts, coverOf } from '@/lib/content';

export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.body } : {};
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <article className="wrap page">
      <div className="kicker">{p.date}</div>
      <h1>{p.title}</h1>
      <img className="cover" src={coverOf(p.slug)} alt="" width={1200} height={630} />
      <div className="prose">{p.body.split(/\n{2,}/).map((t, i) => <p key={i}>{t}</p>)}<p>Want Acme to handle this for you? <a href="/pricing">Start free</a>.</p></div>
    </article>
  );
}
