import { ContactsView } from "@/components/pages/ContactsView";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Контакти",
  description: "Розкажіть, що потрібно створити, змінити або покращити.",
  path: "/contacts",
});

export default function ContactsPage() {
  return <ContactsView />;
}
