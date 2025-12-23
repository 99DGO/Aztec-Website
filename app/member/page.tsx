export const metadata = { title: "Member Area" };
export default function Page() {
  const loggedIn = false; // replace with real auth
  return (
    <div className="container section">
      <h1 className="h1">Member Area</h1>
      {!loggedIn ? (
        <section className="card mt-6">
          <h2 className="h2">You are not logged in</h2>
          <div className="mt-4 flex gap-3">
            <a className="btn btn-primary" href="#">Login</a>
            <a className="btn" href="/join">Become a member</a>
          </div>
        </section>
      ) : (
        <section className="card mt-6">
          <h2 className="h2">Welcome back</h2>
          <p className="mt-2 text-slate-600">Manage your events, mentorship, and subscription.</p>
        </section>
      )}
      <section className="card mt-6">
        <h3 className="h3">Mentorship</h3>
        <p className="mt-2 text-slate-600">Applications open on 15 September. Deadline: 26 October 2025.</p>
        <form className="mt-4 space-y-3" action="/api/mentorship" method="post" encType="multipart/form-data">
          <label className="block">
            <span className="text-sm">Upload your CV</span>
            <input className="mt-1 block w-full border rounded-xl px-3 py-2" type="file" name="cv" />
          </label>
          <label className="block">
            <span className="text-sm">Upload your Cover Letter</span>
            <input className="mt-1 block w-full border rounded-xl px-3 py-2" type="file" name="cover" />
          </label>
          <button className="btn btn-primary" type="submit">Apply</button>
        </form>
      </section>
      <section className="card mt-6">
        <h3 className="h3">Your subscription</h3>
        <ul className="mt-2 text-slate-700">
          <li><strong>Membership:</strong> Lifetime</li>
          <li><strong>Payment status:</strong> Paid</li>
          <li><strong>Registration date:</strong> 2025-01-01</li>
        </ul>
      </section>
    </div>
  );
}
