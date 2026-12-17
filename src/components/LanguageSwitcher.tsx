"use client";

import { site, type Lang } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";

const options: { value: Lang; label: string }[] = [
  { value: "hi", label: "हिंदी" },
  { value: "en", label: "English" },
];

/** हिंदी | English pill toggle (reference screenshot ke hisaab se). */
export function LanguageSwitcher() {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t(site.ui.langSwitch)} className="inline-flex items-center rounded-full border border-[#d5dce5] bg-[#eef2f7] p-[3px] shadow-sm">
      {options.map((o) => {
        const on = lang === o.value;
        return (
          <button
            key={o.value}
            type="button"
            lang={o.value}
            aria-pressed={on}
            onClick={() => setLang(o.value)}
            className={`rounded-full px-3 py-1 text-[13px] leading-5 font-bold transition-colors sm:px-3.5 sm:text-sm ${
              on ? "bg-[#f97316] text-white shadow-sm" : "text-[#334155] hover:text-[#0f172a]"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
