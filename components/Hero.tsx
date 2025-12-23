import Link from "next/link";
export function Hero() {
  return (
    <section className="section container grid gap-10 md:grid-cols-2 items-center">
      <div>
        <div className="badge mb-4">100+ satisfied members</div>
        <h1 className="h1">Aztec Consulting</h1>
        <p className="lead mt-4">A student-led initiative that serves as a strategic bridge between Switzerland and Latin America.</p>
        <div className="mt-6 flex gap-3">
          <Link className="btn btn-primary" href="/events">Events</Link>
          <Link className="btn" href="/research">Fund Project</Link>
          <Link className="btn" href="/member">Mentorship</Link>
        </div>
      </div>
      <div className="card">
        <div className="h2">Key facts & figures</div>
        <ul className="mt-4 space-y-2">
          <li><strong>700+</strong> event attendees (24/25)</li>
          <li><strong>350+</strong> alumni community</li>
          <li><strong>12</strong> active team members</li>
        </ul>
      </div>
    </section>
  );
}
