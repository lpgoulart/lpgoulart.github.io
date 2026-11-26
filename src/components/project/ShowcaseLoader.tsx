"use client";

import dynamic from "next/dynamic";
import type { Project } from "@/content/projects";

const DeviceShowcase = dynamic(() => import("./DeviceShowcase"), {
  ssr: false,
  loading: () => <div className="aspect-[4/5] w-full animate-pulse rounded-[2rem] bg-ink-raised sm:aspect-[16/10]" />,
});

export default function Showcase({ project }: { project: Project }) {
  return <DeviceShowcase project={project} />;
}
