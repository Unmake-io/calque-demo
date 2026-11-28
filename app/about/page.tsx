import Link from 'next/link';
import type { Metadata } from 'next';

// Flaw on purpose: a description far over 160 characters.
export const metadata: Metadata = { title: 'About', description: 'Acme was started in 2024 by two freelancers who were tired of chasing invoices, spending Friday afternoons in spreadsheets and sending awkward reminder emails to clients who had simply forgotten to pay them on time.' };

export default function About() {
  return (
    <div className="wrap page">
      <h1>About Acme</h1>
      <div className="prose">
        <p>We are two freelancers who spent too many Fridays chasing invoices. Acme is the tool we wanted: it sends, reminds and reconciles, so we could get back to the work.</p>
        <p>Today, thousands of designers, developers and writers send their invoices with Acme.</p>
      </div>
      {/* Flaw on purpose: no alt text. */}
      <img src="/img/team.png" width={640} height={360} style={{ borderRadius: 16, maxWidth: '100%', height: 'auto' }} />
      {/* Flaw on purpose: a pill button, unlike the site's primary buttons. */}
      <p style={{ marginTop: 28 }}><Link href="/careers" className="btn" style={{ borderRadius: 999, height: 46, padding: '0 24px', fontSize: 15 }}>Join the team</Link></p>
    </div>
  );
}
