import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PageEffects } from "@/components/layout/page-effects";
import { JsonLd } from "@/components/seo/json-ld";
import { Metrika } from "@/components/seo/metrika";
import { absoluteUrl, messengers, site } from "@/config/site";

// Заголовки — Manrope (геометрический гротеск, полноценная кириллица),
// текст — Inter: де-факто стандарт интерфейсной типографики.
const manrope = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-manrope", display: "swap" });
const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter", display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f2ec",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: absoluteUrl(),
      logo: absoluteUrl("/icon.svg"),
      description: site.description,
      email: site.email,
      telephone: site.phone.e164,
      ...(messengers.length > 0 && { sameAs: messengers.map((m) => m.href) }),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: absoluteUrl(),
      name: site.name,
      inLanguage: "ru-RU",
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" className={`${manrope.variable} ${inter.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Перейти к содержимому
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <PageEffects />
        <JsonLd data={siteSchema} />
        <Metrika />
      </body>
    </html>
  );
}
