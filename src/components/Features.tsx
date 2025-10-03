export default function Features() {
  const items = [
    { title: "Instant Delivery", desc: "Receive codes immediately after purchase.", icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h13"/><path d="M3 6h9"/><path d="M3 18h9"/><path d="M13 12l8-3v6l-8-3z"/></svg>
    ) },
    { title: "Multi-currency", desc: "Pay in your local currency with live rates.", icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>
    ) },
    { title: "Safe & Secure", desc: "Protected payments and verified sellers.", icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
    ) },
    { title: "24/7 Support", desc: "Global support around the clock.", icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 19a3 3 0 1 0 4 0"/><rect x="3" y="5" width="18" height="13" rx="2"/><path d="M7 5v-1a5 5 0 0 1 10 0v1"/></svg>
    ) },
  ];
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center">Why choose our codes</h2>
      <p className="text-center opacity-80 mt-2">International-friendly perks designed for speed and trust.</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it) => (
          <div key={it.title} className="rounded-xl border border-black/10 dark:border-white/10 p-6 bg-background/60 hover:shadow-sm transition-shadow">
            <div className="h-10 w-10 rounded-lg bg-indigo-600/10 text-indigo-600 inline-flex items-center justify-center mb-4">
              {it.icon}
            </div>
            <h3 className="font-semibold mb-1">{it.title}</h3>
            <p className="opacity-80 text-sm">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
