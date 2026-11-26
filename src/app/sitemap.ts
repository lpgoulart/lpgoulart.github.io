import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { projects } from "@/content/projects";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://lpgoulart.github.io";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, priority: 1 },
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}/`, priority: p.featured ? 0.9 : 0.7 })),
  ];
}
