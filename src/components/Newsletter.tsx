"use client";
import { useState } from "react";

import { useI18n } from "@/lib/i18n";

export default function Newsletter() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    const res = await fetch("/api/subscribe", { method: "POST", body: JSON.stringify({ email }) });
    if (res.ok) setStatus("Subscribed"); else setStatus("Failed");
  };

  return (
    <section className="mx-auto max-w-3xl px-4 md:px-6 py-16">
      <div className="text-center">
        <h3 className="text-2xl md:text-3xl font-bold">{t("newsletter_title")}</h3>
        <p className="opacity-80 mt-1">{t("newsletter_sub")}</p>
      </div>
      <form onSubmit={onSubmit} className="mt-6 flex gap-2">
        <input required type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" className="flex-1 h-11 rounded-md border border-black/10 dark:border-white/10 bg-transparent px-3" />
        <button className="h-11 px-6 rounded-md bg-foreground text-background font-semibold">{t("subscribe")}</button>
      </form>
      {status && <p className="mt-2 text-sm opacity-80">{status}</p>}
    </section>
  );
}
