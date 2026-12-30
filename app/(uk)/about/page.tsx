import { AboutView } from "@/components/pages/AboutView";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Про нас",
  description: "Vektra — digital-агенція, що поєднує стратегію, дизайн і технології.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutView />;
}
