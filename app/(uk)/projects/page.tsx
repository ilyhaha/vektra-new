import { ProjectsView } from "@/components/pages/ProjectsView";
import { pageMeta } from "@/lib/site";

/** Контент редагується в адмінці й зберігається в базі: зміни з’являються на сайті протягом 5 хвилин без нового деплою. */
export const revalidate = 300;

export const metadata = pageMeta({
  title: "Проєкти",
  description: "Кейси Vektra: як стратегія, дизайн і технології вирішують реальні задачі бізнесу.",
  path: "/projects",
});

export default function ProjectsPage() {
  return <ProjectsView />;
}
