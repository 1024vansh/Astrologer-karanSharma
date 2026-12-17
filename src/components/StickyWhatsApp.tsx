"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { WhatsAppIcon } from "./BrandIcons";
import { trackWhatsApp, useWhatsAppCta } from "./WhatsAppButton";

/**
 * Mobile: neeche full-width WhatsApp bar. Desktop: right-bottom gol button.
 * Hero ke baad scroll karne par dikhta hai.
 */
export function StickyWhatsApp() {
  const { t } = useLang();
  const cta = useWhatsAppCta();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const state = show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0";

  return (
    <>
      <div className={`fixed inset-x-0 bottom-0 z-30 border-t border-gold/30 bg-night/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-all duration-300 sm:hidden ${state}`}>
        <a href={cta.href} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsApp("sticky_bar")} className="flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-wa px-4 text-center text-[1.05rem] font-extrabold text-white hover:bg-wa-hover">
          <WhatsAppIcon className="h-6 w-6 shrink-0" />
          <span>{cta.label}</span>
        </a>
      </div>
      <a
        href={cta.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsApp("floating")}
        aria-label={`${t(site.brandName)} — ${cta.label}`}
        className={`fixed right-6 bottom-6 z-30 hidden h-16 w-16 items-center justify-center rounded-full bg-wa-bright text-white shadow-[0_0_0_6px_rgba(37,211,102,.18),0_12px_30px_-6px_rgba(37,211,102,.6)] transition-all duration-300 hover:scale-105 sm:flex ${state}`}
      >
        <WhatsAppIcon className="h-8 w-8" />
      </a>
    </>
  );
}
