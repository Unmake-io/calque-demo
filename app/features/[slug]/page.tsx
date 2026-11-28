import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { features } from '@/lib/content';

export function generateStaticParams() { return features.map((f) => ({ slug: f.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const f = features.find((x) => x.slug === slug);
  return f ? { title: f.name, description: `${f.text} Part of Acme, the invoicing app for freelancers.` } : {};
}

export default async function Feature({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = features.find((x) => x.slug === slug);
  if (!f) notFound();
  return (
    <div className="wrap page">
      <div className="kicker">Feature</div>
      <h1>{f.name}</h1>
      <div className="prose"><p>{f.text}</p><p>It works with every other part of Acme: your clients, your invoices and your reports stay in step.</p></div>
      <Link href="/pricing" className="btn">Start free</Link>
    </div>
  );
}
