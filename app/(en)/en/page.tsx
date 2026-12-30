import { HomeView } from "@/components/pages/HomeView";
import { homeTitle, pageMeta, siteDescription } from "@/lib/site";

/** Контент редагується в адмінці й зберігається в базі: зміни з’являються на сайті протягом 5 хвилин без нового деплою. */
export const revalidate = 300;

export const metadata = pageMeta({ title: homeTitle("en"), description: siteDescription("en"), path: "/en" });

export default function HomePage() {
  return <HomeView locale="en" />;
}
