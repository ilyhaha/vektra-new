"use client";

import { deleteProjectAction } from "./actions";
import type { Locale } from "@/lib/i18n";
import { SubmitButton } from "./SubmitButton";

export function DeleteProjectButton({ slug, locale = "uk", name, disabled }: { slug: string; locale?: Locale; name: string; disabled?: boolean }) {
  return (
    <form
      action={deleteProjectAction}
      onSubmit={(e) => {
        if (!confirm(locale === "en" ? `Видалити англійську версію проєкту «${name}»? Українська лишиться. Це не можна скасувати.` : `Видалити проєкт «${name}» разом з англійською версією? Сторінки зникнуть із сайту. Це не можна скасувати.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="slug" value={slug} />
      <input type="hidden" name="locale" value={locale} />
      <SubmitButton className="admin-remove-item pe-danger" disabled={disabled} pending="Видаляю…">Видалити</SubmitButton>
    </form>
  );
}
