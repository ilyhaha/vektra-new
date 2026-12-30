import { pick, type Locale } from "@/lib/i18n";
import Image from "next/image";
import { Illustration } from "@/components/Illustration";
import { RequestButton } from "@/components/RequestButton";
import { DotMatrix, ExpertiseList } from "@/components/interactive";
import { Lines, SectionReviews } from "@/components/sections";
import { Label, Star } from "@/components/ui";
import { siteContent } from "@/lib/site-content";

type T = ReturnType<typeof pick>;

const principles = (t: T) => [
  {
    a: t("Занурюємося", "We dig into"),
    b: t("в задачу", "the problem"),
    t: t("Починаємо з розуміння бізнесу, а не з готової відповіді.", "We start by understanding the business, not with a ready-made answer."),
    p: "ripple",
  },
  {
    a: t("Думаємо", "We think"),
    b: t("системно", "in systems"),
    t: t("Дизайн, технології та контент мають працювати разом.", "Design, technology and content have to work together."),
    p: "lattice",
  },
  {
    a: t("Пояснюємо", "We explain"),
    b: t("рішення", "our decisions"),
    t: t("Клієнт розуміє процес, логіку та наступні кроки.", "You understand the process, the logic and the next steps."),
    p: "sweep",
  },
  {
    a: t("Дивимося", "We look"),
    b: t("далі запуску", "past launch"),
    t: t("Створюємо рішення, які можуть розвиватися разом із бізнесом.", "We create solutions that can grow with the business."),
    p: "rise",
  },
] as const;

const numbers = (t: T) => [
  { v: 30, plus: "+", unit: "", t: [t("реалізованих", "projects"), t("проєктів", "delivered")], i: "A" },
  {
    v: 5,
    plus: "",
    unit: t("років", "years"),
    t: [t("досвіду в дизайні", "of experience in design"), t("та розробці", "and development")],
    i: "B",
  },
  {
    v: 6,
    plus: "",
    unit: t("напрямів", "areas"),
    t: [t("експертизи", "of expertise"), t("в одній команді", "in one team")],
    i: "C",
  },
  {
    v: 1,
    plus: "",
    unit: t("команда", "team"),
    t: [t("на всіх", "across every"), t("ключових етапах", "key stage")],
    i: "D",
  },
];


export function AboutView({ locale = "uk" }: { locale?: Locale }) {
  const t = pick(locale);
  const { TEAM } = siteContent(locale);
  return (
    <>
      <section className="sec g4 ab-hero" data-hero>
        <Illustration
          name="sphere"
          className="fx ab-hero__il"
          density={1.3}
          brightness={0.72}
        />
        <Star className="star--a" style={{ left: "104rem", top: "32rem" }} />
        <Star className="star--b" style={{ left: "27rem", top: "60rem" }} />
        <Label className="ab-hero__label">(01) / About Vektra</Label>
        <p className="body18 ab-hero__p" data-r>
          {t("Vektra — digital-агенція,", "Vektra is a digital agency")}{" "}
          <span className="dim">
            {t("що поєднує стратегію, дизайн і технології для створення продуктів, готових до реальної роботи та розвитку бізнесу.", "that combines strategy, design and technology to create products ready for real work and business growth. We’re based in Ukraine and work remotely with clients in Europe and beyond.")}
          </span>
        </p>
        <Lines
          as="h1"
          className="d100 ab-hero__h"
          lines={[
            { t: t("Одна команда.", "One team.") },
            { t: t("Різні компетенції.", "Different skills."), dim: true },
            { t: t("Спільний вектор.", "A shared vector.") },
          ]}
        />
      </section>

      <section className="sec g2 ab-who">
        <div className="wrap ab-who__g">
          <Lines
            className="h1 ab-who__h"
            lines={[
              { t: t("Не просто", "Not just") },
              { t: t("виконавці.", "contractors."), dim: true },
              { t: t("Частина процесу.", "Part of the process.") },
            ]}
          />
          <p className="body18 ab-who__p" data-words>
            {t("Підключаємося до проєкту не лише на етапі виконання.", "We join a project before the build begins.")}{" "}
            <span className="dim">
              {t("Допомагаємо визначити задачу, знайти правильний формат рішення та пройти весь шлях від першої концепції до запуску.", "We help define the problem, find the right kind of solution and go all the way from first concept to launch.")}
            </span>
          </p>
        </div>
      </section>

      <section className="sec ab-num">
        <div className="wrap">
          <Lines
            className="h2 ab-num__h"
            lines={[
              { t: t("Досвід,", "Experience") },
              { t: t("що працює", "that works"), dim: true },
              { t: t("на ваш результат.", "for your result.") },
            ]}
          />
          {numbers(t).map((n) => (
            <div className="ab-num__row" key={n.i} data-r>
              <span className="ab-num__v">
                <span data-count={n.v}>{n.v}</span>
                {n.plus}
                {n.unit && <span className="dim"> {n.unit}</span>}
              </span>
              <span className="ab-num__t">
                {n.t[0]}
                <br />
                {n.t[1]}
              </span>
              <span className="ab-num__i small">[ {n.i} ]</span>
            </div>
          ))}
        </div>
      </section>

      <section className="sec g4 ab-pr">
        <div className="wrap">
          <div className="shead">
            <Label>(02) / How we think</Label>
          </div>
          <div className="ab-pr__g">
            {principles(t).map((p) => (
              <article className="ab-pr__c" key={p.a} data-r data-hot>
                <DotMatrix pattern={p.p} />
                <h3 className="h3">
                  {p.a}
                  <br />
                  <span className="dim">{p.b}</span>
                </h3>
                <p>{p.t}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec ab-ex">
        <div className="wrap">
          <div className="shead shead--t">
            <Label>Expertise</Label>
            <p className="small w40">{t("6 напрямів", "6 areas")}</p>
          </div>
          <ExpertiseList />
        </div>
      </section>

      <section className="sec ab-tm">
        <div className="wrap">
          <div className="shead shead--t">
            <Label>(03) / Team</Label>
            <p className="small w40">
              {t("Люди, що ведуть проєкт від ідеї до запуску", "The people who take a project from idea to launch")}
            </p>
          </div>
          <Lines
            className="d100 ab-tm__h"
            lines={[{ t: t("Люди", "The people") }, { t: t("за системою.", "behind the system."), dim: true }]}
          />
          <div className="ab-tm__g">
            {TEAM.map((person) => (
              <div className="ab-tm__c" key={person.name} data-r>
                <div className="ab-tm__ph">
                  <Image
                    src={person.photo}
                    alt={`${t("Фото", "Photo")}: ${person.name}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <p className="label">
                  {person.name} <span className="dim">— {person.area}</span>
                </p>
                <p className="small">{person.role}</p>
                <p className="small w40 ab-tm__skills">{person.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionReviews locale={locale} />

      <section className="sec g4 ab-cta">
        <Illustration
          name="infinity"
          className="fx ab-cta__il"
          density={1.4}
          brightness={0.72}
        />
        <Lines
          className="d120 ab-cta__h"
          lines={[
            { t: t("Маєте задачу?", "Have a project?") },
            { t: t("Знайдемо", "We’ll find"), dim: true },
            { t: t("напрямок.", "the way.") },
          ]}
        />
        <div className="ab-cta__b" data-r>
          <RequestButton>{t("Обговорити проєкт", "Discuss your project")}</RequestButton>
        </div>
      </section>
    </>
  );
}
