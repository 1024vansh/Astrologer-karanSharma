"use client";

import Image from "next/image";
import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { WhatsAppButton } from "./WhatsAppButton";

/** Astrologer profile — naam, lineage, anubhav, expertise, parichay. */
export function About() {
  const { t } = useLang();
  const { about, astrologer } = site;
  return (
    <section id="about" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-md lg:mx-0">
          <div aria-hidden="true" className="absolute -inset-3 rounded-2xl border border-gold/60" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-royal">
            <Image src={about.image} alt={t(astrologer.name)} fill sizes="(min-width: 1024px) 35vw, 90vw" className="object-cover" style={{ objectPosition: about.imagePosition }} />
          </div>
        </div>

        <div>
          <p className="mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] text-gold-deep">
            <span className="rule" aria-hidden="true" />
            {t(about.eyebrow)}
          </p>
          <h2 className="font-serif text-4xl leading-tight font-semibold text-royal sm:text-5xl">{t(astrologer.name)}</h2>
          <p className="mt-3 text-lg font-bold text-gold-deep">
            {t(astrologer.lineage)} <span className="font-semibold text-muted">({t(astrologer.experience)})</span>
          </p>

          {about.paragraphs.map((p) => (
            <p key={p.en} className="mt-5 text-lg leading-relaxed text-ink/85">{t(p)}</p>
          ))}

          <h3 className="mt-10 text-sm font-bold uppercase tracking-[0.18em] text-gold-deep">{t(about.expertiseHeading)}</h3>
          <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {astrologer.expertise.map((e) => (
              <li key={e.en} className="flex gap-3 border-b border-line pb-3 text-[1.05rem] font-semibold text-royal">
                <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                {t(e)}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <WhatsAppButton source="about" size="xl" className="w-full sm:w-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
