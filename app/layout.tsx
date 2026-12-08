import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Header, Footer } from './components';
import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';

// The headlines' serif, a local file (OFL) so the lockfile stays as it is
const serif = localFont({ src: './fonts/Newsreader-Variable.woff2', variable: '--serif', display: 'swap', weight: '200 800' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://acme-demo.getcalque.com'),
  title: { default: 'Acme: invoicing for freelancers', template: '%s · Acme' },
  description: 'Send invoices, get paid on time and keep your books tidy. Acme is the invoicing app for freelancers.',
  openGraph: { images: ['/og.png'], type: 'website' },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={serif.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
