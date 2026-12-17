import { site } from "@/config/site";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Credentials } from "@/components/Credentials";
import { Services } from "@/components/Services";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { About } from "@/components/About";
import { Gallery } from "@/components/Gallery";
import { Videos } from "@/components/Videos";
import { Reviews } from "@/components/Reviews";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { StickyWhatsApp } from "@/components/StickyWhatsApp";
import { SkipLink } from "@/components/SkipLink";
import { CampaignProvider } from "@/i18n/CampaignProvider";

/** Section order yahan badlo. */
export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        name: site.brandName.en,
        url: site.domain,
        image: `${site.domain}${site.hero.image}`,
        description: site.seo.description,
        telephone: `+${site.contact.whatsappNumber}`,
        email: site.contact.email,
        address: { "@type": "PostalAddress", addressLocality: "Amritsar", addressRegion: "Punjab", addressCountry: "IN" },
        openingHours: "Mo-Su 00:00-23:59",
        founder: { "@type": "Person", name: site.astrologer.name.en, jobTitle: "Astrologer" },
      },
      {
        "@type": "FAQPage",
        mainEntity: site.faqs.map((f) => ({ "@type": "Question", name: f.q.hi, acceptedAnswer: { "@type": "Answer", text: f.a.hi } })),
      },
    ],
  };

  return (
    // CampaignProvider yahan hai (layout mein nahi), taaki landing page har baar
    // khulne par timer 04:00 se shuru ho.
    <CampaignProvider>
      <SkipLink />
      <Header />
      <main id="main">
        <Hero />
        <Credentials />
        <Services />
        <WhyChooseUs />
        <About />
        <Gallery />
        <Videos />
        <Reviews />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyWhatsApp />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </CampaignProvider>
  );
}
