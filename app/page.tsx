import Link from 'next/link';
import { features } from '@/lib/content';
import { Badge } from './components';

// The home page (7 Dec 2026): a landscape at dusk behind the hero, a serif for the headlines, and Acme's product as
// glass panels laid over photographs. The flaws Calque's demo shows are kept (see CLAUDE.md).

const Ico = {
  plus: <path d="M12 5v14M5 12h14" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  trend: <path d="m3 16 5-5 4 3 9-8" />,
  up: <path d="M12 19V5M6 11l6-6 6 6" />,
  send: <path d="M4 12 20 4l-6 16-3-7z" />,
  bell: <><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z" /><path d="M10 20a2 2 0 0 0 4 0" /></>,
  receipt: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" /><path d="M9 8h6M9 12h6" /></>,
  bolt: <path d="M13 3 5 14h6l-1 7 8-11h-6z" />,
  dot: <circle cx="12" cy="12" r="5" />,
};
const I = ({ k, s = 16 }: { k: keyof typeof Ico; s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{Ico[k]}</svg>
);

// A glass panel of Acme's assistant: what the feature pictures show, built in HTML.
function Composer({ chips, placeholder }: { chips: [keyof typeof Ico, string][]; placeholder: string }) {
  return (
    <div className="glass">
      <div className="glass-top"><span className="lights" aria-hidden="true"><i /><i /><i /></span><span className="dash" aria-hidden="true" /></div>
      <div className="chips">{chips.map(([k, t]) => <span key={t}><I k={k} s={14} />{t}</span>)}</div>
      <p className="ph">{placeholder}</p>
      <div className="glass-bot">
        <span className="tools" aria-hidden="true"><I k="plus" s={18} /><I k="globe" s={17} /><I k="trend" s={17} /></span>
        <span className="go" aria-hidden="true"><I k="up" s={15} /></span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="land">
        <img className="land-img" src="/img/land/hero.webp" alt="" width={1536} height={864} fetchPriority="high" />
        <div className="land-in">
          <h1>Get Paid On Time,<br />Without Chasing Anyone</h1>
          <p className="land-sub">Send invoices, remind clients politely and watch every payment arrive, all in one quiet tool.</p>
          <Link href="/pricing" className="btn">Start for free</Link>
          {/* Flaw on purpose: 7 days here, 14 on /pricing. */}
          <p className="land-note">7-day free trial on Pro. No card needed.</p>
          <div className="logos" aria-label="Studios that invoice with Acme">
            <span><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 22h4l4-10 4 10h4z" fill="currentColor" /></svg>northwind</span>
            <span className="l-wide"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3" /></svg>HALCYON</span>
            <span className="l-round"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M8 17V11M12 17V7M16 17v-4" /></svg>fieldgrain</span>
            <span className="l-serif"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h8v8H3zM13 13h8v8h-8zM13 3l8 8h-8zM3 13l8 8H3z" fill="currentColor" /></svg>Kettle</span>
          </div>
        </div>
      </section>

      <section className="intro">
        <div className="wrap">
          <h2>Everything after the work is done</h2>
          <p className="lead">From the quote to the payment, Acme keeps each step in one calm place.</p>
        </div>
      </section>

      <section className="wrap feats">
        <article className="feat">
          <div className="feat-pic">
            <img src="/img/land/meadow.webp" alt="" width={1200} height={960} loading="lazy" />
            <Composer chips={[['send', 'Invoice'], ['bell', 'Remind'], ['receipt', 'Receipt']]} placeholder="Ask Acme to remind Field & Grain" />
          </div>
          <div className="feat-txt">
            <span className="feat-tag"><I k="bolt" />Payment links</span>
            <h3>Reminders That Stay Friendly</h3>
            <p>Three short emails in your own tone, each with a link that pays in one click. Acme sends them on schedule and stops the moment the client pays.</p>
            <Link href="/features/reminders" className="btn dark">See how reminders work</Link>
          </div>
        </article>

        <article className="feat flip">
          <div className="feat-txt">
            <span className="feat-tag"><I k="dot" />Cash forecast</span>
            <h3>Know What Is Coming</h3>
            <p>Paid, late and expected, week by week and in your currency. Acme reads every invoice you sent, so the month ahead is never a guess.</p>
            <Link href="/pricing" className="btn dark">View pricing &amp; plans</Link>
          </div>
          <div className="feat-pic">
            <img src="/img/land/valley.webp" alt="" width={1200} height={960} loading="lazy" />
            <div className="glass glass-ledger" aria-label="Expected payments this month">
              <div className="glass-top"><span className="lights" aria-hidden="true"><i /><i /><i /></span><span className="dash" aria-hidden="true" /></div>
              <div className="ledger-rows">
                <div><b>halcyon/dev</b><span className="mono">$7,400</span><span className="tag paid">Paid</span></div>
                <div><b>Field &amp; Grain</b><span className="mono">$3,900</span><span className="tag late">5 days late</span></div>
                <div><b>Kettle Copy</b><span className="mono">$1,250</span><span className="tag sent">Reminder 1</span></div>
              </div>
              <div className="glass-bot"><span className="ph">Expected by Friday</span><span className="mono big">$12,550</span></div>
            </div>
            <figure className="paper"><img src="/img/land/pen.webp" alt="" width={640} height={640} loading="lazy" /></figure>
          </div>
        </article>
      </section>

      <section className="wrap">
        <div className="stats">
          <div><b>9 days</b><span>sooner paid, on average</span></div>
          <div><b>$412M</b><span>invoiced through Acme this year</span></div>
          <div><b>38,000</b><span>freelancers and small studios</span></div>
        </div>
        <div className="cards">
          {features.map((f) => (
            <Link key={f.slug} href={`/features/${f.slug}`} className="card">
              <h3>{f.name}</h3>
              <p>{f.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="block">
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
        <img src="/img/land/hero.webp" alt="" width={1536} height={864} loading="lazy" />
        <div className="wrap">
          <h2>Send your next invoice with Acme.</h2>
          <div className="row"><Link href="/pricing" className="btn">Start for free</Link><Link href="/contact" className="btn glassy">Talk to us</Link></div>
        </div>
      </section>
    </>
  );
}
