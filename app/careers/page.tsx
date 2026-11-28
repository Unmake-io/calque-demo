import type { Metadata } from 'next';

// Flaw on purpose: noindex left on, while the sitemap lists the page.
export const metadata: Metadata = { title: 'Careers', description: 'Acme is a small, remote team. We hire designers and engineers who care about the details of everyday tools.', robots: { index: false } };

export default function Careers() {
  return (
    <div className="wrap page">
      <h1>Careers</h1>
      <div className="prose"><p>We are a small, remote team. No open roles right now, but we read every message: tell us what you would build.</p></div>
    </div>
  );
}
