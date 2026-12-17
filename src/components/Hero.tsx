"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { OfferDisclaimer, OfferTimer } from "./OfferTimer";
import { WhatsAppButton } from "./WhatsAppButton";

export function Hero() {
  const { t } = useLang();
  const { hero, astrologer } = site;
  const headline = t(hero.headline);
  const accent = t(hero.headlineAccent);
  const [before, after] =
    accent && headline.includes(accent)
      ? headline.split(accent)
      : [headline, ""];

  return (
    <section id="top" className="relative overflow-hidden bg-night text-ivory">
      <div aria-hidden="true" className="stars absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="absolute -top-48 -left-40 h-[34rem] w-[34rem] rounded-full bg-royal-3/40 blur-[130px]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pt-8 pb-16 sm:px-8 md:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-24">
        <div>
          {/* 1. Offer + bada WhatsApp button (sabse upar) */}
          <div className="flex flex-col gap-3">
            <OfferTimer />
            <WhatsAppButton
              source="hero"
              size="xl"
              className="w-full sm:w-auto sm:self-start"
            />
            <OfferDisclaimer />
          </div>

          {/* 2. Headline */}
          <h1 className="mt-9 font-serif text-[2.6rem] leading-[1.06] font-semibold sm:text-6xl lg:text-[4.2rem]">
            {before}
            {accent && <em className="text-gold">{accent}</em>}
            {after}
          </h1>

          {/* 3. Description */}
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-soft sm:text-[1.35rem]">
            {t(hero.description)}
          </p>

          {/* 4. Supporting points */}
          <ul className="mt-8 grid gap-3 text-base text-ivory/90 sm:text-[1.05rem]">
            {hero.points.map((p) => (
              <li key={p.en} className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                {t(p)}
              </li>
            ))}
          </ul>
        </div>

        {/* Astrologer photo */}
        <div className="mx-auto w-full max-w-[25rem] lg:max-w-[28rem]">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-t-[14rem] rounded-b-2xl border border-gold/45"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[13rem] rounded-b-xl border border-gold/70 bg-royal">
              <Image
                src={hero.image}
                alt={t(astrologer.name)}
                fill
                priority
                sizes="(min-width: 1024px) 28rem, 90vw"
                className="object-cover"
                style={{ objectPosition: hero.imagePosition }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-night via-night/70 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-center">
                <p className="font-serif text-[1.7rem] leading-tight font-semibold text-ivory">
                  {t(astrologer.name)}
                </p>
                <p className="mt-1 text-sm font-bold tracking-wide text-gold">
                  {t(astrologer.lineage)}
                </p>
                <p className="text-sm text-soft">
                  ({t(astrologer.experience)})
                </p>
              </div>
            </div>
          </div>
          {/* Photo ke neeche WhatsApp button */}
          <WhatsAppButton
            source="hero_photo"
            size="xl"
            fullWidth
            className="mt-8"
          />
        </div>
      </div>
    </section>
  );
}
