"use client";

import Link from "next/link";
import type { SyntheticEvent } from "react";
import { counterpart, localeOf } from "@/lib/i18n";

/**
 * Перемикач мов. Для звичайних сторінок пара відома одразу. Для статей і кейсів точна адреса
 * залежить від бази, тож перед кліком беремо її з hreflang сторінки; якщо пари немає, лишається розділ.
 */
export function LangSwitch({ path }: { path: string }) {
  const locale = localeOf(path);
  const other = locale === "en" ? "uk" : "en";
  const resolve = (e: SyntheticEvent<HTMLAnchorElement>) => {
    const pair = document.head.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${other}"]`);
    if (pair) e.currentTarget.setAttribute("href", new URL(pair.href).pathname);
  };
  const link = (
    <Link
      href={counterpart(path)}
      hrefLang={other}
      prefetch={false}
      aria-label={other === "en" ? "English version" : "Ukrainian version"}
      onPointerEnter={resolve}
      onPointerDown={resolve}
      onFocus={resolve}
    >
      {other === "en" ? "EN" : "UA"}
    </Link>
  );
  const current = <span aria-hidden="true">{locale === "en" ? "EN" : "UA"}</span>;
  return (
    <div className="hd__lang">
      {locale === "en" ? link : current}
      <i aria-hidden="true">/</i>
      {locale === "en" ? current : link}
    </div>
  );
}
