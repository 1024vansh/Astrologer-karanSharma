import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/privacy"].map((p) => ({ url: `${site.domain}${p}` }));
}
