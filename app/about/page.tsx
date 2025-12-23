export const metadata = { title: "About Us" };
export default function Page() {
  return (
    <div className="container section">
      <h1 className="h1">About Us</h1>
      <p className="lead mt-4">Founded in 2024, our club connects students with the alternative investment industry through mentorship, events and a fund project.</p>
      <section className="mt-10">
        <h2 className="h2">Advisory Board</h2>
        <div className="grid-cards mt-4">
          {Array.from({length:2}).map((_,i)=>(
            <div className="card" key={i}>
              <div className="h3">Advisor {i+1}</div>
              <p className="text-slate-600 mt-2">Short bio text goes here.</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-10">
        <h2 className="h2">Board</h2>
        <div className="grid-cards mt-4">
          {Array.from({length:6}).map((_,i)=>(
            <div className="card" key={i}>
              <div className="h3">Board Member {i+1}</div>
              <p className="text-slate-600 mt-2">Role</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
