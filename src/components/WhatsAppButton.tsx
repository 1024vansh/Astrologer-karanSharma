"use client";

import { site, type L, type MessageKey } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { useCampaign } from "@/i18n/CampaignProvider";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./BrandIcons";

type Size = "md" | "lg" | "xl";

const sizes: Record<Size, string> = {
  md: "min-h-12 px-5 text-base gap-2.5",
  lg: "min-h-14 px-7 text-lg gap-3",
  xl: "min-h-16 px-5 sm:px-9 text-[1.15rem] sm:text-xl gap-3",
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

/** Analytics (GTM / GA4 / Meta Pixel) — sirf tab chalta hai jab installed ho. */
export function trackWhatsApp(source: string) {
  try {
    window.dataLayer?.push({ event: "whatsapp_click", cta_source: source });
    window.gtag?.("event", "whatsapp_click", { cta_source: source });
    window.fbq?.("track", "Contact", { content_name: source });
  } catch {
    /* analytics optional */
  }
}

/**
 * Hook: kisi button ka label + link.
 * message na diya ho to "primary" CTA: offer chal raha ho to Free Consultation,
 * warna normal WhatsApp CTA.
 */
export function useWhatsAppCta(message?: MessageKey, label?: L) {
  const { t } = useLang();
  const { active } = useCampaign();
  const msgKey: MessageKey = message ?? (active ? "free" : "general");
  const text = label ?? (active ? site.cta.free : site.cta.normal);
  return { label: t(text), href: whatsappLink(t(site.messages[msgKey])) };
}

/** Website ka har WhatsApp button yahi component use karta hai. */
export function WhatsAppButton({
  source,
  message,
  label,
  size = "lg",
  className = "",
  fullWidth = false,
}: {
  source: string;
  message?: MessageKey;
  label?: L;
  size?: Size;
  className?: string;
  fullWidth?: boolean;
}) {
  const cta = useWhatsAppCta(message, label);
  return (
    <a
      href={cta.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsApp(source)}
      data-cta={source}
      className={`inline-flex items-center justify-center rounded-full bg-wa py-3 text-center font-extrabold text-white shadow-[0_8px_24px_-8px_rgba(29,168,81,.7)] transition-colors duration-200 hover:bg-wa-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wa-bright ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      <WhatsAppIcon className={size === "md" ? "h-5 w-5 shrink-0" : "h-6 w-6 shrink-0"} />
      <span>{cta.label}</span>
    </a>
  );
}
