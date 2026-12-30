import type { Metadata } from "next";
import { serviceDescription, serviceTitle, ServiceView } from "@/components/pages/ServiceView";
import { findLanding, landings } from "@/lib/landings";
import { pageMeta } from "@/lib/site";
import { siteContent } from "@/lib/site-content";

type Props = { params: Promise<{ slug: string }> };

const { SERVICES } = siteContent("en");

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return [...SERVICES, ...landings("en")].map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const path = `/en/services/${slug}`;
  const s = SERVICES.find((x) => x.slug === slug);
  if (s) return pageMeta({ title: serviceTitle(s), description: serviceDescription(s), path });
  const landing = findLanding(slug, "en");
  if (landing) return pageMeta({ title: landing.seoTitle, description: landing.seoDescription, path });
  return {};
}

export default async function ServicePage({ params }: Props) {
  return <ServiceView slug={(await params).slug} locale="en" />;
}
