"use client";
import { useEffect, useMemo, useState } from "react";

const rates: Record<string, number> = { USD: 1, EUR: 0.92, INR: 84 };

const basePlans = [
  { id: "p1", name: "1-Month Code", price: 20, features: ["Instant email delivery", "Worldwide redeem", "Secure checkout"] },
  { id: "p2", name: "3-Month Code", price: 55, features: ["Best for short-term", "Instant delivery", "Priority support"], popular: true },
  { id: "p3", name: "12-Month Code", price: 180, features: ["Best value", "Instant delivery", "24/7 support"] },
];

export default function Pricing({ currency: externalCurrency }: { currency?: string }) {
  const [currency, setCurrency] = useState<string>(externalCurrency || 'USD');

  useEffect(() => { if (externalCurrency) setCurrency(externalCurrency); }, [externalCurrency]);
  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('currency') : null;
    if (!externalCurrency && stored) setCurrency(stored);
  }, [externalCurrency]);

  useEffect(() => {
    const onChange = (e: Event) => {
      const d = (e as CustomEvent<string>).detail;
      if (d) setCurrency(d);
      else setCurrency(localStorage.getItem('currency') || 'USD');
    };
    window.addEventListener('currency-change', onChange as EventListener);
    window.addEventListener('storage', onChange);
    return () => {
      window.removeEventListener('currency-change', onChange as EventListener);
      window.removeEventListener('storage', onChange);
    };
  }, []);

  const symbol = useMemo(() => ({ USD: "$", EUR: "€", INR: "₹" } as Record<string,string>)[currency] || "$", [currency]);
  const plans = useMemo(() => basePlans.map(p => ({...p, calc: Math.round(p.price * (rates[currency] || 1)) })), [currency]);

  return (
    <section id="pricing" className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Transparent pricing</h2>
          <p className="opacity-80 mt-1">Switch currency anytime.</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="opacity-70">Currency</span>
          <select value={currency} onChange={(e)=>setCurrency(e.target.value)} className="h-9 rounded-md border border-black/10 dark:border-white/10 bg-transparent px-2 text-sm">
            {Object.keys(rates).map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {plans.map((p) => (
          <div key={p.id} className={`rounded-2xl border border-black/10 dark:border-white/10 p-6 bg-background/60 relative ${p.popular ? 'ring-2 ring-violet-500' : ''}`}>
            {p.popular && <span className="absolute -top-3 right-4 text-xs bg-violet-600 text-white px-2 py-1 rounded-full shadow">Most Popular</span>}
            <h3 className="font-semibold mb-2">{p.name}</h3>
            <div className="text-4xl font-extrabold" suppressHydrationWarning>{symbol}{p.calc}<span className="text-base font-medium opacity-70">/{p.id==='p1'?'mo':p.id==='p2'?'3mo':'yr'}</span></div>
            <ul className="mt-4 grid gap-2 text-sm">
              {p.features.map(f => (
                <li key={f} className="flex items-center gap-2"><svg className="h-4 w-4 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>{f}</li>
              ))}
            </ul>
            <a href="#contact" className="mt-6 inline-flex items-center justify-center rounded-full bg-foreground text-background px-5 h-11 font-semibold w-full hover:opacity-90 transition">Buy {p.name}</a>
          </div>
        ))}
      </div>
    </section>
  );
}
