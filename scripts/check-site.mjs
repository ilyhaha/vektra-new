/**
 * Перевірка сайту за sitemap: відповіді, canonical, взаємні hreflang, мова сторінок, посилання, 404.
 * Запуск: node scripts/check-site.mjs http://localhost:3100
 */
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const errors = [];
const fail = (path, message) => errors.push(`${path}: ${message}`);
const attr = (tag, name) => new RegExp(`${name}="([^"]*)"`, "i").exec(tag)?.[1]?.replace(/&amp;/g, "&");

const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const site = new URL(/<loc>([^<]+)<\/loc>/.exec(xml)[1]).origin;
const pathOf = (url) => new URL(url, site).pathname;
const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, body]) => ({
  path: pathOf(/<loc>([^<]+)/.exec(body)[1]),
  alternates: Object.fromEntries([...body.matchAll(/<xhtml:link[^>]*>/g)].map(([tag]) => [attr(tag, "hreflang"), pathOf(attr(tag, "href"))])),
}));
const paths = new Set(entries.map((e) => e.path));
if (paths.size !== entries.length) fail("/sitemap.xml", "адреси повторюються");

const pages = new Map();
const links = new Map();
const queue = [...entries];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let e; (e = queue.shift()); ) {
      const res = await fetch(base + e.path, { redirect: "manual" });
      if (res.status !== 200) { fail(e.path, `статус ${res.status}`); continue; }
      const html = await res.text();
      const head = html.slice(0, html.indexOf("</head>"));
      const en = e.path === "/en" || e.path.startsWith("/en/");
      const tags = [...head.matchAll(/<link[^>]*>/g)].map((m) => m[0]);
      const canonical = tags.filter((t) => attr(t, "rel") === "canonical").map((t) => attr(t, "href"));
      const hreflang = Object.fromEntries(tags.filter((t) => attr(t, "hreflang")).map((t) => [attr(t, "hreflang"), pathOf(attr(t, "href"))]));
      const title = /<title>([^<]*)/.exec(head)?.[1] ?? "";
      const description = attr(/<meta name="description"[^>]*>/.exec(head)?.[0] ?? "", "content") ?? "";
      pages.set(e.path, { hreflang, title, description });

      if (canonical.length !== 1 || !canonical[0].startsWith(site) || pathOf(canonical[0]) !== e.path) fail(e.path, `canonical ${canonical}`);
      if (/<meta name="robots"[^>]*noindex/.test(head)) fail(e.path, "noindex");
      if (attr(/<html[^>]*>/.exec(html)[0], "lang") !== (en ? "en" : "uk")) fail(e.path, "неправильний lang");
      if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) fail(e.path, "h1 має бути один");
      if (JSON.stringify(Object.entries(hreflang).sort()) !== JSON.stringify(Object.entries(e.alternates).sort())) fail(e.path, "hreflang на сторінці й у sitemap різні");
      if (Object.keys(hreflang).length && hreflang[en ? "en" : "uk"] !== e.path) fail(e.path, "hreflang не вказує на саму сторінку");
      for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        try { JSON.parse(json); } catch { fail(e.path, "зламаний JSON-LD"); }
        if (en && /USD|uk-UA/.test(json)) fail(e.path, "українські дані в JSON-LD");
      }
      if (en) {
        const cyrillic = html.match(/[^<>"]{0,30}[а-яіїєґ]+[^<>"]{0,30}/i);
        if (cyrillic) fail(e.path, `кирилиця: ${cyrillic[0]}`);
        if (/LiqPay|Monobank/.test(html)) fail(e.path, "українська платіжна система");
      }
      for (const [tag] of html.slice(head.length).matchAll(/<a [^>]*>/g)) {
        const href = attr(tag, "href");
        if (!href?.startsWith("/")) continue;
        const target = pathOf(href);
        if (!attr(tag, "hreflang") && (target === "/en" || target.startsWith("/en/")) !== en) fail(e.path, `посилання на іншу мову: ${href}`);
        if (!links.has(target)) links.set(target, e.path);
      }
    }
  }),
);

for (const [path, { hreflang }] of pages)
  for (const target of Object.values(hreflang)) {
    const back = pages.get(target)?.hreflang;
    if (!back || !Object.values(back).includes(path)) fail(path, `hreflang без зворотного посилання: ${target}`);
  }
for (const key of ["title", "description"]) {
  const seen = new Map();
  for (const [path, page] of pages) {
    if (!page[key]) fail(path, `немає ${key}`);
    // Однакова назва в парі мов — не дубль: сторінки повʼязані hreflang
    const id = `${path.startsWith("/en") ? "en" : "uk"} ${page[key]}`;
    if (page[key] && seen.has(id)) fail(path, `${key} як на ${seen.get(id)}`);
    seen.set(id, path);
  }
}
for (const [target, from] of links)
  if (!paths.has(target)) {
    const { status } = await fetch(base + target, { redirect: "manual" });
    fail(from, status === 200 ? `посилання на сторінку поза sitemap: ${target}` : `бите посилання (${status}): ${target}`);
  }
for (const p of ["/no-such-page", "/en/no-such-page", "/projects/no-such", "/en/projects/no-such", "/en/services/no-such", "/en/blog/no-such"]) {
  const { status } = await fetch(base + p);
  if (status !== 404) fail(p, `очікували 404, отримали ${status}`);
}

const en = [...pages.keys()].filter((p) => p.startsWith("/en")).length;
console.log(`Сторінок: ${pages.size} (українських ${pages.size - en}, англійських ${en})`);
const long = [...pages].filter(([p, x]) => p.startsWith("/en") && (x.title.replace(/&amp;/g, "&").length > 65 || x.description.length > 165));
for (const [p, x] of long) console.log(`Увага, задовгий title або description: ${p} (${x.title.length}, ${x.description.length})`);
console.log(errors.length ? `Помилок: ${errors.length}\n${errors.join("\n")}` : "Помилок немає");
process.exit(errors.length ? 1 : 0);
