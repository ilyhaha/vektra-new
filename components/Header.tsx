"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CONTACT } from "@/lib/content";
import { localeOf, localePath, pick } from "@/lib/i18n";
import { siteContent } from "@/lib/site-content";
import { LangSwitch } from "./LangSwitch";
import { RequestButton } from "./RequestButton";

let cachedCount: number | null = null;
let countPromise: Promise<number> | null = null;

const fetchCount = async () => {
  if (cachedCount !== null) return cachedCount;

  if (!countPromise) {
    countPromise = fetch("/api/get-count")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch count");
        return response.json();
      })
      .then((data) => {
        cachedCount = data.count;
        return data.count;
      })
      .catch((error) => {
        countPromise = null;
        throw error;
      });
  }

  return countPromise;
};

export function Header() {
  const path = usePathname();
  const locale = localeOf(path);
  const t = pick(locale);
  const { NAV, SERVICES } = siteContent(locale);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetchCount().then(setCount).catch(console.error);
  }, []);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node))
        setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    if (
      panel.current &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.fromTo(
        panel.current.querySelectorAll("[data-m]"),
        { y: 16, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.035,
          delay: 0.12,
        },
      );
    }
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`hd ${open ? "is-open" : ""}`} data-intro="header">
      <div className="hd__box" ref={box}>
        <div className="hd__bar">
          <Link className="hd__logo" href={localePath(locale, "/")} aria-label={t("Vektra, на головну", "Vektra, home page")}>
            Vektra
          </Link>
          <nav className="hd__nav" aria-label={t("Основна навігація", "Main navigation")}>
            {NAV.map((n) => {
              const on = path === n.href || path.startsWith(n.href + "/");
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={on ? "is-on" : ""}
                  aria-current={on ? "page" : undefined}
                >
                  <Roll>{n.label}</Roll>
                  {n.count && count ? <sup>{count}</sup> : null}
                </Link>
              );
            })}
          </nav>
          <LangSwitch path={path} />
          <button
            className="hd__burger"
            type="button"
            aria-label={open ? t("Закрити меню", "Close menu") : t("Відкрити меню", "Open menu")}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
        <div
          className="hd__panel"
          ref={panel}
          aria-hidden={!open}
          inert={!open}
        >
          <div className="hd__panel-in">
            <nav className="hd__mnav" aria-label={t("Меню", "Menu")}>
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} data-m>
                  {n.label}
                  {n.count ? <sup>{n.count}</sup> : null}
                </Link>
              ))}
            </nav>
            <div className="hd__services">
              {SERVICES.map((s) => (
                <Link key={s.slug} href={localePath(locale, `/services/${s.slug}`)} data-m>
                  {s.name}
                </Link>
              ))}
            </div>
            <div className="hd__meta">
              <div data-m>
                <p>{t("[ Ми на зв’язку ]", "[ Get in touch ]")}</p>
                <ul>
                  <li>
                    <a href={CONTACT.phone.href}>{CONTACT.phone.label}</a>
                  </li>
                  <li>
                    <a href={CONTACT.telegram.href} target="_blank" rel="noopener noreferrer">{CONTACT.telegram.label}</a>
                  </li>
                  <li>
                    <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                  </li>
                </ul>
              </div>
              <div data-m>
                <p>{t("[ Соц.мережі ]", "[ Social ]")}</p>
                <ul>
                  {CONTACT.socials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href}>{s.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="hd__cta" data-m onClick={() => setOpen(false)}>
              <RequestButton variant="white">{t("Обговорити проєкт", "Discuss your project")}</RequestButton>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function Roll({ children }: { children: string }) {
  return (
    <span className="roll" data-t={children}>
      <span>{children}</span>
    </span>
  );
}
