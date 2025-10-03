"use client";
import { useEffect, useMemo, useState } from "react";

export default function Countdown() {
  const [deadline, setDeadline] = useState<number | null>(null);
  const [time, setTime] = useState(0);

  useEffect(() => {
    setDeadline(Date.now() + 1000 * 60 * 60 * 24 * 3);
  }, []);

  useEffect(() => {
    if (!deadline) return;
    setTime(deadline - Date.now());
    const id = setInterval(() => setTime(deadline - Date.now()), 1000);
    return () => clearInterval(id);
  }, [deadline]);

  const s = Math.max(0, Math.floor(time / 1000));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;

  return (
    <section className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      <div className="rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 p-[2px]">
        <div className="rounded-2xl bg-background p-8 md:p-12 grid gap-6 md:grid-cols-2 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold">Limited-time discount</h3>
            <p className="opacity-90 mt-1">Grab exclusive savings before the timer runs out.</p>
          </div>
          <div className="flex items-center gap-3 justify-start md:justify-end">
            {[{label:'D',v:d},{label:'H',v:h},{label:'M',v:m},{label:'S',v:sec}].map(t => (
              <div key={t.label} className="text-center">
                <div className="h-16 w-16 rounded-xl bg-black/5 dark:bg-white/5 flex items-center justify-center text-2xl font-extrabold">{String(t.v).padStart(2,'0')}</div>
                <div className="text-xs mt-1 opacity-80">{t.label}</div>
              </div>
            ))}
            <a href="#pricing" className="ml-4 inline-flex items-center justify-center rounded-full bg-foreground text-background px-6 h-11 font-semibold shadow-sm hover:opacity-90">Claim Offer</a>
          </div>
        </div>
      </div>
    </section>
  );
}
