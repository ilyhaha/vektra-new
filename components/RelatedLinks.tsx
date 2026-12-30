import { pick, type Locale } from "@/lib/i18n";
import { Label, TextLink } from "./ui";

export type RelatedLink = { href: string; label: string };

/** Перелінковка на вужчі сторінки послуг: тип продукту або ніша. */
export function RelatedLinks({ links, label, locale = "uk" }: { links: RelatedLink[]; label?: string; locale?: Locale }) {
  if (!links.length) return null;
  return (
    <section className="sec g2 rl">
      <div className="wrap rl__g">
        <Label className="rl__l">{label ?? pick(locale)("Також розробляємо", "We also build")}</Label>
        <ul className="rl__list">
          {links.map((l) => (
            <li key={l.href} data-r>
              <TextLink href={l.href}>{l.label}</TextLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
