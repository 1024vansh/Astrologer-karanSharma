"use client";

import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { formatTime, useCampaign } from "@/i18n/CampaignProvider";

/**
 * "आज 3 Free Consultation slots उपलब्ध · ऑफ़र समाप्त होने में 03:59"
 * Time khatam hone par expiredText dikhata hai. Campaign off ho to kuch nahi.
 */
export function OfferTimer({ tone = "dark", center = false }: { tone?: "light" | "dark"; center?: boolean }) {
  const { t } = useLang();
  const { active, expired, remaining } = useCampaign();
  const c = site.campaign;
  const dark = tone === "dark";

  if (expired) {
    return <p className={`max-w-xl text-[0.95rem] ${center ? "mx-auto text-center" : ""} ${dark ? "text-soft" : "text-muted"}`}>{t(c.expiredText)}</p>;
  }
  if (!active) return null;

  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${center ? "justify-center" : ""}`}>
      <span className={`inline-flex items-center gap-2 text-[0.95rem] font-bold ${dark ? "text-gold-light" : "text-royal"}`}>
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-wa-bright opacity-60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-wa-bright" />
        </span>
        {t(c.slotsText).replace("{n}", String(c.freeSlotsLeft))}
      </span>
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-semibold ${dark ? "border-gold/40 bg-white/5 text-soft" : "border-line bg-white text-muted"}`}
        aria-live="off"
      >
        {t(c.timerLabel)}
        <span className={`font-mono text-base font-bold tabular-nums ${dark ? "text-gold-light" : "text-royal"}`} role="timer">
          {formatTime(remaining)}
        </span>
      </span>
    </div>
  );
}

export function OfferDisclaimer({ tone = "dark" }: { tone?: "light" | "dark" }) {
  const { t } = useLang();
  const { active } = useCampaign();
  if (!active) return null;
  return <p className={`text-xs ${tone === "dark" ? "text-soft/70" : "text-muted"}`}>{t(site.campaign.disclaimer)}</p>;
}
