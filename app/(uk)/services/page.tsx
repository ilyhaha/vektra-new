import { ServicesView } from "@/components/pages/ServicesView";
import { pageMeta } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = pageMeta({
  title: "Послуги",
  description: "Стратегія та брендинг, UX/UI дизайн, розробка, digital, тестування й автоматизація в одній команді.",
  path: "/services",
});

export default function ServicesPage() {
  return <ServicesView />;
}
