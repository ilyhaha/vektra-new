import { BlogView } from "@/components/pages/BlogView";
import { pageMeta } from "@/lib/site";

// Canonical завжди /blog: відфільтровані списки не конкурують з основним у пошуку
/** Контент редагується в адмінці й зберігається в базі: зміни з’являються на сайті протягом 5 хвилин без нового деплою. */
export const revalidate = 300;

export const metadata = pageMeta({
  title: "Блог",
  description: "Пишемо про дизайн, розробку, брендинг і digital-продукти.",
  path: "/blog",
});

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  return <BlogView category={category} />;
}
