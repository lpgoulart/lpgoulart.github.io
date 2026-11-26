"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { useCapabilities } from "@/hooks/useCapabilities";
import ScrollDriver from "./ScrollDriver";
import Nav from "./ui/Nav";

const Experience = dynamic(() => import("./three/Experience"), { ssr: false });

/**
 * Decides how the journey is rendered:
 *  • WebGL + motion OK → the persistent 3D world behind the content
 *  • no WebGL or prefers-reduced-motion → graceful 2D fallback (themed
 *    section backgrounds + a static coral timeline), same content.
 */
export default function JourneyShell() {
  const caps = useCapabilities();
  const use3D = caps.ready && caps.webgl && !caps.reducedMotion;

  useEffect(() => {
    if (!caps.ready) return;
    document.documentElement.dataset.gl = use3D ? "on" : "off";
  }, [caps.ready, use3D]);

  return (
    <>
      {use3D && (
        <div className="fixed inset-0 z-0" aria-hidden>
          <Experience tier={caps.tier} reduced={caps.reducedMotion} />
        </div>
      )}
      {caps.ready && <ScrollDriver smooth={!caps.reducedMotion} />}
      <Nav />
    </>
  );
}
