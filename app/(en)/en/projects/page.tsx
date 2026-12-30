import { ProjectsView } from "@/components/pages/ProjectsView";
import { pageMeta } from "@/lib/site";

/** Контент редагується в адмінці й зберігається в базі: зміни з’являються на сайті протягом 5 хвилин без нового деплою. */
export const revalidate = 300;

export const metadata = pageMeta({
  title: "Web Design & Development Case Studies",
  description: "Vektra case studies: online stores, a dental clinic website, a CRM and brand concepts. See the problem, the design decisions and the result behind each project.",
  path: "/en/projects",
});

export default function ProjectsPage() {
  return <ProjectsView locale="en" />;
}
