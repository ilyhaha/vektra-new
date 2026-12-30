/**
 * Дві мови сайту. Українська живе в корені, англійська під /en.
 * Модуль без серверних залежностей: його використовують і сервер, і браузер.
 */
export type Locale = "uk" | "en";

export const EN_PREFIX = "/en";

/** Адреси, що відрізняються не лише префіксом: українська → англійська (без /en). */
const EN_PATHS: Record<string, string> = {
  "/services/rozrobka-internet-magazynu": "/services/ecommerce-website-development",
  "/services/internet-magazyn-sportyvnoho-harchuvannya": "/services/supplement-store-development",
  "/services/internet-magazyn-zapchastyn": "/services/spare-parts-store-development",
  "/services/sayt-dlya-stomatolohii": "/services/dental-website-design",
};
const UK_PATHS = Object.fromEntries(Object.entries(EN_PATHS).map(([uk, en]) => [en, uk]));

export const localeOf = (path: string): Locale => (path === EN_PREFIX || path.startsWith(`${EN_PREFIX}/`) ? "en" : "uk");

/** Адреса сторінки потрібною мовою. path завжди без /en. */
export function localePath(locale: Locale, path: string): string {
  if (locale === "uk") return path;
  const hashAt = path.search(/[?#]/);
  const base = hashAt < 0 ? path : path.slice(0, hashAt);
  const tail = hashAt < 0 ? "" : path.slice(hashAt);
  const en = EN_PATHS[base] ?? base;
  return `${EN_PREFIX}${en === "/" ? "" : en}${tail}`;
}

/**
 * Та сама сторінка іншою мовою. Для статей і кейсів пара залежить від бази,
 * тому тут повертається розділ, а точну адресу сторінка передає в hreflang.
 */
export function counterpart(path: string): string {
  const from = localeOf(path);
  const bare = from === "en" ? path.slice(EN_PREFIX.length) || "/" : path;
  const section = /^\/(blog|projects)\/./.exec(bare);
  const target = section ? `/${section[1]}` : bare;
  return from === "en" ? UK_PATHS[target] ?? target : localePath("en", target);
}

/** Обирає текст за мовою: const t = pick(locale); t("Послуги", "Services"). */
export const pick =
  (locale: Locale) =>
  <T,>(uk: T, en: T): T =>
    locale === "en" ? en : uk;

export const HTML_LANG: Record<Locale, string> = { uk: "uk", en: "en" };
/** Мовний код для inLanguage у structured data. */
export const SCHEMA_LANG: Record<Locale, string> = { uk: "uk-UA", en: "en" };
