"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { site, type L } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";

/** YouTube Shorts card (9:16): pehle thumbnail, click par hi player load hota hai. */
export function VideoCard({ id, title, description }: { id: string | null; title: L; description: L }) {
  const { t } = useLang();
  const [playing, setPlaying] = useState(false);

  return (
    <article>
      <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-gold/35 bg-royal">
        {!id ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-gold">
              <Play className="ml-1 h-6 w-6 fill-current" />
            </span>
            <p className="text-sm text-soft">{t(site.videosSection.missingLink)}</p>
          </div>
        ) : playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
            title={t(title)}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full" aria-label={`${t(site.videosSection.playLabel)}: ${t(title)}`}>
            <Image src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 64vw" className="object-cover" />
            <span className="absolute inset-0 bg-night/25 transition-colors group-hover:bg-night/10" />
            <span className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff0033] text-white shadow-lg">
              <Play className="ml-1 h-7 w-7 fill-current" />
            </span>
          </button>
        )}
      </div>
      <h3 className="mt-4 font-serif text-xl leading-tight sm:text-2xl font-semibold text-gold-light">{t(title)}</h3>
      <p className="mt-2 text-[0.98rem] leading-relaxed text-soft">{t(description)}</p>
    </article>
  );
}
