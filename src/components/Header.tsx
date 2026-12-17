"use client";

import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { WhatsAppIcon } from "./BrandIcons";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { trackWhatsApp, useWhatsAppCta, WhatsAppButton } from "./WhatsAppButton";

/** Header: left mein logo, right mein language switcher + WhatsApp CTA. Koi menu nahi. */
export function Header() {
  const { t } = useLang();
  const cta = useWhatsAppCta();
  return (
    <header className="sticky top-0 z-40 border-b border-line-dark bg-night/95 backdrop-blur-md">
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-2 px-3 sm:h-20 sm:gap-4 sm:px-8">
        <Link href="/" className="shrink-0" aria-label={t(site.brandName)}>
          {/* Full logo (tablet/desktop) */}
          <Image src={site.logo.src} alt={t(site.brandName)} width={site.logo.width} height={site.logo.height} priority className="hidden h-11 w-auto sm:block lg:h-12" />
          {/* Om mark + naam (mobile) */}
          <span className="flex items-center gap-2 sm:hidden">
            <Image src={site.logo.mark} alt="" width={121} height={122} priority className="h-9 w-9 shrink-0" />
            <span className="max-w-[7.5rem] font-serif text-[1rem] leading-[1.1] font-semibold text-gold-light">{t(site.brandName)}</span>
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          {/* Desktop: full label */}
          <span className="hidden lg:block">
            <WhatsAppButton source="header" size="lg" />
          </span>
          {/* Tablet: short label */}
          <span className="hidden sm:block lg:hidden">
            <WhatsAppButton source="header" size="md" label={site.cta.short} />
          </span>
          {/* Mobile: round icon button */}
          <a
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsApp("header_mobile")}
            aria-label={cta.label}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-wa text-white shadow-[0_6px_18px_-6px_rgba(29,168,81,.8)] hover:bg-wa-hover sm:hidden"
          >
            <WhatsAppIcon className="h-6 w-6" />
          </a>
        </div>
      </div>
    </header>
  );
}
