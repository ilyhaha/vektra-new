import { HomeView } from "@/components/pages/HomeView";
import { homeTitle, pageMeta, siteDescription } from "@/lib/site";

/** Контент редагується в адмінці й зберігається в базі: зміни з’являються на сайті протягом 5 хвилин без нового деплою. */
export const revalidate = 300;

export const metadata = pageMeta({ title: homeTitle("uk"), description: siteDescription("uk"), path: "/" });

export default function HomePage() {
  return <HomeView />;
}
