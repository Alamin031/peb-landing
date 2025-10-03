"use client";
import { useI18n } from "@/lib/i18n";

export default function FinalCTA() {
  const { t } = useI18n();
  return (
    <section className="mx-auto max-w-7xl px-4 md:px-6 py-20">
      <div className="rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 p-[2px]">
        <div className="rounded-2xl bg-background p-10 md:p-14 text-center">
          <h3 className="text-3xl md:text-4xl font-extrabold">{t("finalcta_title")}</h3>
          <p className="opacity-80 mt-2">{t("finalcta_sub")}</p>
          <div className="mt-6">
            <a href="#pricing" className="inline-flex items-center justify-center rounded-full bg-foreground text-background px-8 h-12 font-semibold shadow hover:opacity-90">{t("finalcta_button")}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
