/** Спільний контент сайту потрібною мовою: меню, послуги, цифри, процес, відгуки, FAQ, ціни, команда. */
import en from "./en/content.json";
import { APPROACH, FAQ, NAV, PRICING, PROCESS, REQUEST_TYPES, REVIEWS, SERVICES, STATS } from "./content";
import { localePath, type Locale } from "./i18n";
import { TEAM } from "./team";

const UK = { NAV, SERVICES, REQUEST_TYPES, STATS, APPROACH, PROCESS, REVIEWS, FAQ, PRICING, TEAM };
export type SiteContent = typeof UK;

const EN = {
  ...en,
  NAV: en.NAV.map((n) => ({ ...n, href: localePath("en", n.href) })),
} as unknown as SiteContent;

export const siteContent = (locale: Locale): SiteContent => (locale === "en" ? EN : UK);
