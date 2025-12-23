import Link from "next/link";

export const metadata = { title: "Research" };

export default function Page() {
  return (
    <div className="container section">
      <h1 className="h1">Fund Project</h1>
      <p className="lead mt-4">We translate insights from academic finance research into actionable, systematic strategies across asset classes.</p>
      <section className="mt-10">
        <h2 className="h2">Knowledge Database</h2>
        <p className="text-slate-600 mt-2">A curated collection of primers and materials for members. Full access is members-only.</p>
        <div className="grid-cards mt-6">
          {['Investments: Equities','Investments: Bonds','Options & Volatility','Probability & Regression','Risk Measures'].map((title,i)=>(
            <article key={i} className="card">
              <div className="h3">{title}</div>
              <p className="mt-2 text-slate-600">Download the PDF primer. Replace this with your real documents.</p>
              <a className="btn mt-4" href="#">Download</a>
            </article>
          ))}
        </div>
        <p className="text-sm text-slate-500 mt-4">Educational content only. Not investment advice.</p>
      </section>
    </div>
  );
}
