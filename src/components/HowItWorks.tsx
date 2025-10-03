export default function HowItWorks() {
  const steps = [
    { title: "Choose your plan", desc: "Select a coupon that fits your needs." },
    { title: "Secure payment", desc: "Checkout with trusted gateways." },
    { title: "Instant delivery", desc: "Get your code right away via email." },
    { title: "Redeem & enjoy", desc: "Activate Perplexity Premium worldwide." },
  ];
  return (
    <section id="how" className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center">How it works</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <div key={s.title} className="rounded-xl border border-black/10 dark:border-white/10 p-6 bg-background/60 hover:-translate-y-0.5 hover:shadow transition will-change-transform">
            <div className="flex items-center justify-between mb-3">
              <div className="h-8 w-8 rounded-md bg-violet-600/10 text-violet-600 inline-flex items-center justify-center font-semibold">{i+1}</div>
              <svg className="h-5 w-5 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
            </div>
            <h3 className="font-semibold mb-1">{s.title}</h3>
            <p className="opacity-80 text-sm">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
