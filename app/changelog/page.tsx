import type { Metadata } from 'next';
import { Badge } from '../components';

// Flaw on purpose: this page replaces the share image with none.
export const metadata: Metadata = { title: 'Changelog', description: 'What is new in Acme: the features, fixes and improvements we shipped, month by month.', openGraph: { images: [] } };

const entries = [
  { date: 'November 2026', title: 'Recurring invoices', text: 'Set a retainer once, Acme sends it every month.' },
  { date: 'October 2026', title: 'Bank transfer payments', text: 'Clients can now pay by bank transfer from the invoice.' },
  { date: 'September 2026', title: 'Quotes', text: 'Send a quote, get it signed and turn it into an invoice.' },
];

export default function Changelog() {
  return (
    <div className="wrap page">
      <h1>Changelog</h1>
      <div className="posts">{entries.map((e) => <div key={e.title} className="post"><Badge>{e.date}</Badge><b style={{ marginTop: 8 }}>{e.title}</b><span>{e.text}</span></div>)}</div>
    </div>
  );
}
