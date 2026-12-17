"use client";

import Link from "next/link";
import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { whatsappLink } from "@/lib/whatsapp";
import { Header } from "./Header";
import { Footer } from "./Footer";

/** /privacy page — content: site.privacy (dono bhashaon mein). */
export function PrivacyContent() {
  const { t } = useLang();
  const p = site.privacy;
  return (
    <>
      <Header />
      <main id="main" className="bg-ivory">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
          <Link href="/" className="text-sm font-semibold text-gold-deep hover:text-royal">{t(site.ui.backHome)}</Link>
          <h1 className="mt-6 font-serif text-5xl font-semibold text-royal">{t(p.title)}</h1>
          <p className="mt-3 text-sm text-muted">{t(site.brandName)} · {t(p.updated)}</p>
          <div className="mt-10 space-y-9">
            {p.sections.map((s) => (
              <section key={s.heading.en}>
                <h2 className="font-serif text-2xl font-semibold text-royal sm:text-3xl">{t(s.heading)}</h2>
                <p className="mt-3 text-lg leading-relaxed text-ink/85">{t(s.body)}</p>
              </section>
            ))}
            <section className="rounded-xl border border-line bg-white p-6 text-lg">
              <p>
                WhatsApp:{" "}
                <a className="font-semibold text-wa hover:underline" href={whatsappLink(t(site.messages.other))} target="_blank" rel="noopener noreferrer">{site.contact.phoneDisplay}</a>
              </p>
              <p className="mt-1">
                Email: <a className="font-semibold text-royal hover:underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
