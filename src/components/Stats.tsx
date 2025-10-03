"use client";
import { useEffect, useRef, useState } from "react";

function useCount(to: number, duration = 1200) {
  const [n, setN] = useState(0);
  const started = useRef(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el || started.current) return;
    const obs = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        started.current = true;
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / duration);
          setN(Math.floor(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [to, duration]);
  return { n, ref } as const;
}

export default function Stats() {
  const a = useCount(10000);
  const b = useCount(98);
  const c = useCount(120);
  const d = useCount(50);
  return (
    <section className="mx-auto max-w-7xl px-4 md:px-6 py-12">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div ref={a.ref} className="rounded-xl border border-black/10 dark:border-white/10 p-6 bg-background/60 text-center">
          <div className="text-3xl md:text-4xl font-extrabold">{a.n.toLocaleString()}+</div>
          <p className="opacity-80 text-sm mt-1">Codes delivered</p>
        </div>
        <div ref={b.ref} className="rounded-xl border border-black/10 dark:border-white/10 p-6 bg-background/60 text-center">
          <div className="text-3xl md:text-4xl font-extrabold">{b.n}%</div>
          <p className="opacity-80 text-sm mt-1">Satisfaction</p>
        </div>
        <div ref={c.ref} className="rounded-xl border border-black/10 dark:border-white/10 p-6 bg-background/60 text-center">
          <div className="text-3xl md:text-4xl font-extrabold">{c.n}+</div>
          <p className="opacity-80 text-sm mt-1">Countries served</p>
        </div>
        <div ref={d.ref} className="rounded-xl border border-black/10 dark:border-white/10 p-6 bg-background/60 text-center">
          <div className="text-3xl md:text-4xl font-extrabold">{d.n}ms</div>
          <p className="opacity-80 text-sm mt-1">Avg. delivery time</p>
        </div>
      </div>
    </section>
  );
}
