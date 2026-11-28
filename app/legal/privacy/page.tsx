import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Privacy policy', description: 'How Acme collects, uses and protects your data and your clients’ data, and the rights you have over it.' };
export default function Privacy() {
  return <div className="wrap page"><h1>Privacy policy</h1><div className="prose"><p>Acme is a fictional company used for the Calque demo. This page stands in for a real privacy policy.</p></div></div>;
}
