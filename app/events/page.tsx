import { upcoming, past } from "@/lib/events";
import Link from "next/link";

export const metadata = { title: "Events" };

function EventCard({ id, title, date, time, venue, summary, membersOnly } : any) {
  const d = new Date(date).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  return (
    <article className="card">
      <h3 className="h3">{title}</h3>
      <div className="mt-1 text-slate-600">{d}{time ? ` · ${time}` : ""}{venue ? ` · ${venue}` : ""}</div>
      {summary && <p className="mt-2 text-slate-700">{summary}</p>}
      <div className="mt-4 flex gap-2">
        <a className="btn btn-primary" href={`/events/${id}`}>Register now</a>
        {membersOnly && <span className="badge">For members only</span>}
      </div>
    </article>
  );
}

export default function Page() {
  return (
    <div className="container section">
      <h1 className="h1 mb-8">Explore our events</h1>
      <h2 className="h2 mb-4">Upcoming events</h2>
      <div className="grid-cards mb-8">
        {upcoming.map(e => <EventCard key={e.id} {...e} />)}
      </div>
      <h2 className="h2 mb-4">Past events</h2>
      <div className="grid-cards">
        {past.map(e => <EventCard key={e.id} {...e} />)}
      </div>
    </div>
  );
}
