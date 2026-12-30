import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Illustration } from "./Illustration";
import { RequestButton } from "./RequestButton";
import { FaqList, ReviewsCarousel } from "./interactive";
import { Arrow, Dots, Label, Ln, Star, Tags } from "./ui";
import type { Project } from "@/lib/content";
import { localePath, pick, type Locale } from "@/lib/i18n";
import { siteContent } from "@/lib/site-content";
import type { IllustrationName } from "@/lib/illustrations";

type Line = { t: string; dim?: boolean; cls?: string };

export function Lines({ lines, as: Tag = "h2", className = "" }: { lines: Line[]; as?: "h1" | "h2" | "h3" | "blockquote"; className?: string }) {
  return (
    <Tag className={className} data-lines>
      {lines.map((l) => (
        <Ln key={l.t} dim={l.dim} className={l.cls}>{l.t}</Ln>
      ))}
    </Tag>
  );
}

/** Заголовок секції по центру сітки з двома мітками по краях. */
export function SectionHead({ left, right, lines, className = "" }: { left: string; right?: string; lines: Line[]; className?: string }) {
  return (
    <div className={`sh ${className}`}>
      <Label className="sh__l">{left}</Label>
      <Lines lines={lines} className="h2 sh__h" />
      {right && <Label className="sh__r">{right}</Label>}
    </div>
  );
}

export function SectionProcess({ title, steps: customSteps, left = "How we work", right = "Process", locale = "uk" }: { title: Line[]; locale?: Locale; steps?: { letter: string; n: string; title: string; text: string; result?: string }[]; left?: string; right?: string }) {
  const t = pick(locale);
  const steps = customSteps ?? siteContent(locale).PROCESS;
  return (
    <section className="sec g4 pr-sec">
      <div className="wrap">
        <SectionHead left={left} right={right} lines={title} />
        <div className="steps" data-steps>
          {steps.map((s, i) => (
            <article className="step" key={s.title} data-r>
              <span className="step__wm" data-wm aria-hidden="true">{s.letter}</span>
              <div className="step__top">
                <span className="idx">[ {s.n} ]</span>
                <Dots on={0} total={5} />
                <span className="sr-only">{t("Етап", "Stage")} {i + 1}</span>
              </div>
              <div className="step__body">
                <h3 className="h3">{s.title}</h3>
                <p>{s.text}</p>
              </div>
              {s.result && (
                <div className="step__res">
                  <span>{t("Результат:", "Result:")}</span>
                  <p>{s.result}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionReviews({ locale = "uk" }: { locale?: Locale }) {
  const t = pick(locale);
  return (
    <section className="sec g2 rv-sec">
      <div className="wrap">
        <div className="rv-head">
          <Lines lines={[{ t: t("Проєкти завершуються.", "Projects end.") }, { t: t("Хороша співпраця", "Good partnerships"), dim: true }, { t: t("— продовжується.", "carry on."), cls: "ind2" }]} className="h2" />
          <Label className="rv-head__l">Client experience</Label>
        </div>
        <ReviewsCarousel />
      </div>
    </section>
  );
}

export function SectionFaq({ items, lines, text, locale = "uk" }: { locale?: Locale; items?: { q: string; a: string }[]; lines?: Line[]; text?: string }) {
  const t = pick(locale);
  return (
    <section className="sec g2 fq-sec">
      <Star style={{ left: "6rem", bottom: "8rem" }} className="star--edge" />
      <div className="wrap fq">
        <div className="fq__l">
          <Label>FAQ</Label>
          <Lines lines={lines ?? [{ t: t("Перед стартом", "Before you start,") }, { t: t("краще мати всі", "it helps to have"), dim: true }, { t: t("відповіді", "all the answers") }]} className="h2" />
          <p className="dim fq__p" data-r>{text ?? t("Зібрали запитання, які чуємо найчастіше перед початком роботи. Якщо вашого тут немає, поставте його напряму.", "The questions we hear most often before starting work. If yours isn’t here, ask us directly.")}</p>
          <div data-r><RequestButton variant="link">{t("Поставити запитання", "Ask a question")}</RequestButton></div>
        </div>
        <FaqList items={items ?? siteContent(locale).FAQ} />
      </div>
    </section>
  );
}

export function SectionCta({ q, text, lines, action, tag = "FAQ", form = "vortex", locale = "uk" }: { locale?: Locale; q?: string; text?: string; lines?: Line[]; action?: string; tag?: string; form?: IllustrationName }) {
  const t = pick(locale);
  return (
    <section className="sec g4 ca-sec">
      <div className="ca">
        <Illustration name={form} fit="cover" className="fx" brightness={0.75} />
        <div className="ca__l">
          <Lines lines={[{ t: q ?? t("Є задача?", "Have a project?") }]} className="d72" />
          <p className="dim" data-r>{text ?? t("Розкажіть, що хочете запустити, змінити або масштабувати.", "Tell us what you want to launch, change or scale.")}</p>
          <div className="ca__act" data-r><RequestButton variant="link">{action ?? t("Обговорити задачу", "Discuss your project")}</RequestButton></div>
        </div>
        <div className="ca__r">
          <span className="ca__tag" data-r>{tag}</span>
          <Lines lines={lines ?? [{ t: t("Знайдемо", "We’ll find") }, { t: t("правильний", "the right"), cls: "ca__ind" }, { t: t("напрямок.", "direction."), dim: true }]} className="d72" />
        </div>
      </div>
    </section>
  );
}

export function ProjectImage({ p, className = "", priority, sizes = "(max-width: 767px) 100vw, 50vw" }: { p: Project; className?: string; priority?: boolean; sizes?: string }) {
  return (
    <div className={`media ${className}`} data-media>
      <Image src={p.image} alt={p.alt} fill sizes={sizes} quality={85} priority={priority} />
    </div>
  );
}

/** Картки портфоліо наїжджають одна на одну під час скролу. */
export function SelectedWork({ projects, locale = "uk" }: { projects: Project[]; locale?: Locale }) {
  const t = pick(locale);
  const href = (p: Project) => localePath(locale, `/projects/${p.slug}`);
  return (
    <div className="pk">
      {projects.map((p, i) => (
        <article className="pk__c" key={p.slug} style={{ zIndex: i + 1 }}>
          <div className="pk__t">
            <div className="pk__row">
              <Label>Selected work</Label>
              <span className="idx">[ {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} ]</span>
            </div>
            <div>
              <Lines lines={[{ t: p.home }]} as="h3" className="h2" />
              <p className="pk__d" data-r>{p.lead} <span className="dim">{p.rest}</span></p>
              <div data-r><Tags items={p.tags} dim /></div>
            </div>
            <Link className="lnk pk__go" href={href(p)} data-r>{t("Переглянути кейс", "View case study")} <Arrow /></Link>
          </div>
          <Link href={href(p)} className="pk__m" aria-label={`${t("Кейс", "Case study:")} ${p.name}`}>
            <ProjectImage p={p} />
          </Link>
        </article>
      ))}
    </div>
  );
}

export function PricingCards({ left, right, cards, cta, form = "flower", locale = "uk" }: { locale?: Locale; left: string; right: string; cards: { badge: string; title: string[]; text: string; features: string[]; foot: string; featured?: boolean }[]; cta: string; form?: IllustrationName }) {
  const t = pick(locale);
  return (
    <section className="sec g2 pc-sec">
      <div className="wrap">
        <div className="pc-head">
          <Label>{left}</Label>
          <Label>{right}</Label>
        </div>
        <div className="pc">
          {cards.map((c) => (
            <article className={`pc__c ${c.featured ? "is-f" : ""}`} key={c.badge}>
              {c.featured && <Illustration name={form} className="fx pc__il" density={0.8} brightness={0.7} interactive={false} />}
              <span className="idx">[ {c.badge} ]</span>
              <Lines lines={c.title.map((x) => ({ t: x }))} as="h3" className="h2" />
              <p className={c.featured ? "" : "dim"} data-r>{c.text}</p>
              <span className="idx">{t("[ Що входить ]", "[ What’s included ]")}</span>
              <ul className="pc__f">
                {c.features.map((f) => (
                  <li key={f} data-r><Star className="star--in" />{f}</li>
                ))}
              </ul>
              <span className="idx">{t("[ Тривалість ]", "[ Timing ]")}</span>
              <div className="pc__foot">
                <p>{c.foot}</p>
                <RequestButton variant={c.featured ? "white" : "btn"} className="pc__btn">{cta}</RequestButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Banner({ children, form = "web" }: { children: ReactNode; form?: IllustrationName }) {
  return (
    <div className="banner">
      <Illustration name={form} fit="cover" className="fx" brightness={0.75} />
      {children}
    </div>
  );
}
