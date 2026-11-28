import Link from 'next/link';
import { features } from '@/lib/content';
import { Badge } from './components';

export default function Home() {
  return (
    <>
      <div className="wrap hero">
        <div>
          <div className="kicker">Invoicing for freelancers</div>
          <h1>Invoices that chase themselves.</h1>
          <p>Acme sends your invoices, reminds your clients and tells you the moment you are paid. Freelancers on Acme get paid nine days sooner.</p>
          <div className="row">
            <Link href="/pricing" className="btn">Start free</Link>
            <Link href="/features" className="btn ghost">See how it works</Link>
          </div>
          {/* Flaw on purpose: 7 days here, 14 on /pricing. */}
          <p className="note" style={{ marginTop: 14 }}>7-day free trial on Pro. No card needed.</p>
        </div>
        {/* Flaw on purpose: a 2400px image shown about 500px wide, heavy. */}
        <img src="/img/hero.png" alt="An Acme invoice marked as paid" />
      </div>

      <section className="block">
        <div className="wrap">
          <h2>Everything after the work is done</h2>
          <p className="lead">From the quote to the payment, Acme keeps each step in one place.</p>
          <div className="cards">
            {features.map((f) => (
              <Link key={f.slug} href={`/features/${f.slug}`} className="card" style={{ textDecoration: 'none' }}>
                <h3>{f.name}</h3>
                <p>{f.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2>Simple pricing</h2>
          <p className="lead">Start free. Upgrade when you send more than five invoices a month.</p>
          <div className="cards">
            <div className="card plan"><h3>Free</h3><div className="price">$0 <small>/month</small></div><p>Five invoices a month.</p></div>
            {/* Flaw on purpose: Pro is $14 on /pricing. */}
            <div className="card plan pop"><h3>Pro <Badge>Popular</Badge></h3><div className="price">$12 <small>/month</small></div><p>Unlimited invoices and reminders.</p></div>
            <div className="card plan"><h3>Team</h3><div className="price">$29 <small>/month</small></div><p>Up to five people.</p></div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2>Works with your tools</h2>
          <p className="lead">Stripe, your bank, your accountant: Acme connects to the tools you already use. <a href="/integrations">See all integrations</a>.</p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <p className="quote">“I used to spend Friday afternoons chasing invoices. Now Acme does it and I get paid a week earlier.”</p>
          <p className="who">Maya Chen, product designer</p>
        </div>
      </section>
    </>
  );
}
