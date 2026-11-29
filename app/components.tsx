import Link from 'next/link';

export function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <Link href="/" className="logo"><i aria-hidden="true" />Acme</Link>
        <nav className="nav">
          <Link href="/features" className="hide">Features</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/blog" className="hide">Blog</Link>
          <Link href="/changelog" className="hide">Changelog</Link>
          <Link href="/contact" className="hide">Sign in</Link>
          <Link href="/pricing" className="btn">Start free</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <span>© 2026 Acme Inc. Invoicing for freelancers.</span>
        <nav>
          <Link href="/about">About</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/contact">Contact</Link>
          {/* Flaw on purpose: /docs does not exist. */}
          <Link href="/docs">Docs</Link>
          <Link href="/legal/privacy">Privacy</Link>
          <Link href="/legal/terms">Terms</Link>
        </nav>
      </div>
    </footer>
  );
}

// Flaw on purpose: a hard-coded accent (#8f8dff) next to the --accent token (#8e8cff).
export function Badge({ children }: { children: React.ReactNode }) {
  return <span style={{ display: 'inline-block', padding: '2px 9px', borderRadius: 999, background: 'rgba(143, 141, 255, 0.14)', color: '#8f8dff', fontSize: 12.5, fontWeight: 600 }}>{children}</span>;
}
