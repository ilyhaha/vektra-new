import { NotFoundView } from "@/components/pages/NotFoundView";
import { shellMetadata, shellViewport, SiteShell } from "@/components/SiteShell";

/**
 * Сторінка 404 для адрес, яких немає на сайті. Кореневих layout два, тому спільної 404 без цього файлу
 * Next не збирає. Адреси під /en ловить app/(en)/en/[...rest] і показує англійську версію.
 */
export const metadata = shellMetadata("uk");
export const viewport = shellViewport;

export default function GlobalNotFound() {
  return (
    <SiteShell locale="uk">
      <NotFoundView />
    </SiteShell>
  );
}
