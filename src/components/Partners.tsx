"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const logos = [
  { src: "/vercel.svg", w: 90, h: 20 },
  { src: "/next.svg", w: 90, h: 20 },
  { src: "/globe.svg", w: 90, h: 20 },
  { src: "/window.svg", w: 90, h: 20 },
  { src: "/file.svg", w: 90, h: 20 },
];

export default function Partners() {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let id: any;
    const tick = () => {
      if (!paused) {
        el.scrollBy({ left: 1, behavior: "auto" });
        if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) el.scrollTo({ left: 0 });
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [paused]);
  return (
    <section className="mx-auto max-w-7xl px-4 md:px-6 py-10">
      <div className="rounded-xl border border-black/10 dark:border-white/10 p-4 bg-background/60">
        <div className="text-center text-sm opacity-70 mb-3">Trusted by customers using top providers</div>
        <div ref={ref} onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} className="overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-10 min-w-max px-2">
            {[...logos, ...logos].map((l, i) => (
              <div key={i} className="shrink-0 opacity-80 hover:opacity-100 transition">
                <Image src={l.src} alt="" width={l.w} height={l.h} className="dark:invert" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
