"use client";
import Image from "next/image";

import { useI18n } from "@/lib/i18n";

export default function Hero() {
  const { t } = useI18n();
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(1500px_800px_at_50%_-200px,#818cf8_0%,transparent_60%)] opacity-30 dark:opacity-40" />
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-16 md:py-24 grid gap-10 md:grid-cols-2 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">{t("hero_title")}</h1>
          <p className="text-lg opacity-80">{t("hero_sub")}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#pricing" className="inline-flex items-center justify-center rounded-full bg-foreground text-background px-6 h-11 font-semibold shadow-sm hover:opacity-90 transition">{t("cta_buy")}</a>
            <a href="#how" className="inline-flex items-center justify-center rounded-full border border-black/10 dark:border-white/10 px-6 h-11 font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition">{t("cta_learn")}</a>
          </div>
          <div className="flex items-center gap-6 pt-2 text-sm opacity-80">
            <div className="flex items-center gap-2"><svg className="h-5 w-5 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>Trusted by 10,000+ users</div>
            <div className="flex items-center gap-2"><svg className="h-5 w-5 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>Instant delivery</div>
          </div>
        </div>
        <div className="relative h-[320px] md:h-[420px]">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative aspect-[4/3] w-[90%] max-w-[460px] rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 p-[2px] shadow-lg animate-float">
              <div className="rounded-2xl h-full w-full bg-background p-6 grid">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-10 w-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/40 inline-flex items-center justify-center text-indigo-600">P</span>
                    <div>
                      <p className="text-sm font-semibold">Perplexity Premium</p>
                      <p className="text-xs opacity-70">12 months access</p>
                    </div>
                  </div>
                  <span className="text-xs rounded-full px-2 py-1 bg-indigo-600/10 text-indigo-600">Instant</span>
                </div>
                <div className="mt-auto grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg border border-black/10 dark:border-white/10 p-3">
                    <p className="opacity-70">Region</p>
                    <p className="font-semibold">Worldwide</p>
                  </div>
                  <div className="rounded-lg border border-black/10 dark:border-white/10 p-3">
                    <p className="opacity-70">Delivery</p>
                    <p className="font-semibold">Email</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Image src="/next.svg" alt="Next" width={120} height={26} className="absolute bottom-3 right-3 opacity-50 dark:invert" />
        </div>
      </div>
    </section>
  );
}
