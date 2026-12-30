import { ServicesView } from "@/components/pages/ServicesView";
import { pageMeta } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = pageMeta({
  title: "Web Design, Branding & Development Services",
  description: "Strategy and branding, UX/UI design, web development, digital, QA and automation from one team. Take a single service or the full cycle, with prices from €300.",
  path: "/en/services",
});

export default function ServicesPage() {
  return <ServicesView locale="en" />;
}
