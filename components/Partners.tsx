export function Partners() {
  return (
    <section className="section container">
      <h2 className="h2 mb-6">Our partners</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-16 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400">Logo</div>
        ))}
      </div>
      <p className="text-slate-500 text-sm mt-4">Logos are for demonstration only.</p>
    </section>
  );
}
