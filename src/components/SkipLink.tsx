"use client";

import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";

export function SkipLink() {
  const { t } = useLang();
  return (
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-night">
      {t(site.ui.skip)}
    </a>
  );
}
