import { localePath, pick, type Locale } from "@/lib/i18n";
import { Illustration } from "@/components/Illustration";
import { Lines } from "@/components/sections";
import { TextLink } from "@/components/ui";

export function NotFoundView({ locale = "uk" }: { locale?: Locale }) {
  const t = pick(locale);
  return (
    <section className="sec g4 nf" data-hero>
      <Illustration name="knot" className="fx nf__il" density={1.3} />
      <Lines as="h1" className="d120 nf__h" lines={[{ t: "404" }, { t: t("Сторінку", "Page"), dim: true }, { t: t("не знайдено", "not found") }]} />
      <div className="nf__go" data-r><TextLink href={localePath(locale, "/")}>{t("На головну", "Back to home")}</TextLink></div>
    </section>
  );
}
