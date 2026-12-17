import { site } from "@/config/site";

/** Central WhatsApp number se wa.me link banata hai. */
export function whatsappLink(message: string): string {
  const number = site.contact.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
