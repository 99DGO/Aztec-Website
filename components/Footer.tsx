import Link from "next/link";
export function Footer() {
  return (
    <footer className="border-t border-slate-200 mt-24">
      <div className="container section grid gap-8 md:grid-cols-4">
        <div>
          <h4 className="h3">Finance Club</h4>
          <p className="mt-2 text-slate-600">Student-led initiative connecting academia and the investment industry.</p>
        </div>
        <div>
          <h5 className="font-semibold mb-2">Pages</h5>
          <ul className="space-y-1">
            <li><Link href="/events">Events</Link></li>
            <li><Link href="/research">Investment research</Link></li>
            <li><Link href="/member">Member area</Link></li>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/join">Join us</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold mb-2">Contacts</h5>
          <p>info@example.org</p>
          <p className="text-slate-500 mt-2">Zurich • St. Gallen</p>
        </div>
        <div>
          <h5 className="font-semibold mb-2">Newsletter</h5>
          <form className="flex gap-2" action="/api/newsletter" method="post">
            <input className="flex-1 border rounded-xl px-3" name="email" type="email" placeholder="you@domain.ch" required />
            <button className="btn btn-primary" type="submit">Subscribe</button>
          </form>
          <p className="text-slate-500 text-sm mt-2">We’ll never spam you.</p>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="container py-6 text-sm text-slate-500 flex justify-between">
          <span>© {new Date().getFullYear()} Finance Club.</span>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
