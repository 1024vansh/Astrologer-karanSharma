"use client";

/**
 * Free-slot offer + countdown timer.
 *
 * - Har page open / refresh par timer 04:00 se shuru hota hai.
 * - Ek hi baar chalta hai aur 00:00 par hamesha ke liye ruk jaata hai.
 * - Saare timers (hero + final CTA) isi ek clock se chalte hain, isliye sab
 *   ek saath chalte aur ek saath rukte hain.
 * Settings: site.campaign (src/config/site.ts)
 */

import { createContext, useContext, useEffect, useState } from "react";
import { site } from "@/config/site";

type Campaign = {
  /** Offer abhi chal raha hai? (enabled + slots > 0 + time bacha hai) */
  active: boolean;
  /** Bache hue seconds. */
  remaining: number;
  /** Time khatam ho gaya. */
  expired: boolean;
};

const { enabled, freeSlotsLeft, durationSeconds } = site.campaign;
const configured = enabled && freeSlotsLeft > 0;

const CampaignContext = createContext<Campaign>({ active: configured, remaining: durationSeconds, expired: false });

export function CampaignProvider({ children }: { children: React.ReactNode }) {
  const [remaining, setRemaining] = useState<number>(durationSeconds);

  useEffect(() => {
    if (!configured) return;
    // Page load ka samay = start. Date.now() se hisaab, taaki tab background
    // mein jaane par bhi time sahi rahe.
    const start = Date.now();
    let id = 0;
    const tick = () => {
      const left = Math.max(0, durationSeconds - Math.floor((Date.now() - start) / 1000));
      setRemaining(left);
      if (left === 0) window.clearInterval(id); // 00:00 par permanently stop
    };
    id = window.setInterval(tick, 250);
    return () => window.clearInterval(id);
  }, []);

  const expired = configured && remaining === 0;
  const active = configured && !expired;

  return <CampaignContext.Provider value={{ active, remaining, expired }}>{children}</CampaignContext.Provider>;
}

export function useCampaign() {
  return useContext(CampaignContext);
}

/** 240 -> "04:00" */
export function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
