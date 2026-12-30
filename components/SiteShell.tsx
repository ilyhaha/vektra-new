import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/manrope/wght.css";
import "@/styles/system.css";
import "@/styles/sections.css";
import "@/styles/responsive.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { RequestModal } from "@/components/RequestModal";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { CONTACT } from "@/lib/content";
import { HTML_LANG, localePath, pick, SCHEMA_LANG, type Locale } from "@/lib/i18n";
import {
  DEFAULT_OG_IMAGE,
  homeTitle,
  siteDescription,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

/**
 * Спільна оболонка двох кореневих layout: app/(uk) і app/(en)/en.
 * Canonical тут немає навмисно: його задає кожна сторінка, інакше всі вказували б на головну.
 */
export const shellMetadata = (locale: Locale): Metadata => ({
  metadataBase: new URL(SITE_URL),
  title: { default: homeTitle(locale), template: `%s - ${SITE_NAME}` },
  description: siteDescription(locale),
  applicationName: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: locale === "en" ? "en_GB" : "uk_UA",
    siteName: SITE_NAME,
    title: homeTitle(locale),
    description: siteDescription(locale),
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle(locale),
    description: siteDescription(locale),
    images: [DEFAULT_OG_IMAGE.url],
  },
  formatDetection: { telephone: false, email: false, address: false },
});

// Лише профілі компанії: особисті месенджери в sameAs не додаємо
const SOCIAL_PROFILES = CONTACT.socials
  .map((s) => s.href)
  .filter((href) => /^https?:\/\//.test(href));

const jsonLd = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
      email: CONTACT.email,
      telephone: CONTACT.phone.href.replace("tel:", ""),
      description: siteDescription(locale),
      areaServed: [{ "@type": "Country", name: pick(locale)("Україна", "Ukraine") }, "Worldwide"],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: CONTACT.phone.href.replace("tel:", ""),
        email: CONTACT.email,
        availableLanguage: ["uk", "en"],
      },
      knowsAbout: pick(locale)(
        ["Розробка сайтів", "Розробка інтернет-магазинів", "UX/UI дизайн", "Брендинг", "Автоматизація бізнес-процесів"],
        ["Web development", "Ecommerce website development", "UX/UI design", "Branding", "Business process automation"],
      ),
      ...(SOCIAL_PROFILES.length ? { sameAs: SOCIAL_PROFILES } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}${locale === "en" ? "/en" : ""}/#website`,
      url: locale === "en" ? `${SITE_URL}${localePath("en", "/")}` : SITE_URL,
      name: SITE_NAME,
      inLanguage: SCHEMA_LANG[locale],
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
});

export const shellViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000001",
};

// Стан до появи ставимо до першого малювання. Якщо скрипти не запустилися, сторінка все одно покажеться
const BOOT = `(function(){var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('anim');setTimeout(function(){if(!window.__vk)d.classList.remove('anim')},4000)}})()`;

export function SiteShell({ children, locale }: { children: ReactNode; locale: Locale }) {
  return (
    <html lang={HTML_LANG[locale]} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <meta
          name="p:domain_verify"
          content="2b8b6cb914203f442dcb4012c0743de4"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd(locale)).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <div className="page">
          <Header />
          <main>{children}</main>
          <Footer locale={locale} />
        </div>
        <div className="veil" data-veil aria-hidden="true" />
        <RequestModal />
        <Motion />
        <AnalyticsTracker />
      </body>
    </html>
  );
}
