import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/config/site";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import "./globals.css";

// Latin fonts
const cormorant = localFont({
  variable: "--font-cormorant",
  display: "swap",
  src: [
    { path: "../fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/cormorant-garamond-latin-500-italic.woff2", weight: "500", style: "italic" },
    { path: "../fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/cormorant-garamond-latin-600-italic.woff2", weight: "600", style: "italic" },
  ],
});
const manrope = localFont({ variable: "--font-manrope", display: "swap", src: "../fonts/manrope-latin-wght-normal.woff2", weight: "200 800" });

// Devanagari (Hindi) fonts — Latin fonts ke saath fallback stack mein
const tiro = localFont({
  variable: "--font-tiro",
  display: "swap",
  src: [
    { path: "../fonts/tiro-devanagari-hindi-devanagari-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/tiro-devanagari-hindi-devanagari-400-italic.woff2", weight: "400", style: "italic" },
  ],
});
const mukta = localFont({
  variable: "--font-mukta",
  display: "swap",
  src: [
    { path: "../fonts/mukta-devanagari-400-normal.woff2", weight: "400" },
    { path: "../fonts/mukta-devanagari-600-normal.woff2", weight: "600" },
    { path: "../fonts/mukta-devanagari-700-normal.woff2", weight: "700" },
    { path: "../fonts/mukta-devanagari-800-normal.woff2", weight: "800" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: site.seo.title,
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.brandName.en,
    title: site.seo.title,
    description: site.seo.description,
    locale: "hi_IN",
    alternateLocale: ["en_IN"],
    images: [{ url: site.seo.ogImage, width: 1200, height: 630, alt: site.brandName.en }],
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description, images: [site.seo.ogImage] },
  icons: { icon: "/icon.png" },
};

export const viewport: Viewport = { themeColor: "#0e0a28" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.defaultLang} className={`${cormorant.variable} ${manrope.variable} ${tiro.variable} ${mukta.variable} antialiased`}>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
