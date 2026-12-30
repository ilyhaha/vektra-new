import type { Metadata } from "next";
import { CaseView } from "@/components/pages/CaseView";
import { CASE_TEMPLATE } from "@/lib/cases";
import { localePath } from "@/lib/i18n";
import { getCasePage, hasProjectPair, projectSlugs } from "@/lib/projects";
import { pageMeta } from "@/lib/site";

/** Контент редагується в адмінці й зберігається в базі: зміни з’являються на сайті протягом 5 хвилин без нового деплою. */
export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await projectSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getCasePage(slug);
  if (!page) return {};
  const { c } = page;
  const media = c.hero.media;
  return {
    ...pageMeta({
    title: `Кейс ${c.name}`,
    description: c.description,
    path: `/projects/${slug}`,
    pair: (await hasProjectPair(slug)) ? localePath("en", `/projects/${slug}`) : null,
    ...(media.type === "image" ? { image: media.src, imageAlt: media.alt } : {}),
  }),
    ...(slug === CASE_TEMPLATE.slug ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function CasePage({ params }: Props) {
  return <CaseView slug={(await params).slug} />;
}
