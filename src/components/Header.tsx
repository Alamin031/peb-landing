"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const currencies = [
  { code: "USD", symbol: "$" },
  { code: "EUR", symbol: "€" },
  { code: "INR", symbol: "₹" },
];

export function Header({ onCurrencyChange }: { onCurrencyChange?: (c: string) => void }) {
  const [open, setOpen] = useState(false);
  const [currency, setCurrency] = useState<string>("USD");
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (!mounted) return;
    const stored = localStorage.getItem("currency");
    if (stored && stored !== currency) setCurrency(stored);
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("currency", currency);
    window.dispatchEvent(new CustomEvent("currency-change", { detail: currency }));
    onCurrencyChange?.(currency);
  }, [currency, onCurrencyChange, mounted]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const stored = localStorage.getItem("theme");
    const root = document.documentElement;
    if (stored === "dark" || (!stored && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const isDark = root.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b border-black/5 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="#" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-white">P</span>
            <span>Perplexity Coupons</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link href="#features" className="hover:opacity-80 transition-opacity">Features</Link>
            <Link href="#how" className="hover:opacity-80 transition-opacity">How it works</Link>
            <Link href="#pricing" className="hover:opacity-80 transition-opacity">Pricing</Link>
            <Link href="#reviews" className="hover:opacity-80 transition-opacity">Reviews</Link>
            <Link href="#compare" className="hover:opacity-80 transition-opacity">Compare</Link>
            <Link href="#faq" className="hover:opacity-80 transition-opacity">FAQ</Link>
          </nav>
          <div className="flex items-center gap-2">
            <select
              aria-label="Currency"
              className="h-9 rounded-md border border-black/10 dark:border-white/10 bg-transparent px-2 text-sm"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              {currencies.map((c) => (
                <option key={c.code} value={c.code}>{c.code}</option>
              ))}
            </select>
            <button aria-label="Toggle theme" onClick={toggleTheme} className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
              </svg>
            </button>
            <button onClick={() => setOpen((v) => !v)} className="md:hidden h-9 w-9 inline-flex items-center justify-center rounded-md border border-black/10 dark:border-white/10">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
            </button>
          </div>
        </div>
        {open && (
          <div className="md:hidden pb-4">
            <div className="grid gap-2 text-sm">
              <Link href="#features" className="py-2">Features</Link>
              <Link href="#how" className="py-2">How it works</Link>
              <Link href="#pricing" className="py-2">Pricing</Link>
              <Link href="#reviews" className="py-2">Reviews</Link>
              <Link href="#compare" className="py-2">Compare</Link>
              <Link href="#faq" className="py-2">FAQ</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
