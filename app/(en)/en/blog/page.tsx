import { BlogView } from "@/components/pages/BlogView";
import { pageMeta } from "@/lib/site";

// Canonical завжди /en/blog: відфільтровані списки не конкурують з основним у пошуку
/** Контент редагується в адмінці й зберігається в базі: зміни з’являються на сайті протягом 5 хвилин без нового деплою. */
export const revalidate = 300;

export const metadata = pageMeta({
  title: "Blog on Web Design, Development & Branding",
  description: "Practical articles on website costs, design, development, branding and automation for business owners planning a new website or a redesign.",
  path: "/en/blog",
});

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  return <BlogView category={category} locale="en" />;
}
