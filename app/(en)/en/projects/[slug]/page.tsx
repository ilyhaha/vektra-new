import type { Metadata } from "next";
import { CaseView } from "@/components/pages/CaseView";
import { getCasePage, projectSlugs } from "@/lib/projects";
import { pageMeta } from "@/lib/site";

/** Контент редагується в адмінці й зберігається в базі: зміни з’являються на сайті протягом 5 хвилин без нового деплою. */
export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await projectSlugs("en")).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getCasePage(slug, "en");
  if (!page) return {};
  const { c } = page;
  const media = c.hero.media;
  return pageMeta({
    title: `${c.name} Case Study`,
    description: c.description,
    path: `/en/projects/${slug}`,
    // Англійською показуємо лише проєкти, опубліковані й українською, тож пара є завжди
    pair: `/projects/${slug}`,
    ...(media.type === "image" ? { image: media.src, imageAlt: media.alt } : {}),
  });
}

export default async function CasePage({ params }: Props) {
  return <CaseView slug={(await params).slug} locale="en" />;
}
