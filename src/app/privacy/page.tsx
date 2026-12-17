import type { Metadata } from "next";
import { site } from "@/config/site";
import { PrivacyContent } from "@/components/PrivacyContent";

export const metadata: Metadata = {
  title: `Privacy Policy — ${site.brandName.en}`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
