"use client";

import { site, type L } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { WhatsAppButton } from "./WhatsAppButton";

/** Section ka eyebrow + heading + intro. tone="dark" = dark background par. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "center",
  as: Tag = "h2",
}: {
  eyebrow?: L;
  title: L;
  intro?: L;
  tone?: "light" | "dark";
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  const { t } = useLang();
  const dark = tone === "dark";
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className={`mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] ${center ? "justify-center" : ""} ${dark ? "text-gold" : "text-gold-deep"}`}>
          <span className="rule" aria-hidden="true" />
          {t(eyebrow)}
          {center && <span className="rule" aria-hidden="true" />}
        </p>
      )}
      <Tag className={`font-serif text-4xl leading-[1.12] font-semibold sm:text-5xl ${dark ? "text-ivory" : "text-royal"}`}>{t(title)}</Tag>
      {intro && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-soft" : "text-muted"}`}>{t(intro)}</p>}
    </div>
  );
}

export function DemoBadge({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { t } = useLang();
  return (
    <span
      className={`inline-block rounded-full border border-dashed px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-widest ${tone === "dark" ? "border-gold/60 text-gold" : "border-gold-deep/60 text-gold-deep"}`}
      title="Demo content — replace in src/config/site.ts (hidden when previewMode is false)"
    >
      {t(site.ui.demo)}
    </span>
  );
}

/** Sections ke beech repeat hone wali WhatsApp CTA line. */
export function CtaStrip({ text, tone = "light", source }: { text: L; tone?: "light" | "dark"; source: string }) {
  const { t } = useLang();
  return (
    <div className="mt-14 flex flex-col items-center gap-4 text-center">
      <p className={`font-serif text-2xl sm:text-3xl ${tone === "dark" ? "text-ivory" : "text-royal"}`}>{t(text)}</p>
      <WhatsAppButton source={source} size="xl" className="w-full sm:w-auto" />
    </div>
  );
}
