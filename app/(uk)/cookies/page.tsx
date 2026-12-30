import { CookiesView } from "@/components/pages/CookiesView";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Cookies",
  description: "Які cookies і схожі технології використовує сайт Vektra Agency.",
  path: "/cookies",
});

export default function CookiesPage() {
  return <CookiesView />;
}
