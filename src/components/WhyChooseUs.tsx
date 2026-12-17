"use client";

import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { FeatureIcon } from "./FeatureIcon";
import { SectionHeading } from "./SectionHeading";

/** Icon ka gol gold badge — values aur blocks dono mein same style. */
function IconBadge({ name, whatsapp = false }: { name: Parameters<typeof FeatureIcon>[0]["name"]; whatsapp?: boolean }) {
  return (
    <span
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border ${
        whatsapp ? "border-wa-bright/60 bg-wa text-white" : "border-gold/50 bg-gold/10 text-gold"
      }`}
    >
      <FeatureIcon name={name} className="h-6 w-6" />
    </span>
  );
}

export function WhyChooseUs() {
  const { t } = useLang();
  const w = site.whyChoose;
  return (
    <section id="why-us" className="relative overflow-hidden bg-royal py-20 text-ivory sm:py-28">
      <div aria-hidden="true" className="stars absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={w.eyebrow} title={w.heading} tone="dark" />

        {/* 3 core values */}
        <ul className="mt-12 grid gap-4 sm:grid-cols-3">
          {w.values.map((v) => (
            <li key={v.title.en} className="rounded-2xl border border-gold/35 bg-white/[0.04] px-6 py-8 text-center">
              <div className="flex items-center justify-center gap-3">
                <IconBadge name={v.icon} />
                <p className="font-serif text-4xl font-semibold text-gold sm:text-[2.6rem]">{t(v.title)}</p>
              </div>
              <p className="mt-4 text-[1.05rem] text-soft">{t(v.text)}</p>
            </li>
          ))}
        </ul>

        {/* 4 feature cards — icon + text, no images */}
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {w.blocks.map((b) => (
            <li key={b.title.en} className="flex gap-5 rounded-2xl border border-line-dark bg-night/50 p-6 sm:p-7">
              <IconBadge name={b.icon} whatsapp={b.icon === "whatsapp"} />
              <div>
                <h3 className="font-serif text-2xl leading-tight font-semibold text-gold-light">{t(b.title)}</h3>
                <p className="mt-2 text-[1.05rem] leading-relaxed text-soft">{t(b.text)}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-12 text-center text-lg font-semibold text-gold-light">
          {t(site.confidentiality)} <span className="text-soft">· {t(site.contact.availability)}</span>
        </p>
      </div>
    </section>
  );
}
