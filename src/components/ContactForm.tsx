"use client";
import { useState } from "react";

import { useI18n } from "@/lib/i18n";

export default function ContactForm() {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: "", email: "", country: "", payment: "Card", quantity: 1 });
  const [submitted, setSubmitted] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === 'quantity' ? Number(value) : value }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email) || !form.country) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="mx-auto max-w-3xl px-4 md:px-6 py-16">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center">{t("contact_title")}</h2>
      <form onSubmit={onSubmit} className="mt-8 grid gap-4">
        <div className="grid md:grid-cols-2 gap-4">
          <input name="name" required placeholder={t("contact_name")} value={form.name} onChange={onChange} className="h-11 rounded-md border border-black/10 dark:border-white/10 bg-transparent px-3" />
          <input name="email" required type="email" placeholder={t("contact_email")} value={form.email} onChange={onChange} className="h-11 rounded-md border border-black/10 dark:border-white/10 bg-transparent px-3" />
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <input name="country" required placeholder={t("contact_country")} value={form.country} onChange={onChange} className="h-11 rounded-md border border-black/10 dark:border-white/10 bg-transparent px-3" />
          <select name="payment" value={form.payment} onChange={onChange} className="h-11 rounded-md border border-black/10 dark:border-white/10 bg-transparent px-3" aria-label={t("contact_payment")}>
            <option>Card</option>
            <option>PayPal</option>
            <option>Crypto</option>
          </select>
          <select name="quantity" value={form.quantity} onChange={onChange} className="h-11 rounded-md border border-black/10 dark:border-white/10 bg-transparent px-3" aria-label={t("contact_quantity")}>
            {Array.from({length:10},(_,i)=>i+1).map(n=> <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
        <button className="h-11 rounded-md bg-foreground text-background font-semibold">{t("contact_submit")}</button>
        {submitted && <p className="text-sm opacity-80">Thank you! We'll reach out to complete your purchase.</p>}
        <p className="text-xs opacity-70">Payments are processed securely. Integration with gateway can be added in production.</p>
      </form>
    </section>
  );
}
