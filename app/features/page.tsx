import Link from 'next/link';
import type { Metadata } from 'next';
import { features } from '@/lib/content';

export const metadata: Metadata = { title: 'Features', description: 'Invoices, reminders, payments, expenses, quotes and reports: everything Acme does for freelancers.' };

export default function Features() {
  return (
    <div className="wrap page">
      <h1>Features</h1>
      <p className="lead">Six tools that work together, from the quote to the payment.</p>
      <div className="cards">
        {features.map((f) => <Link key={f.slug} href={`/features/${f.slug}`} className="card" style={{ textDecoration: 'none' }}><h3>{f.name}</h3><p>{f.text}</p></Link>)}
      </div>
    </div>
  );
}
