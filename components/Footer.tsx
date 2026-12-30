import Link from "next/link";
import { CONTACT } from "@/lib/content";
import { localePath, pick, type Locale } from "@/lib/i18n";
import { siteContent } from "@/lib/site-content";
import { RequestButton } from "./RequestButton";
import { Chars, Mark } from "./ui";

export function Footer({ locale = "uk" }: { locale?: Locale }) {
  const t = pick(locale);
  const l = (path: string) => localePath(locale, path);
  const { NAV, SERVICES } = siteContent(locale);
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft__top">
          <div className="ft__brand">
            <Link className="ft__logo" href={l("/")} aria-label={t("Vektra, на головну", "Vektra, home page")} data-chars>
              <Chars text="Vektra" />
              <Mark className="ft__mark" />
            </Link>
          </div>
          <div>
            <p className="ft__h">{t("[ Навігація ]", "[ Navigation ]")}</p>
            <div className="ft__list">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href}>{n.label}</Link>
              ))}
            </div>
            <RequestButton variant="link" className="ft__cta">{t("Обговорити проєкт", "Discuss your project")}</RequestButton>
          </div>
          <div>
            <p className="ft__h">{t("[ Послуги ]", "[ Services ]")}</p>
            <div className="ft__list">
              {SERVICES.map((s) => (
                <Link key={s.slug} href={l(`/services/${s.slug}`)}>{s.name}</Link>
              ))}
            </div>
          </div>
          <div>
            <p className="ft__h">{t("[ Мережі ]", "[ Social ]")}</p>
            <div className="ft__list ft__list--1">
              {CONTACT.socials.map((s) => (
                <a key={s.label} href={s.href}>{s.label}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="ft__bot">
          <span>© 2026 Vektra Agency. All Rights Reserved.</span>
          <span>
            <Link href={l("/cookies")}>Cookies</Link>
            <Link href={l("/privacy")}>Privacy Policy</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
