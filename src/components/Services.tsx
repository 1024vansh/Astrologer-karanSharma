"use client";

import Image from "next/image";
import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { CtaStrip, SectionHeading } from "./SectionHeading";
import { WhatsAppButton } from "./WhatsAppButton";

export function Services() {
  const { t } = useLang();
  const s = site.servicesSection;
  return (
    <section id="services" className="bg-ivory pt-20 pb-20 sm:pt-28 sm:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={s.eyebrow} title={s.heading} intro={s.intro} />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {site.services.map((svc) => (
            <li key={svc.title.en} className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-300 hover:shadow-[0_20px_45px_-22px_rgba(26,18,71,.45)]">
              <div className="relative aspect-[16/10] overflow-hidden bg-royal">
                <Image src={svc.image} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-serif text-[1.75rem] leading-tight font-semibold text-royal">{t(svc.title)}</h3>
                <p className="mt-3 flex-1 text-[1.05rem] leading-relaxed text-muted">{t(svc.description)}</p>
                <WhatsAppButton source={`service_${svc.title.en.toLowerCase().replace(/[^a-z]+/g, "_")}`} message={svc.message} label={site.cta.service} size="md" fullWidth className="mt-6" />
              </div>
            </li>
          ))}
        </ul>

        <CtaStrip text={s.midCtaText} source="services_cta" />
      </div>
    </section>
  );
}
