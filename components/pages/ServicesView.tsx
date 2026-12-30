import { localePath, pick, type Locale } from "@/lib/i18n";
import { Illustration } from "@/components/Illustration";
import { RelatedLinks } from "@/components/RelatedLinks";
import { RequestButton } from "@/components/RequestButton";
import { Lines, PricingCards, SectionCta, SectionFaq, SectionHead, SectionProcess } from "@/components/sections";
import { Crumbs, Star, Tags, TextLink } from "@/components/ui";
import { siteContent } from "@/lib/site-content";
import { landings } from "@/lib/landings";
import { getServicePageData } from "@/lib/service-pages";

export async function ServicesView({ locale = "uk" }: { locale?: Locale }) {
  const t = pick(locale);
  const l = (path: string) => localePath(locale, path);
  const { PRICING, SERVICES } = siteContent(locale);
  const serviceData = await Promise.all(SERVICES.map(async (service) => ({
    service,
    data: await getServicePageData(service, locale),
  })));
  return (
    <>
      <section className="sec g4 sv-hero" data-hero>
        <Illustration name="lattice" className="fx sv-hero__il" density={1.3} zoom={0.92} brightness={0.72} />
        <Star className="star--a" style={{ left: "104rem", top: "24rem" }} />
        <Star className="star--b" style={{ left: "26rem", top: "84rem" }} />
        <Lines as="h1" className="d100 sv-hero__h" lines={[{ t: t("Послуги,", "Services") }, { t: t("що працюють", "that work"), cls: "ind1", dim: true }, { t: t("разом", "together") }]} />
        <div className="sv-hero__side">
          <p className="body18" data-r>{t("Закриваємо шлях продукту від першої ідеї до запуску:", "We cover a product’s path from first idea to launch:")} <span className="dim">{t("можна взяти окремий напрям або всю послідовність з однією командою.", "take one area or the whole sequence with a single team.")}</span></p>
          <div data-r><RequestButton>{t("Обговорити задачу", "Discuss your project")}</RequestButton></div>
        </div>
        <div className="sv-hero__crumbs" data-r><Crumbs locale={locale} items={[{ label: t("Головна", "Home"), href: l("/") }, { label: t("Послуги", "Services") }]} /></div>
      </section>

      <section className="sec g1 sv-list">
        <div className="wrap">
          <SectionHead left="Our services" right={t("Послуги", "Services")} className="sh--c" lines={[{ t: t("Від окремої", "From a single") }, { t: t("задачі до повного", "task to a full"), dim: true }, { t: t("запуску", "launch"), cls: "sh__end" }]} />
          {serviceData.map(({ service: s, data }) => (
            <article className="sv" id={s.slug} key={s.slug}>
              <div className="sv__t">
                <span className="idx" data-r>[ {s.index} / 06 ]</span>
                <Lines as="h3" className="h2 sv__h" lines={[{ t: s.name }]} />
                <p className="body18" data-r>{s.lead} <span className="dim">{s.rest}</span></p>
                <span className="hr hr--2" data-hr />
                <div data-r><Tags items={s.tags} /></div>
              </div>
              <div className="sv__v">
                <p className="label" data-scramble>{s.cap}</p>
                <Illustration name={data.form} className="sv__il" density={1.2} brightness={1.1} />
                <TextLink href={l(`/services/${s.slug}`)}>{t("Дізнатися більше", "Learn more")}</TextLink>
              </div>
            </article>
          ))}
          <div className="sv-end">
            <Lines className="h2" lines={[{ t: t("6 напрямів.", "6 areas.") }, { t: t("Одна команда.", "One team."), dim: true, cls: "ind1" }]} />
          </div>
        </div>
      </section>

      <RelatedLinks locale={locale} links={landings(locale).map((x) => ({ href: l(`/services/${x.slug}`), label: x.linkLabel }))} />

      <PricingCards locale={locale} left="Price" right={t("Формат співпраці", "Ways to work together")} cards={PRICING} cta={t("Подати запит", "Send a request")} />
      <SectionProcess locale={locale} title={[{ t: t("Зрозумілий процес", "A clear process") }, { t: t("від задачі", "from problem"), dim: true, cls: "sh__i1" }, { t: t("до запуску", "to launch"), cls: "sh__i2" }]} />
      <SectionFaq locale={locale} />
      <SectionCta locale={locale} />
    </>
  );
}
