import Link from "next/link";
import { notFound } from "next/navigation";
import { Illustration } from "@/components/Illustration";
import { RequestButton } from "@/components/RequestButton";
import { Banner, Lines } from "@/components/sections";
import { Crumbs, Label } from "@/components/ui";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { Paragraphs } from "@/components/blog/Inline";
import { categoryLabel, formatDate, isShown, readMinutes } from "@/lib/blog-docs";
import { getPost, getPosts, relatedPosts } from "@/lib/blog";
import { localePath, pick, SCHEMA_LANG, type Locale } from "@/lib/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "@/styles/blog.css";

export async function ArticleView({ slug, locale = "uk" }: { slug: string; locale?: Locale }) {
  const t = pick(locale);
  const l = (path: string) => localePath(locale, path);
  const post = await getPost(slug, locale);
  if (!post) notFound();
  const { doc } = post;
  const related = isShown(doc, "related") ? await relatedPosts(slug, locale) : [];
  const category = categoryLabel(doc.category);
  const minutes = readMinutes(doc);
  /** Дата останнього збереження в адмінці, але не раніша за дату публікації. */
  const savedOn = post.updatedAt?.slice(0, 10);
  const modified = savedOn && savedOn > doc.date ? savedOn : doc.date;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: doc.title,
    description: doc.seo?.description || doc.excerpt || doc.lead,
    datePublished: doc.date,
    dateModified: modified,
    inLanguage: SCHEMA_LANG[locale],
    articleSection: category,
    mainEntityOfPage: `${SITE_URL}${l(`/blog/${slug}`)}`,
    ...(doc.cover.image ? { image: doc.cover.image } : {}),
    author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="pr" data-progress aria-hidden="true" />
      <section className="sec ar-hero" data-hero>
        <div className="wrap">
          <div className="cs-crumbs cs-crumbs--in">
            <Crumbs locale={locale} items={[{ label: t("Головна", "Home"), href: l("/") }, { label: t("Блог", "Blog"), href: l("/blog") }, { label: category }]} />
          </div>
          <div className="ar-hero__top">
            <Label>{category}</Label>
            <div className="bl-meta" data-r>
              <span><time dateTime={doc.date}>{formatDate(doc.date)}</time></span>
              {modified !== doc.date && (
                <span>Updated <time dateTime={modified}>{formatDate(modified)}</time></span>
              )}
              <span>{minutes} min read</span>
              <Link href={l("/about")} rel="author">
                <b>{SITE_NAME}</b>
              </Link>
            </div>
          </div>
          <Lines as="h1" className="d100 ar-hero__h" lines={doc.headline.length ? doc.headline : [{ t: doc.title }]} />
          {doc.lead && (
            <div className="ar-hero__g">
              <p data-r>{doc.lead}</p>
            </div>
          )}
        </div>
        <div className="ar-visual sec g4">
          {doc.cover.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="ar-visual__img" src={doc.cover.image} alt={doc.cover.imageAlt ?? ""} />
          ) : (
            <Illustration name={doc.cover.illustration} className="fx ar-visual__il" density={1.5} />
          )}
        </div>
      </section>

      <section className="sec ar-article" data-article>
        <ArticleBody doc={doc} locale={locale} />
      </section>

      {isShown(doc, "cta") && (
        <section className="sec ar-cta">
          <Banner form="sphere">
            <div className="ar-cta__in">
              <Lines className="h1" lines={doc.cta.headline} />
              <div className="ar-cta__r" data-r>
                {doc.cta.text && <div className="dim"><Paragraphs text={doc.cta.text} /></div>}
                <RequestButton>{doc.cta.button || t("Обговорити проєкт", "Discuss your project")}</RequestButton>
              </div>
            </div>
          </Banner>
        </section>
      )}

      {related.length > 0 && (
        <section className="sec ar-rel">
          <div className="wrap">
            <Label>Related</Label>
            <div className="ar-rel__g">
              {related.map((r) => (
                <Link className="ar-rel__i" href={l(`/blog/${r.slug}`)} key={r.slug} data-r>
                  <span className="small dim">{categoryLabel(r.doc.category)}</span>
                  <span className="h3">{r.doc.title}</span>
                  <span className="bl-meta"><span>{formatDate(r.doc.date)}</span><span>{readMinutes(r.doc)} min read</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
