/**
 * Статті блогу з бази (таблиця BlogPost). Редагуються в /admin/blog.
 *
 * Якщо таблиця порожня, її заповнюють початкові дані з lib/blog-docs.ts.
 * Якщо база недоступна, сайт показує ті самі статичні дані, тож сторінки не падають.
 */
import { cache } from "react";
import en from "./en/posts.json";
import { localePath, type Locale } from "./i18n";
import { getPrisma } from "./prisma";
import { staticBlogRecords, type BlogDoc, type BlogRecord } from "./blog-docs";

function safeMessage(error: unknown) {
  return error instanceof Error ? error.message.replace(/postgres(?:ql)?:\/\/\S+/gi, "[database URL]") : "Unknown database error";
}

/** Новіші вище; за однакової дати — за назвою, щоб порядок був стабільним. */
const byDate = (a: BlogRecord, b: BlogRecord) => b.doc.date.localeCompare(a.doc.date) || a.doc.title.localeCompare(b.doc.title);

/** Усі статті (і чернетки), новіші вище. fromDb = false — показано запасні статичні дані. */
export const loadBlogRecords = cache(async (): Promise<{ rows: BlogRecord[]; fromDb: boolean }> => {
  try {
    const prisma = getPrisma();
    if ((await prisma.blogPost.count()) === 0) {
      await prisma.blogPost.createMany({
        data: staticBlogRecords().map((r) => ({ slug: r.slug, published: r.published, content: r.doc as never })),
        skipDuplicates: true,
      });
    }
    const rows = await prisma.blogPost.findMany();
    return {
      rows: rows
        .map((r) => ({ slug: r.slug, published: r.published, doc: r.content as unknown as BlogDoc, updatedAt: r.updatedAt.toISOString() }))
        .sort(byDate),
      fromDb: true,
    };
  } catch (error) {
    console.error("Blog could not load from database:", safeMessage(error));
    return { rows: staticBlogRecords().sort(byDate), fromDb: false };
  }
});

const staticRecordsEn = () => en as unknown as BlogRecord[];

/** Англійські статті (таблиця BlogPostEn): окремий блог зі своїми адресами. ukSlug — українська пара, якщо вона є. */
export const loadBlogRecordsEn = cache(async (): Promise<{ rows: BlogRecord[]; fromDb: boolean }> => {
  try {
    const prisma = getPrisma();
    if ((await prisma.blogPostEn.count()) === 0) {
      await prisma.blogPostEn.createMany({
        data: staticRecordsEn().map((r) => ({ slug: r.slug, ukSlug: r.ukSlug ?? null, published: r.published, content: r.doc as never })),
        skipDuplicates: true,
      });
    }
    const rows = await prisma.blogPostEn.findMany();
    return {
      rows: rows
        .map((r) => ({ slug: r.slug, ukSlug: r.ukSlug, published: r.published, doc: r.content as unknown as BlogDoc, updatedAt: r.updatedAt.toISOString() }))
        .sort(byDate),
      fromDb: true,
    };
  } catch (error) {
    console.error("English blog could not load from database:", safeMessage(error));
    return { rows: staticRecordsEn().sort(byDate), fromDb: false };
  }
});

/** Опубліковані статті, новіші вище. */
export async function getPosts(locale: Locale = "uk"): Promise<BlogRecord[]> {
  return (await (locale === "en" ? loadBlogRecordsEn() : loadBlogRecords())).rows.filter((r) => r.published);
}

/** Адреса цієї ж статті іншою мовою або null, якщо опублікованої пари немає. */
export async function postPair(slug: string, locale: Locale): Promise<string | null> {
  const enPosts = await getPosts("en");
  if (locale === "uk") {
    const pair = enPosts.find((r) => r.ukSlug === slug);
    return pair ? localePath("en", `/blog/${pair.slug}`) : null;
  }
  const ukSlug = enPosts.find((r) => r.slug === slug)?.ukSlug;
  return ukSlug && (await getPosts()).some((r) => r.slug === ukSlug) ? `/blog/${ukSlug}` : null;
}

export async function getPost(slug: string, locale: Locale = "uk"): Promise<BlogRecord | null> {
  return (await getPosts(locale)).find((r) => r.slug === slug) ?? null;
}

/** Схожі статті: спершу з тієї ж категорії, потім найсвіжіші. */
export async function relatedPosts(slug: string, locale: Locale = "uk", limit = 3): Promise<BlogRecord[]> {
  const all = await getPosts(locale);
  const self = all.find((r) => r.slug === slug);
  const others = all.filter((r) => r.slug !== slug);
  const same = others.filter((r) => r.doc.category === self?.doc.category);
  return [...same, ...others.filter((r) => !same.includes(r))].slice(0, limit);
}
