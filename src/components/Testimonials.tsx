"use client";
import { useEffect, useRef, useState } from "react";

const items = [
  { name: "Aiko", country: "JP", text: "Got my code in seconds. Works great in Tokyo!" },
  { name: "Luca", country: "IT", text: "Smooth checkout and instant delivery." },
  { name: "Priya", country: "IN", text: "Value for money. Activated premium immediately." },
  { name: "Sofia", country: "ES", text: "Support was fast and helpful. Recommended!" },
  { name: "Ethan", country: "US", text: "Legit coupons. I bought 12-month code." },
];

function flagEmoji(code: string) {
  const base = 127397; // regional indicator offset
  return code
    .toUpperCase()
    .split("")
    .map((c) => String.fromCodePoint(base + c.charCodeAt(0)))
    .join("");
}

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let id: any;
    const tick = () => {
      if (!paused) {
        el.scrollBy({ left: 1, behavior: "auto" });
        if (Math.abs(el.scrollLeft + el.clientWidth - el.scrollWidth) < 2) {
          el.scrollTo({ left: 0 });
        }
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [paused]);

  return (
    <section id="reviews" className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center">What users say</h2>
      <div ref={ref} onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} className="mt-8 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar">
        <div className="flex gap-4 min-w-max pr-4">
          {items.map((t, i) => (
            <figure key={i} className="snap-start w-[320px] shrink-0 rounded-xl border border-black/10 dark:border-white/10 p-5 bg-background/60">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white inline-flex items-center justify-center font-semibold">{t.name[0]}</div>
                <div>
                  <figcaption className="font-semibold">{t.name} <span className="opacity-70 text-xs ml-1">{flagEmoji(t.country)}</span></figcaption>
                  <p className="text-xs opacity-70">{t.country}</p>
                </div>
              </div>
              <blockquote className="text-sm opacity-90">“{t.text}”</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
