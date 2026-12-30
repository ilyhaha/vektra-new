"use client";

import { deletePostAction } from "./actions";
import type { Locale } from "@/lib/i18n";
import { SubmitButton } from "../projects/SubmitButton";

export function DeletePostButton({ slug, locale = "uk", title, disabled }: { slug: string; locale?: Locale; title: string; disabled?: boolean }) {
  return (
    <form
      action={deletePostAction}
      onSubmit={(e) => {
        if (!confirm(`Видалити статтю «${title}»? Її сторінка зникне з сайту. Це не можна скасувати.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="slug" value={slug} />
      <input type="hidden" name="locale" value={locale} />
      <SubmitButton className="admin-remove-item pe-danger" disabled={disabled} pending="Видаляю…">Видалити</SubmitButton>
    </form>
  );
}
