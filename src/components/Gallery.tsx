"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { CtaStrip, SectionHeading } from "./SectionHeading";

/**
 * Photo slider (bina kisi library ke): CSS scroll-snap + arrows + dots.
 * Mobile par swipe, desktop par arrows. Photos: site.gallery
 */
export function Gallery() {
  const { t } = useLang();
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const items: readonly (typeof site.gallery)[number][] = site.gallery;

  // Konsi slide dikh rahi hai, scroll position se nikaalo
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 1;
      setIndex(Math.round(el.scrollLeft / (w + 24)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = useCallback(
    (i: number) => {
      const el = track.current;
      const slide = el?.children[Math.max(0, Math.min(items.length - 1, i))] as HTMLElement | undefined;
      if (el && slide) el.scrollTo({ left: slide.offsetLeft - el.offsetLeft, behavior: "smooth" });
    },
    [items.length],
  );

  if (items.length === 0) return null;

  return (
    <section id="gallery" className="bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={site.gallerySection.eyebrow} title={site.gallerySection.heading} />

        <div className="relative mt-12">
          <ul ref={track} className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth" aria-roledescription="carousel">
            {items.map((g, i) => (
              <li key={g.src + i} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]" aria-label={`${t(site.ui.slide)} ${i + 1} / ${items.length}`}>
                <figure>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-royal">
                    <Image
                      src={g.src}
                      alt={t(g.caption) ? `${t(site.astrologer.name)} — ${t(g.caption)}` : t(site.astrologer.name)}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 82vw"
                      className="object-cover"
                      // Optional `position` (site.ts) decides which part of the photo stays visible
                      style={{ objectPosition: "position" in g ? String(g.position) : "50% 20%" }}
                    />
                  </div>
                  {t(g.caption) && <figcaption className="mt-3 text-center text-[0.95rem] text-muted">{t(g.caption)}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>

          {items.length > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button type="button" onClick={() => go(index - 1)} disabled={index <= 0} aria-label={t(site.ui.prev)} className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 text-royal transition-colors hover:bg-royal hover:text-ivory disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-royal">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex gap-2">
                {items.map((_, i) => (
                  <button key={i} type="button" onClick={() => go(i)} aria-label={`${t(site.ui.slide)} ${i + 1}`} aria-current={i === index} className={`h-2.5 rounded-full transition-all ${i === index ? "w-7 bg-gold-deep" : "w-2.5 bg-line"}`} />
                ))}
              </div>
              <button type="button" onClick={() => go(index + 1)} disabled={index >= items.length - 1} aria-label={t(site.ui.next)} className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 text-royal transition-colors hover:bg-royal hover:text-ivory disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-royal">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        <CtaStrip text={site.gallerySection.ctaText} source="gallery_cta" />
      </div>
    </section>
  );
}
