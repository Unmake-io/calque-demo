import type { Metadata } from 'next';
import { Badge } from '../components';
import { changelog } from '@/lib/content';

// Flaw on purpose: this page replaces the share image with none.
export const metadata: Metadata = { title: 'Changelog', description: 'What is new in Acme: the features, fixes and improvements we shipped, month by month.', openGraph: { images: [] } };


export default function Changelog() {
  return (
    <div className="wrap page">
      <h1>Changelog</h1>
      <div className="posts">{changelog.map((e) => <div key={e.slug} className="post"><Badge>{e.date}</Badge><b style={{ marginTop: 8 }}>{e.title}</b><span>{e.body}</span></div>)}</div>
    </div>
  );
}
