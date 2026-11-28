import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Contact', description: 'Questions about Acme, invoicing or your account? Write to us and a person answers within a day.' };

export default function Contact() {
  return (
    <div className="wrap page">
      <h1>Contact</h1>
      <p className="lead">A person answers within a day.</p>
      <form className="contact" action="#">
        <label>Name<input name="name" placeholder="Maya Chen" /></label>
        <label>Email<input name="email" type="email" placeholder="maya@acme.com" /></label>
        {/* Flaw on purpose: this field has its own height and radius. */}
        <label>Company<input name="company" placeholder="Acme" style={{ height: 48, borderRadius: 4 }} /></label>
        <label>Message<textarea name="message" rows={5} /></label>
        {/* Flaw on purpose: another primary button variant. */}
        <button className="btn" type="button" style={{ height: 44, borderRadius: 6, fontSize: 15 }}>Send message</button>
      </form>
    </div>
  );
}
