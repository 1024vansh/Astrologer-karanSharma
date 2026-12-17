"use client";

import Image from "next/image";
import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { visible } from "@/lib/content";
import { DemoBadge, SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "./BrandIcons";

/**
 * WhatsApp review screenshots.
 * image "" = demo placeholder (sirf previewMode mein dikhta hai).
 * Screenshots kisi bhi height ke ho sakte hain — masonry columns mein lagte hain.
 */
export function Reviews() {
  const { t } = useLang();
  const items = visible(site.reviews);
  if (items.length === 0) return null;
  const r = site.reviewsSection;
  return (
    <section id="reviews" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow={r.eyebrow} title={r.heading} intro={r.intro} />
        <ul className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {items.map((rev, i) => (
            <li key={i} className="mb-6 break-inside-avoid">
              <figure className="overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-[0_12px_30px_-20px_rgba(26,18,71,.4)]">
                {rev.image ? (
                  <Image src={rev.image} alt={t(rev.alt)} width={720} height={1280} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" className="h-auto w-full rounded-xl" />
                ) : (
                  <div className="flex aspect-[9/14] flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-line bg-[#efe7dc] p-6 text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-wa text-white">
                      <WhatsAppIcon className="h-7 w-7" />
                    </span>
                    <p className="max-w-[14rem] font-semibold text-muted">{t(r.placeholder)}</p>
                  </div>
                )}
                {rev.draft && (
                  <figcaption className="flex justify-center py-2">
                    <DemoBadge />
                  </figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
