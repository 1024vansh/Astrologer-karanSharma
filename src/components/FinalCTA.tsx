"use client";

import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { OfferDisclaimer, OfferTimer } from "./OfferTimer";
import { WhatsAppButton } from "./WhatsAppButton";

export function FinalCTA() {
  const { t } = useLang();
  const { finalCta } = site;
  return (
    <section id="contact" className="relative overflow-hidden bg-royal px-5 py-20 sm:px-8 sm:py-28">
      <div aria-hidden="true" className="stars absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-4xl rounded-3xl border border-gold/50 bg-night/40 px-6 py-14 text-center sm:px-14 sm:py-18">
        <h2 className="font-serif text-4xl leading-tight font-semibold text-ivory sm:text-[3.4rem]">{t(finalCta.headline)}</h2>
        <p className="mx-auto mt-6 max-w-2xl text-xl leading-relaxed text-soft">{t(finalCta.text)}</p>
        <div className="mt-10 flex flex-col items-center gap-4">
          <OfferTimer center />
          <WhatsAppButton source="final_cta" size="xl" className="w-full sm:w-auto" />
          <OfferDisclaimer />
        </div>
        <div className="mt-10 flex flex-col items-center gap-1 border-t border-gold/25 pt-8 text-[1.05rem]">
          <p className="font-bold text-gold-light">{t(site.contact.availability)}</p>
          <p className="text-soft">{t(site.confidentiality)}</p>
        </div>
      </div>
    </section>
  );
}
