import { CookiesView } from "@/components/pages/CookiesView";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Cookies",
  description: "Which cookies and similar technologies the Vektra Agency website uses.",
  path: "/en/cookies",
});

export default function CookiesPage() {
  return <CookiesView locale="en" />;
}
