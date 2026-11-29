import Link from 'next/link';
import { features } from '@/lib/content';
import { Badge } from './components';
import { Ledger } from './ledger';

export default function Home() {
  return (
    <>
      <div className="wrap hero">
        <div>
          <div className="kicker"><b>New</b>Recurring invoices for retainers</div>
          <h1>Invoices that chase <em>themselves.</em></h1>
          <p>Acme sends your invoices, reminds your clients and tells you the moment you are paid. Freelancers on Acme get paid nine days sooner.</p>
          <div className="row">
            <Link href="/pricing" className="btn">Start free</Link>
            <Link href="/features" className="btn ghost">See how it works</Link>
          </div>
          {/* Flaw on purpose: 7 days here, 14 on /pricing. */}
          <p className="note" style={{ marginTop: 16 }}>7-day free trial on Pro. No card needed.</p>
        </div>
        <div className="field">
          <Ledger />
          <div className="inv" aria-label="An Acme invoice, paid three days after it was sent">
            <div className="inv-top"><span>Northwind Studio · <span className="mono">#0142</span></span><span className="tag paid">Paid</span></div>
            <div className="inv-amt">$4,800.00</div>
            <ol className="steps">
              <li><i /><span>Sent with a payment link</span><time>Nov 3</time></li>
              <li><i /><span>Friendly reminder</span><time>Nov 5</time></li>
              <li className="ok"><i /><span>Paid by card</span><time>Nov 6</time></li>
            </ol>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="clients" aria-label="Freelancers and studios using Acme">
          <span>Northwind Studio</span><span>halcyon/dev</span><span>Field &amp; Grain</span><span>Atelier Mono</span><span>PARALLEL</span><span>Kettle Copy</span>
        </div>
        <div className="stats">
          <div><b>9 days</b><span>sooner paid, on average</span></div>
          <div><b>$412M</b><span>invoiced through Acme this year</span></div>
          <div><b>38,000</b><span>freelancers and small studios</span></div>
        </div>
      </div>

      <section className="block">
        <div className="wrap">
          <h2>Everything after the work is done</h2>
          <p className="lead">From the quote to the payment, Acme keeps each step in one place.</p>
          <div className="bento">
            <div className="tile">
              <div><h3>Reminders that stay friendly</h3><p>Three emails, your tone, a link that pays in one click. You never write “just following up” again.</p></div>
              <div className="ui">
                <div className="ui-row"><b>Kettle Copy</b><span className="mono">$1,250</span><span className="tag sent">Reminder 1</span></div>
                <div className="ui-row"><b>Field &amp; Grain</b><span className="mono">$3,900</span><span className="tag late">5 days late</span></div>
                <div className="ui-row"><b>halcyon/dev</b><span className="mono">$7,400</span><span className="tag paid">Paid</span></div>
                <div className="ui-row"><b>Atelier Mono</b><span className="mono">$860</span><span className="tag paid">Paid</span></div>
              </div>
            </div>
            <div className="tile">
              <div><h3>Know what is coming</h3><p>Paid, late and expected, week by week, in your currency.</p></div>
              <div className="ui">
                <div className="bars" aria-hidden="true">{[38, 52, 44, 61, 58, 72, 66, 84, 79, 92, 70, 54].map((v, i) => <i key={i} className={i < 9 ? 'on' : ''} style={{ height: `${v}%` }} />)}</div>
                <div className="bars-x"><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
              </div>
            </div>
          </div>
          <div className="cards">
            {features.map((f) => (
              <Link key={f.slug} href={`/features/${f.slug}`} className="card">
                <h3>{f.name}</h3>
                <p>{f.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <h2>Your whole month at a glance</h2>
          <p className="lead">Every client, every invoice and every payment, on one screen.</p>
          {/* Flaw on purpose: a 2400px image shown about 1100px wide, heavy. */}
          <div className="shot"><img src="/img/hero.png" alt="The Acme dashboard: invoices paid, late and expected this month" /></div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2>Simple pricing</h2>
          <p className="lead">Start free. Upgrade when you send more than five invoices a month.</p>
          <div className="plans">
            <div className="plan"><h3>Free</h3><div className="price">$0 <small>/month</small></div><p>Five invoices a month.</p></div>
            {/* Flaw on purpose: Pro is $14 on /pricing. */}
            <div className="plan pop"><h3>Pro <Badge>Popular</Badge></h3><div className="price">$12 <small>/month</small></div><p>Unlimited invoices and reminders.</p></div>
            <div className="plan"><h3>Team</h3><div className="price">$29 <small>/month</small></div><p>Up to five people.</p></div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2>Works with your tools</h2>
          <p className="lead">Stripe, your bank, your accountant: Acme connects to the tools you already use. <a href="/integrations">See all integrations</a>.</p>
          <div className="tools"><span><i />Stripe</span><span><i />Bank transfers</span><span><i />Google Calendar</span><span><i />Your accountant</span><span><i />CSV export</span></div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <p className="quote">“I used to spend Friday afternoons chasing invoices. Now Acme does it and I get paid a week earlier.”</p>
          <p className="who">Maya Chen, product designer</p>
        </div>
      </section>

      <section className="end">
        <div className="wrap">
          <h2>Send your next invoice with Acme.</h2>
          <div className="row"><Link href="/pricing" className="btn">Start free</Link><Link href="/contact" className="btn ghost">Talk to us</Link></div>
        </div>
      </section>
    </>
  );
}
