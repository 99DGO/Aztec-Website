import { Hero } from "@/components/Hero";
import { Partners } from "@/components/Partners";
import Link from "next/link";

export default function Page() {
  return (
    <>
      <Hero />
      <section className="container section">
        <h2 className="h2 mb-6">Latest updates</h2>
        <div className="grid-cards">
          {[1,2].map(i => (
            <article key={i} className="card">
              <div className="h3">Update headline {i}</div>
              <p className="mt-2 text-slate-600">Short teaser for a blog-style update. Replace with your CMS later.</p>
              <a className="btn mt-4" href="#">Read more</a>
            </article>
          ))}
        </div>
      </section>
      <Partners />
      <section className="container section card">
        <div className="h3">Subscribe to our newsletter</div>
        <form className="mt-4 flex gap-2" action="/api/newsletter" method="post">
          <input className="flex-1 border rounded-xl px-3" name="email" type="email" placeholder="you@domain.ch" required />
          <button className="btn btn-primary" type="submit">Subscribe</button>
        </form>
      </section>
    </>
  );
}
