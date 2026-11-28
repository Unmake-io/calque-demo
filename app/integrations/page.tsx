import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Integrations', description: 'Connect Acme to Stripe, your bank and your accountant, so payments and books stay in step without copying anything.' };

const tools = [
  { name: 'Stripe', text: 'Card payments straight from the invoice.' },
  { name: 'Your bank', text: 'Payments matched to invoices automatically.' },
  { name: 'Your accountant', text: 'A read-only access, always up to date.' },
  { name: 'Google Calendar', text: 'Turn tracked time into an invoice.' },
];

export default function Integrations() {
  return (
    <div className="wrap page">
      <h1>Integrations</h1>
      <p className="lead">Acme fits the tools you already use.</p>
      <div className="cards">{tools.map((t) => <div key={t.name} className="card"><h3>{t.name}</h3><p>{t.text}</p></div>)}</div>
    </div>
  );
}
