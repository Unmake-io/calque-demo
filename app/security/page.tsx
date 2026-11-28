// Flaw on purpose (staging only): no description and no H1, so the staging review shows new issues.
export const metadata = { title: 'Security' };

export default function Security() {
  return (
    <div className="wrap page">
      <h2>Security at Acme</h2>
      <div className="prose"><p>Your data is encrypted at rest and in transit, stored in the EU, and never sold.</p></div>
    </div>
  );
}
