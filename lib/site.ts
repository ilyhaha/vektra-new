import type { Metadata } from "next";
import { counterpart, localeOf, type Locale } from "./i18n";

/**
 * Публічна адреса сайту для canonical, sitemap.xml, robots.txt і Open Graph.
 * Задайте NEXT_PUBLIC_SITE_URL (наприклад, https://vektra.agency) у змінних середовища.
 * На Vercel без цієї змінної береться основний production-домен проєкту.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/\/+$/, "")}`;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "Vektra";
export const HOME_TITLE = "Розробка сайтів та інтернет-магазинів під ключ - Vektra";
export const SITE_DESCRIPTION =
  "Digital-агенція Vektra: розробка сайтів та інтернет-магазинів під ключ. Стратегія, брендинг, UX/UI дизайн, розробка й автоматизація в одній команді.";

export const EN_HOME_TITLE = "Web Design & Development Agency for Europe & UK - Vektra";
export const EN_SITE_DESCRIPTION =
  "Vektra is a remote digital agency for businesses in Europe and the UK. We design and build websites and online stores: strategy, branding, UX/UI and development.";

export const homeTitle = (locale: Locale) => (locale === "en" ? EN_HOME_TITLE : HOME_TITLE);
export const siteDescription = (locale: Locale) => (locale === "en" ? EN_SITE_DESCRIPTION : SITE_DESCRIPTION);

/** Шляхи, які пошуковики не мають сканувати чи індексувати. */
export const PRIVATE_PATHS = ["/admin", "/api"];

/** Картинка прев’ю посилань у месенджерах і соцмережах. Після заміни дайте файлу нову назву: месенджери кешують за адресою. */
export const DEFAULT_OG_IMAGE = { url: "/images/og.jpg", width: 1200, height: 630, alt: "Vektra Agency" };

type PageMetaInput = {
  title: string;
  description: string;
  /** Шлях сторінки від кореня, наприклад "/services/branding". */
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  /**
   * Адреса цієї ж сторінки іншою мовою. Без поля береться стандартна пара.
   * null — пари немає (стаття чи кейс лише однією мовою), hreflang не ставимо.
   */
  pair?: string | null;
};

/** Взаємні hreflang для пари сторінок. x-default веде на англійську. */
export function languageAlternates(path: string, pair: string): Record<string, string> {
  const [uk, en] = localeOf(path) === "en" ? [pair, path] : [path, pair];
  return { uk, en, "x-default": en };
}

/**
 * Метадані сторінки: canonical, Open Graph і Twitter.
 * Next.js не зливає openGraph батьківського layout з дочірнім, тому кожна сторінка отримує повний набір.
 */
export function pageMeta({ title, description, path, image, imageAlt, type = "website", pair = counterpart(path) }: PageMetaInput): Metadata {
  const locale = localeOf(path);
  const isHome = path === "/" || path === "/en";
  const fullTitle = isHome ? title : `${title} - ${SITE_NAME}`;
  const images = image ? [{ url: image, alt: imageAlt ?? title }] : [DEFAULT_OG_IMAGE];
  return {
    title: isHome ? { absolute: title } : title,
    description,
    alternates: { canonical: path, ...(pair ? { languages: languageAlternates(path, pair) } : {}) },
    openGraph: {
      type,
      locale: locale === "en" ? "en_GB" : "uk_UA",
      ...(pair ? { alternateLocale: locale === "en" ? "uk_UA" : "en_GB" } : {}),
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: images.map((i) => i.url),
    },
  };
}
