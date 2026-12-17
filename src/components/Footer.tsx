"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { whatsappLink } from "@/lib/whatsapp";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./BrandIcons";

export function Footer() {
  const { t } = useLang();
  const { contact, social, footer } = site;
  const socials = [
    { href: social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: whatsappLink(t(site.messages.general)), label: "WhatsApp", Icon: WhatsAppIcon },
  ].filter((s) => s.href);

  return (
    <footer className="bg-night pt-16 pb-28 text-soft sm:pb-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1.2fr]">
          <div>
            <Image src={site.logo.src} alt={t(site.brandName)} width={site.logo.width} height={site.logo.height} className="h-12 w-auto" />
            <p className="mt-5 max-w-sm leading-relaxed">{t(footer.tagline)}</p>
            <h2 className="mt-8 text-sm font-bold uppercase tracking-[0.16em] text-gold">{t(footer.followHeading)}</h2>
            <ul className="mt-4 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold-light transition-colors hover:border-gold hover:bg-gold hover:text-night">
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label={t(footer.linksHeading)}>
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-gold">{t(footer.linksHeading)}</h2>
            <ul className="mt-4 space-y-3">
              {footer.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-gold-light">{t(l.label)}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-gold">{t(footer.contactHeading)}</h2>
            <ul className="mt-4 space-y-4">
              <li className="flex gap-3">
                <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 text-wa-bright" />
                <a href={whatsappLink(t(site.messages.general))} target="_blank" rel="noopener noreferrer" className="font-semibold text-ivory hover:text-gold-light">WhatsApp: {contact.phoneDisplay}</a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <a href={`tel:${contact.phoneLink}`} className="hover:text-gold-light">{contact.phoneDisplay}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <a href={`mailto:${contact.email}`} className="break-all hover:text-gold-light">{contact.email}</a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                {t(contact.address)}
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                {t(contact.availability)}
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 max-w-3xl text-sm leading-relaxed text-soft/70">{t(footer.disclaimer)}</p>
        <p className="mt-2 text-sm text-soft/70">{t(site.confidentiality)}</p>
        <div className="mt-8 border-t border-white/10 pt-8 text-sm">
          <p>{t(footer.copyright)}</p>
        </div>
      </div>
    </footer>
  );
}
