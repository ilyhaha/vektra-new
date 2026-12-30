import type { Metadata } from "next";
import { ArticleView } from "@/components/pages/ArticleView";
import { getPost, getPosts, postPair } from "@/lib/blog";
import { pageMeta } from "@/lib/site";

/** Контент редагується в адмінці й зберігається в базі: зміни з’являються на сайті протягом 5 хвилин без нового деплою. */
export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts("en")).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug, "en");
  if (!post) return {};
  const { doc } = post;
  return pageMeta({
    title: doc.seo?.title || doc.title,
    description: doc.seo?.description || doc.excerpt || doc.lead,
    path: `/en/blog/${slug}`,
    pair: await postPair(slug, "en"),
    type: "article",
    ...(doc.cover.image ? { image: doc.cover.image, imageAlt: doc.cover.imageAlt } : {}),
  });
}

export default async function ArticlePage({ params }: Props) {
  return <ArticleView slug={(await params).slug} locale="en" />;
}
