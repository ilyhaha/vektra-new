import type { MetadataRoute } from "next";
import { getPosts, postPair } from "@/lib/blog";
import { localePath } from "@/lib/i18n";
import { landings } from "@/lib/landings";
import { getProjects } from "@/lib/projects";
import { SERVICES } from "@/lib/content";
import { languageAlternates, SITE_URL } from "@/lib/site";

// Проєкти й статті публікуються з адмінки, тож карта сайту збирається на кожен запит
export const dynamic = "force-dynamic";

type Entry = MetadataRoute.Sitemap[number];
type Options = { priority: number; changeFrequency?: Entry["changeFrequency"]; lastModified?: string };

const url = (path: string) => `${SITE_URL}${path}`;

function entry(path: string, pair: string | null, { priority, changeFrequency = "monthly", lastModified }: Options): Entry {
  const languages = pair
    ? Object.fromEntries(Object.entries(languageAlternates(path, pair)).map(([lang, p]) => [lang, url(p)]))
    : null;
  return {
    url: url(path),
    ...(lastModified ? { lastModified } : {}),
    changeFrequency,
    priority,
    ...(languages ? { alternates: { languages } } : {}),
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, projectsEn, posts, postsEn] = await Promise.all([getProjects(), getProjects("en"), getPosts(), getPosts("en")]);
  const translated = new Set(projectsEn.map((p) => p.slug));

  // Сторінки, які завжди є обома мовами
  const fixed: [string, Options][] = [
    ["/", { priority: 1, changeFrequency: "weekly" }],
    ["/services", { priority: 0.9 }],
    ...SERVICES.map((s): [string, Options] => [`/services/${s.slug}`, { priority: 0.8 }]),
    ...landings().map((l): [string, Options] => [`/services/${l.slug}`, { priority: 0.8 }]),
    ["/projects", { priority: 0.9, changeFrequency: "weekly" }],
    ["/about", { priority: 0.6 }],
    ["/blog", { priority: 0.7, changeFrequency: "weekly" }],
    ["/contacts", { priority: 0.6 }],
    ["/privacy", { priority: 0.2, changeFrequency: "yearly" }],
    ["/cookies", { priority: 0.2, changeFrequency: "yearly" }],
  ];
  const project = (slug: string) => `/projects/${slug}`;
  const article = async (locale: "uk" | "en", slug: string, date: string) =>
    entry(localePath(locale, `/blog/${slug}`), await postPair(slug, locale), { priority: 0.6, lastModified: date });

  return [
    ...fixed.map(([path, o]) => entry(path, localePath("en", path), o)),
    ...projects.map((p) => entry(project(p.slug), translated.has(p.slug) ? localePath("en", project(p.slug)) : null, { priority: 0.7 })),
    ...(await Promise.all(posts.map((p) => article("uk", p.slug, p.doc.date)))),
    ...fixed.map(([path, o]) => entry(localePath("en", path), path, o)),
    ...projectsEn.map((p) => entry(localePath("en", project(p.slug)), project(p.slug), { priority: 0.7 })),
    ...(await Promise.all(postsEn.map((p) => article("en", p.slug, p.doc.date)))),
  ];
}
