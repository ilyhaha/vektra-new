import { ContactsView } from "@/components/pages/ContactsView";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact",
  description: "Tell us about your website, online store or redesign. Write by email, Telegram or WhatsApp, or send the form, and we’ll come back with questions and next steps.",
  path: "/en/contacts",
});

export default function ContactsPage() {
  return <ContactsView locale="en" />;
}
