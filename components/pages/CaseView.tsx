import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import {
  CaseApproach,
  CaseChallenge,
  CaseExperience,
  CaseHero,
  CaseInfo,
  CaseNext,
  CaseOverview,
  CaseResult,
  CaseSolution,
  CaseSystem,
  CaseTechnology,
  CaseTestimonial,
} from "@/components/case/CaseSections";
import { RelatedLinks } from "@/components/RelatedLinks";
import { Crumbs } from "@/components/ui";
import type { CaseView as CaseData } from "@/lib/cases";
import { localePath, pick, type Locale } from "@/lib/i18n";
import { landings } from "@/lib/landings";
import { getCasePage } from "@/lib/projects";

/**
 * Порядок секцій кейсу. Порожні секції не рендеряться, а номери (01), (02)…
 * рахуються лише для тих, що лишилися, тож прибрана секція не залишає дірки в нумерації.
 */
function sections(c: CaseData, locale: Locale): ((n: string) => ReactNode)[] {
  const list: (((n: string) => ReactNode) | false | undefined)[] = [
    (n) => <CaseOverview key="ov" n={n} data={c.overview} />,
    c.challenge && ((n) => <CaseChallenge key="ch" n={n} data={c.challenge!} />),
    c.approach && ((n) => <CaseApproach key="ap" n={n} locale={locale} data={c.approach!} />),
    c.solution && ((n) => <CaseSolution key="so" n={n} data={c.solution!} />),
    c.system && ((n) => <CaseSystem key="sy" n={n} data={c.system!} />),
    c.experience && ((n) => <CaseExperience key="xp" n={n} data={c.experience!} />),
    c.technology && ((n) => <CaseTechnology key="tc" n={n} data={c.technology!} />),
    c.result && ((n) => <CaseResult key="rs" n={n} data={c.result!} />),
  ];
  return list.filter((s): s is (n: string) => ReactNode => Boolean(s));
}

export async function CaseView({ slug, locale = "uk" }: { slug: string; locale?: Locale }) {
  const t = pick(locale);
  const l = (path: string) => localePath(locale, path);
  const page = await getCasePage(slug, locale);
  if (!page) notFound();
  const { c, index, next } = page;

  const body = sections(c, locale);
  /** Сторінки послуг, де цей кейс показаний як приклад: з кейсу ведемо на них. */
  const services = landings(locale).filter((x) => x.data.workSlugs.includes(slug)).map((x) => ({
    href: l(`/services/${x.slug}`),
    label: x.linkLabel,
  }));
  const num = (i: number) => String(i).padStart(2, "0");

  return (
    <>
      <div className="cs-crumbs"><Crumbs locale={locale} items={[{ label: t("Головна", "Home"), href: l("/") }, { label: t("Проєкти", "Projects"), href: l("/projects") }, { label: c.name }]} /></div>
      <CaseHero c={c} index={index} locale={locale} />
      {body.map((render, i) => render(num(i + 1)))}
      {c.testimonial && <CaseTestimonial data={c.testimonial} />}
      <CaseInfo n={num(body.length + 1)} c={c} locale={locale} />
      <RelatedLinks links={services} label={t("Розробляємо такі проєкти", "We build projects like this")} />
      {next && <CaseNext p={next} locale={locale} />}
    </>
  );
}
