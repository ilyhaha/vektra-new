import type { ReactNode } from "react";
import { shellMetadata, shellViewport, SiteShell } from "@/components/SiteShell";

export const metadata = shellMetadata("uk");
export const viewport = shellViewport;

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteShell locale="uk">{children}</SiteShell>;
}
