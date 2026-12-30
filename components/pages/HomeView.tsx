import { localePath, pick, type Locale } from "@/lib/i18n";
import { Illustration } from "@/components/Illustration";
import { RequestButton } from "@/components/RequestButton";
import { DotMatrix, ServicesPanel } from "@/components/interactive";
import { Banner, Lines, SectionCta, SectionFaq, SectionHead, SectionProcess, SectionReviews, SelectedWork } from "@/components/sections";
import { Chars, Dots, Mark, Star, TextLink } from "@/components/ui";
import { siteContent } from "@/lib/site-content";
import { getProjects } from "@/lib/projects";

export async function HomeView({ locale = "uk" }: { locale?: Locale }) {
  const t = pick(locale);
  const l = (path: string) => localePath(locale, path);
  const { APPROACH, STATS } = siteContent(locale);
  const projects = await getProjects(locale);
  return (
    <>
      <section className="sec g4 hh" data-hero>
        <Illustration name="hero" fit="cover" className="fx hh__il" density={1} brightness={0.9} />
        <Star className="star--a" style={{ left: "37.5rem", top: "37.5rem" }} />
        <Star className="star--b" style={{ left: "117.5rem", top: "63.5rem" }} />
        <ul className="hh__list" data-r>
          {["Branding", "Web Design", "Web Development", "QA & Launch", "Automation & Integrations"].map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="hh__side">
          <p className="body18" data-r>
            {t("Створюємо сайти та інтернет-магазини під ключ: від стратегії й UX/UI дизайну до розробки та автоматизації,", "We design and build websites and online stores, from strategy and UX/UI design to development and automation,")} <span className="dim">{t("щоб бізнес отримував клієнтів і зростав. Lentra CRM для всіх клієнтів — безкоштовно.", "so your business wins customers and grows. We work remotely with clients across Europe and the UK.")}</span>
          </p>
          <div data-r><RequestButton>{t("Обговорити проєкт", "Discuss your project")}</RequestButton></div>
        </div>
        <h1 className="hh__t">
          <span className="hh__w" data-chars><Chars text="Vektra" /><Mark className="hh__m" /></span>{" "}
          <span className="hh__w" data-chars><Chars text="Agency" /></span>
          <span className="sr-only"> {t("— розробка сайтів та інтернет-магазинів під ключ", "— website design and development for businesses in Europe and the UK")}</span>
        </h1>
      </section>

      <section className="sec g4 ha">
        <div className="wrap">
          <div className="ha__row">
            <p className="ha__lab" data-r><Star className="star--in" />{t("Не просто", "Not just")}<br />{t("створюємо сайти.", "building websites.")}</p>
            <h2 className="h2 ha__h" data-words>
              {t("Digital-агенція повного циклу, яка допомагає бізнесу запускати,", "A full-cycle digital agency that helps businesses launch,")} <span className="dim">{t("оновлювати та масштабувати цифрові продукти.", "update and scale digital products.")}</span>
            </h2>
          </div>
          <div className="ha__row ha__row--2">
            <span />
            <p className="dim ha__p" data-r>{t("Ми дивимося на сайт, бренд або сервіс як на частину більшої системи. Досліджуємо контекст, визначаємо задачі, вибудовуємо користувацьку логіку й лише після цього переходимо до дизайну та технологій.", "We see a website, brand or service as part of a bigger system. We study the context, define the goals and work out the user logic, and only then move on to design and technology.")}</p>
            <div data-r className="ha__go"><TextLink href={l("/about")}>{t("Більше про Vektra", "More about Vektra")}</TextLink></div>
          </div>
          <div className="stats">
            {STATS.map((s, i) => (
              <article className="stat" key={s.index} data-r>
                <div className="stat__top">
                  <span className="idx">[ {s.index} ]</span>
                  <Dots on={i + 1} />
                </div>
                <div className="stat__body">
                  <div className="stat__v">
                    <b><span data-count={s.value}>{s.value}</span>{s.suffix}</b>
                    <span>{s.title}</span>
                  </div>
                  <p className="dim">{s.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec g2 hs">
        <div className="wrap">
          <div className="hs__head">
            <span />
            <Lines lines={[{ t: t("Від першої ідеї", "From the first idea") }, { t: t("до робочого", "to a working"), dim: true }, { t: t("цифрового продукту", "digital product") }]} className="h2" />
          </div>
          <ServicesPanel />
        </div>
      </section>

      <section className="sec g4 hp">
        <div className="wrap">
          <SectionHead left="Our approach" right="Why Vektra" className="sh--c" lines={[{ t: t("Дивимося", "Looking") }, { t: t("ширше за межі", "beyond"), dim: true }, { t: t("окремого макета", "a single layout") }]} />
          <div className="ap-g">
            {APPROACH.map((a) => (
              <article className="ap-c" key={a.a} data-r data-hot>
                <DotMatrix pattern={a.pattern} />
                <h3 className="h3">{a.a}<br /><span className="dim">{a.b}</span></h3>
                <p>{a.text}</p>
              </article>
            ))}
          </div>
          <div className="hp__s">
            <p className="body18" data-r>{t("Дивимося на продукт ширше: враховуємо не лише те, як він виглядає сьогодні,", "We take a wider view of the product: how it looks today,")} <span className="dim">{t("а й те, як працюватиме та розвиватиметься завтра.", "and how it will work and grow tomorrow.")}</span></p>
            <div data-r><RequestButton>{t("Почати проєкт", "Start a project")}</RequestButton></div>
          </div>
          <Star style={{ left: "33rem", bottom: "8rem" }} />
        </div>
      </section>

      <section className="sec g2 hw">
        <div className="wrap"><SelectedWork projects={projects} locale={locale} /></div>
        <Banner>
          <Lines className="h2 hw__h" lines={[{ t: t("Кожен проєкт", "Every project") }, { t: t("має свій напрямок.", "has its own direction."), dim: true, cls: "hw__i1" }, { t: t("Ми допомагаємо", "We help") }, { t: t("його знайти", "you find it"), dim: true, cls: "hw__i2" }]} />
          <div className="hw__go" data-r><TextLink href={l("/projects")}>{t("Переглянути проєкти", "View projects")}</TextLink></div>
        </Banner>
      </section>

      <SectionReviews locale={locale} />
      <SectionProcess locale={locale} title={[{ t: t("Зрозумілий процес", "A clear process") }, { t: t("від задачі", "from problem"), dim: true, cls: "sh__i1" }, { t: t("до запуску", "to launch"), cls: "sh__i2" }]} />
      <SectionFaq locale={locale} />
      <SectionCta locale={locale} />
    </>
  );
}
