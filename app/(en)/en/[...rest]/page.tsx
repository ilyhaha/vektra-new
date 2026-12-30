import { notFound } from "next/navigation";

/** Кореневих layout два, тому невідомі адреси ловить кожна мова сама й показує свою сторінку 404. */
export default function UnknownPage() {
  notFound();
}
