import { Handshake, House, LockKeyhole, ShieldCheck, UserCheck, Video } from "lucide-react";
import { WhatsAppIcon } from "./BrandIcons";

/**
 * Why Choose Us ke icons. site.ts mein `icon: "trust"` jaisa naam likho.
 * Naya icon chahiye? https://lucide.dev se naam lo aur yahan add karo.
 */
const icons = {
  trust: Handshake,
  privacy: ShieldCheck,
  convenience: House,
  personal: UserCheck,
  confidential: LockKeyhole,
  whatsapp: WhatsAppIcon,
  online: Video,
} as const;

export type FeatureIconName = keyof typeof icons;

export function FeatureIcon({ name, className = "h-6 w-6" }: { name: FeatureIconName; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" />;
}
