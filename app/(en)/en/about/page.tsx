import { AboutView } from "@/components/pages/AboutView";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Us",
  description: "Meet Vektra, a remote digital agency based in Ukraine. One team for strategy, branding, UX/UI design and development, working with clients in Europe and beyond.",
  path: "/en/about",
});

export default function AboutPage() {
  return <AboutView locale="en" />;
}
