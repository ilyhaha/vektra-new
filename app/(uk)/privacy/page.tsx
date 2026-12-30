import { PrivacyView } from "@/components/pages/PrivacyView";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Політика конфіденційності",
  description: "Які дані збирає сайт Vektra Agency, навіщо, де вони зберігаються і як попросити їх видалити.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <PrivacyView />;
}
