"use client";

import { Plus } from "lucide-react";
import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { CtaStrip, SectionHeading } from "./SectionHeading";

export function FAQ() {
  const { t } = useLang();
  const f = site.faqSection;
  return (
    <section id="faq" className="bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading eyebrow={f.eyebrow} title={f.heading} />
        <div className="mt-12 space-y-3">
          {site.faqs.map((item) => (
            <details key={item.q.en} className="rounded-xl border border-line bg-white px-5 open:border-gold sm:px-6">
              <summary className="flex cursor-pointer items-center justify-between gap-5 py-5 text-lg font-bold text-royal sm:text-xl">
                {t(item.q)}
                <Plus className="faq-icon h-6 w-6 shrink-0 text-gold-deep transition-transform duration-200" aria-hidden="true" />
              </summary>
              <p className="pb-6 text-[1.05rem] leading-relaxed text-muted">{t(item.a)}</p>
            </details>
          ))}
        </div>
        <CtaStrip text={f.ctaText} source="faq_cta" />
      </div>
    </section>
  );
}
