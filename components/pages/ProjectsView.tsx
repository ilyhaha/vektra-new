import { localePath, pick, type Locale } from "@/lib/i18n";
import Link from "next/link";
import { Illustration } from "@/components/Illustration";
import { RequestButton } from "@/components/RequestButton";
import { CatFilter } from "@/components/interactive";
import { Banner, Lines, ProjectImage } from "@/components/sections";
import { Arrow, Label, Star } from "@/components/ui";
import { getProjects } from "@/lib/projects";
import type { Project } from "@/lib/content";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "branding", label: "Branding" },
  { key: "uxui", label: "UX/UI" },
  { key: "development", label: "Development" },
  { key: "ecommerce", label: "E-commerce" },
];

function Year({ y }: { y: string | null }) {
  return y ? <dd>{y}</dd> : <dd className="w40">[ Year ]</dd>;
}

/** Назва у два тони: перше слово світле, решта — сіра. */
function nameLines(name: string) {
  const [first, ...rest] = name.split(" ");
  return rest.length
    ? [{ t: first }, { t: rest.join(" "), dim: true }]
    : [{ t: first }];
}

/**
 * Картка проєкту. Сторони чергуються: is-even — текст ліворуч, фото праворуч, інші — навпаки.
 * Початкове чергування задається тут, а після фільтрації CatFilter перераховує is-even
 * лише серед видимих карток. Проєкти, їхній порядок і публікація керуються в адмінці /admin/projects.
 */
function ProjectCard({ p, i, locale }: { p: Project; i: number; locale: Locale }) {
  const t = pick(locale);
  const href = localePath(locale, `/projects/${p.slug}`);
  return (
    <article
      className={`fp ${i % 2 === 0 ? "is-even" : ""}`}
      data-cats={p.cats.join(" ")}
    >
      <div className="fp__grid">
        <Link
          href={href}
          aria-label={`${t("Кейс", "Case study:")} ${p.name}`}
          className="fp__m"
        >
          <ProjectImage p={p} />
        </Link>
        <div className="fp__txt">
          <Lines className="d100" lines={nameLines(p.name)} />
          <p className="fp__desc" data-r>
            {p.lead} <em>{p.rest}</em>
          </p>
          <dl className="fp__dl" data-r>
            <div>
              <dt>Category</dt>
              <dd>{p.category}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <Year y={p.year} />
            </div>
            <div className="span2">
              <dt>Services</dt>
              <dd>{p.services}</dd>
            </div>
          </dl>
          <Link
            className="lnk"
            href={href}
            data-r
            style={{ width: "max-content" }}
          >
            {t("Переглянути кейс", "View case study")} <Arrow />
          </Link>
        </div>
      </div>
    </article>
  );
}

export async function ProjectsView({ locale = "uk" }: { locale?: Locale }) {
  const t = pick(locale);
  const projects = await getProjects(locale);
  return (
    <>
      <section className="sec g4 pj-hero" data-hero>
        <Illustration
          name="web"
          fit="cover"
          className="fx pj-hero__il"
          brightness={0.7}
        />
        <Star className="star--a" style={{ left: "39rem", top: "60rem" }} />
        <Star className="star--b" style={{ left: "124rem", top: "64rem" }} />
        <Label className="pj-hero__label">(01) / Selected work</Label>
        <div className="pj-hero__side">
          <p className="body18" data-r>
            {t("Не просто показуємо результат —", "We don’t only show the result:")}{" "}
            <span className="dim">
              {t("показуємо, як стратегія, дизайн і технології вирішують реальні задачі бізнесу.", "we show how strategy, design and technology solve real business problems.")}
            </span>
          </p>
          <div data-r>
            <RequestButton>{t("Обговорити проєкт", "Discuss your project")}</RequestButton>
          </div>
        </div>
        <Lines
          as="h1"
          className="d120 pj-hero__h"
          lines={[
            { t: t("Проєкти,", "Projects") },
            { t: t("де рішення", "where decisions"), dim: true },
            { t: t("мають причину.", "have a reason.") },
          ]}
        />
      </section>

      <section className="sec" id="work">
        <div className="wrap">
          <div className="pj-filter">
            <Label>(02) / Filter</Label>
            <CatFilter
              scope="#work"
              label={t("Фільтр проєктів", "Filter projects")}
              options={FILTERS}
              emptyText={t("У цьому напрямі поки немає опублікованих кейсів.", "There are no published case studies in this area yet.")}
            />
          </div>

          {projects.map((p, i) => (
            <ProjectCard key={p.slug} p={p} i={i} locale={locale} />
          ))}
        </div>
      </section>

      <section className="sec pj-cta">
        <Banner form="infinity">
          <Lines
            className="d100 pj-cta__h"
            lines={[
              { t: t("Роботи говорять", "The work says more") },
              { t: t("краще за", "than any"), dim: true },
              { t: t("обіцянки.", "promise."), dim: true },
            ]}
          />
          <div className="pj-cta__b" data-r>
            <p className="dim">
              {t("За кожним кейсом — задача, рішення та система, створена навколо реального бізнесу.", "Behind every case study there’s a problem, a solution and a system built around it.")}
            </p>
            <RequestButton variant="link">{t("Обговорити свій проєкт", "Discuss your own project")}</RequestButton>
          </div>
        </Banner>
      </section>
    </>
  );
}
