import Link from "next/link";
import type { Locale } from "@/lib/i18n";

/** Мова контенту в адмінці задається параметром ?lang=en; без нього редагується українська версія. */
export const adminLocale = (lang?: string): Locale => (lang === "en" ? "en" : "uk");
export const langQuery = (locale: Locale) => (locale === "en" ? "&lang=en" : "");

export function LangTabs({ base, item, locale }: { base: string; item?: string; locale: Locale }) {
  const href = (l: Locale) => `${base}?${item ?? ""}${langQuery(l)}`;
  return (
    <nav className="admin-service-tabs" aria-label="Мова контенту">
      <Link className={locale === "uk" ? "is-active" : ""} href={href("uk")}>UA · Українська</Link>
      <Link className={locale === "en" ? "is-active" : ""} href={href("en")}>EN · English</Link>
    </nav>
  );
}
