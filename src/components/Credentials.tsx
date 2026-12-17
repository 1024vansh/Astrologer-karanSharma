"use client";

import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";

/** 4 credential cards (Qualification, Languages, Experience, Countries). */
export function Credentials() {
  const { t } = useLang();
  return (
    <section aria-label={t(site.about.eyebrow)} className="relative z-10 bg-ivory">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ul className="-mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {site.credentials.map((c) => (
            <li key={c.label.en} className="rounded-2xl border border-line bg-white px-4 py-6 text-center shadow-[0_12px_30px_-18px_rgba(26,18,71,.35)] sm:px-6 sm:py-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-deep sm:text-sm">{t(c.label)}</p>
              <span aria-hidden="true" className="mx-auto mt-3 block h-px w-8 bg-gold" />
              <p className="mt-3 font-serif text-xl leading-snug font-semibold text-royal sm:text-2xl">{t(c.value)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
