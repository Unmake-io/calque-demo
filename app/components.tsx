import Link from 'next/link';

export function Header() {
  return (
    <header className="top">
      <div className="top-in">
        <Link href="/" className="logo" aria-label="Acme home"><svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><path d="M4 4h10v10H9a5 5 0 0 1-5-5zM18 4h10v5a5 5 0 0 1-5 5h-5zM4 18h5a5 5 0 0 1 5 5v5H4zM18 18h5a5 5 0 0 1 5 5v5H18z" fill="currentColor" /></svg></Link>
        <nav className="nav nav-mid">
          <Link href="/pricing">Pricing</Link>
          <Link href="/features" className="hide">Features</Link>
          <Link href="/blog" className="hide">Blog</Link>
          <Link href="/changelog" className="hide">Changelog</Link>
        </nav>
        <nav className="nav nav-end">
          <Link href="/contact" className="hide">Sign in</Link>
          <Link href="/pricing" className="btn sm">Try free</Link>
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
