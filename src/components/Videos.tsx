"use client";

import { site } from "@/config/site";
import { getYouTubeId } from "@/lib/youtube";
import { CtaStrip, SectionHeading } from "./SectionHeading";
import { VideoCard } from "./VideoCard";

export function Videos() {
  const v = site.videosSection;
  const videos: readonly (typeof site.videos)[number][] = site.videos;
  if (videos.length === 0) return null;
  return (
    <section id="videos" className="relative overflow-hidden bg-night py-20 text-ivory sm:py-28">
      <div aria-hidden="true" className="stars absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={v.eyebrow} title={v.heading} intro={v.intro} tone="dark" />
        {/* Shorts: mobile par swipe row, tablet/desktop par center-aligned cards */}
        <ul className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-6 sm:overflow-visible sm:px-0">
          {videos.map((vid) => (
            <li key={vid.url} className="w-[64%] shrink-0 snap-start sm:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)]">
              <VideoCard id={getYouTubeId(vid.url)} title={vid.title} description={vid.description} />
            </li>
          ))}
        </ul>
        <CtaStrip text={v.ctaText} tone="dark" source="videos_cta" />
      </div>
    </section>
  );
}
