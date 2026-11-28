import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Terms of service', description: 'The terms that apply when you use Acme to send invoices, receive payments and store your business records.' };
export default function Terms() {
  return <div className="wrap page"><h1>Terms of service</h1><div className="prose"><p>Acme is a fictional company used for the Calque demo. This page stands in for real terms of service.</p></div></div>;
}
