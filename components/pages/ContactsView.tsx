import { pick, type Locale } from "@/lib/i18n";
import { Illustration } from "@/components/Illustration";
import { ContactForm } from "@/components/interactive";
import { Lines } from "@/components/sections";
import { Arrow, Label, Star } from "@/components/ui";
import { CONTACT } from "@/lib/content";

export function ContactsView({ locale = "uk" }: { locale?: Locale }) {
  const t = pick(locale);
  const rows = [
    { k: t("Телефон", "Phone"), v: CONTACT.phone.label, href: CONTACT.phone.href },
    { k: "Email", v: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { k: "Telegram", v: t("Написати в Telegram", "Message us on Telegram"), href: CONTACT.telegram.href },
    { k: "WhatsApp", v: CONTACT.whatsapp.label, href: CONTACT.whatsapp.href },
    { k: "Instagram", v: "@vektra_agency", href: CONTACT.socials[0].href },
  ];
  return (
    <>
      <section className="sec g2 ct-hero" data-hero>
        <Illustration name="vortex" fit="cover" className="fx ct-hero__il" brightness={0.6} />
        <Star className="star--a" style={{ left: "58rem", top: "80rem" }} />
        <div className="wrap ct-g">
          <div className="ct-l">
            <Label>(01) / Contact</Label>
            <Lines as="h1" className="d100" lines={[{ t: t("Почнемо", "Let’s start") }, { t: t("з вашої", "with your"), dim: true }, { t: t("задачі.", "problem.") }]} />
            <p className="ct-l__p body18" data-r>{t("Розкажіть, що потрібно створити, змінити або покращити. Ми розберемо задачу та запропонуємо оптимальний формат роботи.", "Tell us what needs creating, changing or improving. We’ll look into it and suggest the best way to work together.")}</p>
          </div>
          <ContactForm />
        </div>
      </section>
      <section className="sec g2 ct-direct">
        <span className="hr hr--full" data-hr />
        <div className="wrap ct-direct__g">
          <Lines className="h1" lines={[{ t: t("Або напишіть", "Or write") }, { t: t("напряму.", "to us directly."), dim: true }]} />
          <div>
            {rows.map((r) => (
              <a className="ct-row" href={r.href} key={r.k} data-r>
                <span className="small">{r.k}</span>
                <b>{r.v}</b>
                <Arrow />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
