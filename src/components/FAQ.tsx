export default function FAQ() {
  const faqs = [
    { q: "How do I redeem?", a: "After purchase, you'll receive a code via email. Open Perplexity settings → Redeem code → paste the code and confirm." },
    { q: "Is it safe?", a: "Yes. Payments are processed via trusted gateways and all codes are verified before delivery." },
    { q: "Do you support worldwide delivery?", a: "Absolutely. Codes are region-free and delivered instantly to your inbox." },
    { q: "Refund policy?", a: "Refunds are available if a code fails to work within 24 hours of purchase after verification." },
  ];
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 md:px-6 py-16">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center">Frequently asked questions</h2>
      <div className="mt-8 divide-y divide-black/10 dark:divide-white/10 border border-black/10 dark:border-white/10 rounded-xl overflow-hidden">
        {faqs.map((f, i) => (
          <details key={f.q} className="group">
            <summary className="cursor-pointer list-none p-5 flex items-center justify-between">
              <span className="font-semibold">{f.q}</span>
              <svg className="h-5 w-5 transition-transform group-open:rotate-45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
            </summary>
            <div className="p-5 pt-0 opacity-80 text-sm">{f.a}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
