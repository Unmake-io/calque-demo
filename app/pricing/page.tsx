import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Pricing and plans', description: 'Acme is free for five invoices a month. Pro is $14 a month for unlimited invoices, reminders and payments.' };

const plans = [
  { name: 'Free', price: 0, text: 'For your first clients.', items: ['5 invoices a month', 'Card payments', 'Email support'] },
  { name: 'Pro', price: 14, text: 'For full-time freelancers.', items: ['Unlimited invoices', 'Automatic reminders', 'Recurring invoices', 'Expenses'], pop: true },
  { name: 'Team', price: 24, text: 'For small studios.', items: ['Everything in Pro', 'Up to 5 people', 'Shared clients'] },
];

export default function Pricing() {
  return (
    <div className="wrap page">
      <h1>Pricing</h1>
      <p className="lead">Start free. Every paid plan comes with a 14-day free trial.</p>
      <div className="plans">
        {plans.map((p) => (
          <div key={p.name} className={'plan' + (p.pop ? ' pop' : '')}>
            <h3>{p.name}</h3>
            <div className="price">${p.price} <small>/month</small></div>
            <p>{p.text}</p>
            <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
            <Link href="/contact" className="btn">{p.price ? 'Start 14-day trial' : 'Start free'}</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
