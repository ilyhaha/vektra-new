"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getPrisma } from "@/lib/prisma";
import { hasAdminSession } from "@/lib/admin-auth";
import { loadBlogRecords, loadBlogRecordsEn } from "@/lib/blog";
import { SLUG_PATTERN, isCategory, newBlogDoc, type BlogDoc } from "@/lib/blog-docs";

const BASE = "/admin/blog";

const isEn = (formData: FormData) => formData.get("locale") === "en";

async function guard() {
  if (!(await hasAdminSession())) redirect("/admin/login");
}

/** Статті видно в каталозі, на своїх сторінках, у «Схожих» і в sitemap — оновлюємо все. */
function refreshSite() {
  revalidatePath("/", "layout");
}

const isObj = (v: unknown): v is Record<string, unknown> => Boolean(v) && typeof v === "object" && !Array.isArray(v);

/** Мінімальна перевірка структури, щоб зламаний JSON не поклав сторінку статті. */
function validDoc(v: unknown): v is BlogDoc {
  if (!isObj(v)) return false;
  if (typeof v.title !== "string" || !v.title.trim()) return false;
  if (["excerpt", "lead", "date"].some((k) => typeof v[k] !== "string")) return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(v.date))) return false;
  if (!isCategory(String(v.category))) return false;
  if (!Array.isArray(v.headline) || !Array.isArray(v.blocks)) return false;
  if (!v.blocks.every((b) => isObj(b) && typeof b.type === "string")) return false;
  if (!isObj(v.cover) || !isObj(v.note) || !isObj(v.cta)) return false;
  return true;
}

export async function savePostAction(formData: FormData) {
  await guard();
  const original = String(formData.get("originalSlug") ?? "");
  const slug = String(formData.get("slug") ?? "").trim();
  const published = formData.get("published") === "on";
  const en = isEn(formData);
  const lang = en ? "&lang=en" : "";
  const back = (q: string) => `${BASE}?p=${encodeURIComponent(original)}${lang}&${q}`;

  if (!SLUG_PATTERN.test(slug)) redirect(back("error=slug"));
  let doc: unknown;
  try {
    doc = JSON.parse(String(formData.get("content") ?? ""));
  } catch {
    redirect(back("error=json"));
  }
  if (!validDoc(doc)) redirect(back("error=shape"));

  const prisma = getPrisma();
  const taken = { where: { slug } };
  if (slug !== original && (en ? await prisma.blogPostEn.findUnique(taken) : await prisma.blogPost.findUnique(taken))) redirect(back("error=taken"));
  const ukSlug = String(formData.get("ukSlug") ?? "") || null;
  if (en && ukSlug && (await prisma.blogPostEn.findFirst({ where: { ukSlug, slug: { not: original } } }))) redirect(back("error=pair"));
  // Головна стаття в каталозі лише одна: позначка знімається з інших
  if (doc.featured) {
    const where = { where: { slug: { not: original } } };
    const others = en ? await prisma.blogPostEn.findMany(where) : await prisma.blogPost.findMany(where);
    for (const r of others) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { featured, ...rest } = r.content as unknown as BlogDoc;
      if (!featured) continue;
      const update = { where: { slug: r.slug }, data: { content: rest as never } };
      if (en) await prisma.blogPostEn.update(update);
      else await prisma.blogPost.update(update);
    }
  }
  if (en) await prisma.blogPostEn.update({ where: { slug: original }, data: { slug, ukSlug, published, content: doc as never } });
  else
    await prisma.$transaction([
      prisma.blogPost.update({ where: { slug: original }, data: { slug, published, content: doc as never } }),
      // Англійська стаття посилається на українську пару за адресою
      ...(slug !== original ? [prisma.blogPostEn.updateMany({ where: { ukSlug: original }, data: { ukSlug: slug } })] : []),
    ]);
  refreshSite();
  redirect(`${BASE}?p=${encodeURIComponent(slug)}${lang}&saved=1`);
}

export async function createPostAction(formData: FormData) {
  await guard();
  const title = String(formData.get("title") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  const en = isEn(formData);
  const lang = en ? "lang=en&" : "";
  if (!title) redirect(`${BASE}?${lang}error=title`);
  if (!SLUG_PATTERN.test(slug)) redirect(`${BASE}?${lang}error=slug`);
  await (en ? loadBlogRecordsEn() : loadBlogRecords()); // перше заповнення, якщо таблиця ще порожня
  const prisma = getPrisma();
  const taken = { where: { slug } };
  if (en ? await prisma.blogPostEn.findUnique(taken) : await prisma.blogPost.findUnique(taken)) redirect(`${BASE}?${lang}error=taken`);
  const data = { slug, published: false, content: newBlogDoc(title, en ? "en" : "uk") as never };
  if (en) await prisma.blogPostEn.create({ data });
  else await prisma.blogPost.create({ data });
  redirect(`${BASE}?${lang}p=${encodeURIComponent(slug)}&created=1`);
}

export async function deletePostAction(formData: FormData) {
  await guard();
  const slug = String(formData.get("slug") ?? "");
  const en = isEn(formData);
  const prisma = getPrisma();
  if (en) await prisma.blogPostEn.deleteMany({ where: { slug } });
  else
    await prisma.$transaction([
      prisma.blogPost.deleteMany({ where: { slug } }),
      prisma.blogPostEn.updateMany({ where: { ukSlug: slug }, data: { ukSlug: null } }),
    ]);
  refreshSite();
  redirect(`${BASE}?${en ? "lang=en&" : ""}deleted=1`);
}

export async function togglePostAction(formData: FormData) {
  await guard();
  const slug = String(formData.get("slug") ?? "");
  const en = isEn(formData);
  const prisma = getPrisma();
  const query = { where: { slug }, select: { published: true } };
  const row = en ? await prisma.blogPostEn.findUnique(query) : await prisma.blogPost.findUnique(query);
  if (row) {
    const update = { where: { slug }, data: { published: !row.published } };
    if (en) await prisma.blogPostEn.update(update);
    else await prisma.blogPost.update(update);
    refreshSite();
  }
  redirect(`${BASE}?p=${encodeURIComponent(String(formData.get("current") ?? slug))}${en ? "&lang=en" : ""}`);
}
