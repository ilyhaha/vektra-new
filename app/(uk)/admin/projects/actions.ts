"use server";

import { createHash } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getPrisma } from "@/lib/prisma";
import { hasAdminSession } from "@/lib/admin-auth";
import { loadProjectRecords, loadProjectRecordsEn } from "@/lib/projects";
import { SLUG_PATTERN, newProjectDoc, type ProjectDoc } from "@/lib/project-docs";

const BASE = "/admin/projects";

const isEn = (formData: FormData) => formData.get("locale") === "en";

async function guard() {
  if (!(await hasAdminSession())) redirect("/admin/login");
}

/** Проєкти видно на головній, /projects, сторінках кейсів і послуг — оновлюємо все. */
function refreshSite() {
  revalidatePath("/", "layout");
}

const isObj = (v: unknown): v is Record<string, unknown> => Boolean(v) && typeof v === "object" && !Array.isArray(v);

/** Мінімальна перевірка структури, щоб зламаний JSON не поклав сторінку кейсу. */
function validDoc(v: unknown): v is ProjectDoc {
  if (!isObj(v) || !isObj(v.card) || !isObj(v.case)) return false;
  const { card, case: c } = v;
  const strings = ["name", "home", "image", "alt", "lead", "rest", "category", "services"];
  if (strings.some((k) => typeof card[k] !== "string") || !String(card.name).trim()) return false;
  if (!Array.isArray(card.tags) || !Array.isArray(card.cats)) return false;
  if (!Array.isArray(c.statement) || typeof c.description !== "string" || !isObj(c.meta)) return false;
  if (!isObj(c.hero) || !isObj(c.hero.media)) return false;
  if (!isObj(c.overview) || !Array.isArray(c.overview.headline) || !Array.isArray(c.overview.body)) return false;
  return true;
}

export async function saveProjectAction(formData: FormData) {
  await guard();
  const original = String(formData.get("originalSlug") ?? "");
  const slug = String(formData.get("slug") ?? "").trim();
  const published = formData.get("published") === "on";
  const en = isEn(formData);
  const back = (q: string) => `${BASE}?p=${encodeURIComponent(original)}${en ? "&lang=en" : ""}&${q}`;

  if (!SLUG_PATTERN.test(slug)) redirect(back("error=slug"));
  let doc: unknown;
  try {
    doc = JSON.parse(String(formData.get("content") ?? ""));
  } catch {
    redirect(back("error=json"));
  }
  if (!validDoc(doc)) redirect(back("error=shape"));

  const prisma = getPrisma();
  if (en) {
    // Адреса спільна з українською версією й змінюється лише там
    await prisma.projectEntryEn.update({ where: { slug: original }, data: { published, content: doc as never } });
    refreshSite();
    redirect(back("saved=1"));
  }
  if (slug !== original && (await prisma.projectEntry.findUnique({ where: { slug } }))) redirect(back("error=taken"));
  await prisma.$transaction([
    prisma.projectEntry.update({ where: { slug: original }, data: { slug, published, content: doc as never } }),
    // Англійська версія живе за тією ж адресою, тож перейменовується разом з українською
    ...(slug !== original ? [prisma.projectEntryEn.updateMany({ where: { slug: original }, data: { slug } })] : []),
  ]);
  refreshSite();
  redirect(`${BASE}?p=${encodeURIComponent(slug)}&saved=1`);
}

export async function createProjectAction(formData: FormData) {
  await guard();
  const name = String(formData.get("name") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  if (!name) redirect(`${BASE}?error=name`);
  if (!SLUG_PATTERN.test(slug)) redirect(`${BASE}?error=slug`);
  await loadProjectRecords(); // перше заповнення, якщо таблиця ще порожня
  const prisma = getPrisma();
  if (await prisma.projectEntry.findUnique({ where: { slug } })) redirect(`${BASE}?error=taken`);
  const last = await prisma.projectEntry.aggregate({ _max: { position: true } });
  await prisma.projectEntry.create({
    data: { slug, position: (last._max.position ?? -1) + 1, published: false, content: newProjectDoc(name) as never },
  });
  refreshSite();
  redirect(`${BASE}?p=${encodeURIComponent(slug)}&created=1`);
}

/** Англійська чернетка: копія українського тексту, яку далі перекладають у редакторі. */
export async function createEnglishProjectAction(formData: FormData) {
  await guard();
  const slug = String(formData.get("slug") ?? "");
  await loadProjectRecordsEn(); // перше заповнення, якщо таблиця ще порожня
  const prisma = getPrisma();
  const uk = await prisma.projectEntry.findUnique({ where: { slug } });
  if (uk) await prisma.projectEntryEn.upsert({ where: { slug }, create: { slug, published: false, content: uk.content as never }, update: {} });
  redirect(`${BASE}?p=${encodeURIComponent(slug)}&lang=en&created=1`);
}

export async function deleteProjectAction(formData: FormData) {
  await guard();
  const slug = String(formData.get("slug") ?? "");
  const en = isEn(formData);
  const prisma = getPrisma();
  await prisma.projectEntryEn.deleteMany({ where: { slug } });
  if (!en) await prisma.projectEntry.deleteMany({ where: { slug } });
  refreshSite();
  redirect(`${BASE}?${en ? `p=${encodeURIComponent(slug)}&lang=en&` : ""}deleted=1`);
}

export async function moveProjectAction(formData: FormData) {
  await guard();
  const slug = String(formData.get("slug") ?? "");
  const dir = formData.get("dir") === "up" ? -1 : 1;
  const prisma = getPrisma();
  const rows = await prisma.projectEntry.findMany({ orderBy: [{ position: "asc" }, { createdAt: "asc" }], select: { slug: true } });
  const order = rows.map((r) => r.slug);
  const i = order.indexOf(slug);
  const j = i + dir;
  if (i >= 0 && j >= 0 && j < order.length) {
    [order[i], order[j]] = [order[j], order[i]];
    await prisma.$transaction(order.map((s, position) => prisma.projectEntry.update({ where: { slug: s }, data: { position } })));
    refreshSite();
  }
  redirect(`${BASE}?p=${encodeURIComponent(String(formData.get("current") ?? slug))}`);
}

export async function togglePublishedAction(formData: FormData) {
  await guard();
  const slug = String(formData.get("slug") ?? "");
  const en = isEn(formData);
  const prisma = getPrisma();
  const query = { where: { slug }, select: { published: true } };
  const row = en ? await prisma.projectEntryEn.findUnique(query) : await prisma.projectEntry.findUnique(query);
  if (row) {
    const update = { where: { slug }, data: { published: !row.published } };
    if (en) await prisma.projectEntryEn.update(update);
    else await prisma.projectEntry.update(update);
    refreshSite();
  }
  redirect(`${BASE}?p=${encodeURIComponent(String(formData.get("current") ?? slug))}${en ? "&lang=en" : ""}`);
}

export type UploadTicket =
  | { ok: true; cloudName: string; apiKey: string; timestamp: number; folder: string; signature: string }
  | { ok: false; error: string };

/**
 * Підпис для прямого завантаження файлу з браузера на Cloudinary.
 * Секрет лишається на сервері; файл іде одразу в Cloudinary, минаючи сервер сайту.
 */
export async function signUploadAction(): Promise<UploadTicket> {
  if (!(await hasAdminSession())) return { ok: false, error: "Сесія завершилась. Увійдіть знову." };
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY;
  const secret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !secret) return { ok: false, error: "Cloudinary не налаштовано: перевірте змінні середовища." };
  const timestamp = Math.round(Date.now() / 1000);
  const folder = "vektra/projects";
  const signature = createHash("sha1").update(`folder=${folder}&timestamp=${timestamp}${secret}`).digest("hex");
  return { ok: true, cloudName, apiKey, timestamp, folder, signature };
}
