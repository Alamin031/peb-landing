"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const languages = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "de", label: "Deutsch" },
  { code: "fr", label: "Français" },
  { code: "hi", label: "हिन्दी" },
];

export default function Footer() {
  const [lang, setLang] = useState("en");
  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("lang") : null;
    if (stored) setLang(stored);
  }, []);
  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem("lang", lang);
  }, [lang]);

  return (
    <footer className="border-t border-black/5 dark:border-white/10 mt-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-semibold mb-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-white">P</span>
            <span>Perplexity Coupons</span>
          </div>
          <p className="text-sm opacity-80">Instant premium access with verified coupon codes.</p>
        </div>
        <div className="grid gap-2 text-sm">
          <h4 className="font-semibold mb-1">Company</h4>
          <Link href="#about" className="hover:underline">About</Link>
          <Link href="#contact" className="hover:underline">Contact</Link>
        </div>
        <div className="grid gap-2 text-sm">
          <h4 className="font-semibold mb-1">Legal</h4>
          <Link href="#terms" className="hover:underline">Terms</Link>
          <Link href="#privacy" className="hover:underline">Privacy</Link>
        </div>
        <div className="grid gap-3 text-sm">
          <h4 className="font-semibold mb-1">Language</h4>
          <select value={lang} onChange={(e)=>setLang(e.target.value)} className="h-9 rounded-md border border-black/10 dark:border-white/10 bg-transparent px-2 text-sm">
            {languages.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
          </select>
          <div className="flex gap-3 pt-1">
            <Link aria-label="Twitter" href="https://x.com" className="hover:opacity-80"><svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M22 5.92c-.77.35-1.6.58-2.47.69a4.3 4.3 0 0 0 1.89-2.37 8.63 8.63 0 0 1-2.73 1.04 4.3 4.3 0 0 0-7.47 2.94c0 .34.04.68.11 1A12.2 12.2 0 0 1 3.15 4.6a4.28 4.28 0 0 0-.58 2.16 4.3 4.3 0 0 0 1.91 3.58 4.27 4.27 0 0 1-1.95-.54v.06a4.3 4.3 0 0 0 3.45 4.22 4.32 4.32 0 0 1-1.94.07 4.3 4.3 0 0 0 4.01 2.98A8.64 8.64 0 0 1 2 19.54 12.19 12.19 0 0 0 8.59 21.5c7.3 0 11.3-6.05 11.3-11.3 0-.17 0-.34-.01-.5A8.07 8.07 0 0 0 22 5.92z"/></svg></Link>
            <Link aria-label="GitHub" href="https://github.com" className="hover:opacity-80"><svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2a3 3 0 0 1-.68 0 2.07 2.07 0 0 1-1.86-2.1c0-.46-.24-.93-.61-1.2 1.51-.17 2.2.66 2.61 1.32.43.68 1.25.91 1.9.55a2.1 2.1 0 0 1 .61-1.33c-1.86-.21-3.81-.94-3.81-4.17a3.3 3.3 0 0 1 .88-2.28 3.06 3.06 0 0 1 .08-2.25s.7-.22 2.3.87a7.9 7.9 0 0 1 4.19 0c1.6-1.1 2.3-.87 2.3-.87.3.71.33 1.51.08 2.25a3.3 3.3 0 0 1 .88 2.28c0 3.24-1.96 3.96-3.82 4.17a2.38 2.38 0 0 1 .68 1.83v2.71c0 .31.21.67.79.56A11.5 11.5 0 0 0 12 .5Z" clipRule="evenodd"/></svg></Link>
          </div>
        </div>
      </div>
      <div className="border-t border-black/5 dark:border-white/10 py-4 text-center text-xs opacity-80">© {new Date().getFullYear()} Perplexity Coupons. All rights reserved.</div>
    </footer>
  );
}
