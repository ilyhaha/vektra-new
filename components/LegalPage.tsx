import type { ReactNode } from "react";
import { localePath, pick, type Locale } from "@/lib/i18n";
import { Lines } from "./sections";
import { Crumbs, Label } from "./ui";

/** Юридична сторінка: заголовок і текстова колонка. */
export function LegalPage({
  label,
  crumb,
  lines,
  updated,
  children,
  locale = "uk",
}: {
  label: string;
  crumb: string;
  lines: { t: string; dim?: boolean }[];
  updated: string;
  children: ReactNode;
  locale?: Locale;
}) {
  const t = pick(locale);
  return (
    <section className="sec g2 lg" data-hero>
      <div className="wrap lg__g">
        <div className="lg__l">
          <Crumbs locale={locale} items={[{ label: t("Головна", "Home"), href: localePath(locale, "/") }, { label: crumb }]} />
          <Label>{label}</Label>
          <Lines as="h1" className="d100" lines={lines} />
          <p className="small lg__upd">{t("Оновлено", "Updated")}: {updated}</p>
        </div>
        <div className="prose lg__body">{children}</div>
      </div>
    </section>
  );
}
