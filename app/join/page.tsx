export const metadata = { title: "Join Us" };
export default function Page() {
  return (
    <div className="container section">
      <h1 className="h1">Join Us</h1>
      <p className="lead mt-2">Applications for Autumn close on <strong>29 September at 23:59 CEST</strong>. Prefer a passive role? Consider a membership.</p>
      <div className="grid md:grid-cols-2 gap-8 mt-8">
        <section className="card">
          <h2 className="h2">Open Roles</h2>
          <p className="mt-2 text-slate-600">Apply to Events, Partnerships, Mentoring, Marketing, IT & Finance, or our Quant Research Program.</p>
          <form className="mt-6 space-y-3" action="/api/apply" method="post" encType="multipart/form-data">
            <label className="block">
              <span className="text-sm">Upload CV (PDF/PNG/JPG)</span>
              <input className="mt-1 block w-full border rounded-xl px-3 py-2" type="file" name="cv" required />
            </label>
            <label className="block">
              <span className="text-sm">Upload Cover Letter</span>
              <input className="mt-1 block w-full border rounded-xl px-3 py-2" type="file" name="cover" required />
            </label>
            <button className="btn btn-primary" type="submit">Submit application</button>
          </form>
          <p className="text-sm text-slate-500 mt-2">We’ll reply within a few days.</p>
        </section>
        <section className="card">
          <h2 className="h2">Membership</h2>
          <p className="mt-2 text-slate-600">Lifetime membership — CHF 50.—</p>
          <ul className="list-disc pl-6 text-slate-700 mt-3 space-y-1">
            <li>Free access to events</li>
            <li>Apply for a mentor</li>
            <li>Access the Knowledge Database</li>
            <li>Join our alumni community</li>
          </ul>
          <form className="mt-6" action="/api/checkout" method="post">
            <button className="btn btn-primary" type="submit">Pay with card / Apple Pay / TWINT</button>
          </form>
          <p className="text-xs text-slate-500 mt-2">Payment methods depend on your Stripe settings.</p>
        </section>
      </div>
      <section className="card mt-8">
        <h2 className="h2">FAQ</h2>
        <details className="mt-3">
          <summary className="font-medium">What kind of candidates are suitable for an active role?</summary>
          <p className="mt-2 text-slate-600">Motivated, responsible, and curious students with an innovative spirit.</p>
        </details>
        <details className="mt-3">
          <summary className="font-medium">What does the application process look like?</summary>
          <p className="mt-2 text-slate-600">CV & Cover Letter → Interview (personal + technical) → 1-month probation.</p>
        </details>
      </section>
    </div>
  );
}
