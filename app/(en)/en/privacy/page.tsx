import { PrivacyView } from "@/components/pages/PrivacyView";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "What data the Vektra Agency website collects, why, where it is stored and how to ask us to delete it.",
  path: "/en/privacy",
});

export default function PrivacyPage() {
  return <PrivacyView locale="en" />;
}
