import JourneyShell from "@/components/JourneyShell";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import { Education, Experience } from "@/components/sections/Timeline";
import Stack from "@/components/sections/Stack";
import Projects from "@/components/sections/Projects";
import Lab from "@/components/sections/Lab";
import Contact from "@/components/sections/Contact";

/**
 * The journey. All content is real DOM (readable, indexable, keyboard
 * accessible); the 3D world renders behind it as a fixed canvas.
 */
export default function Home() {
  return (
    <>
      <JourneyShell />
      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Experience />
        <Stack />
        <Projects />
        <Lab />
        <Contact />
      </main>
    </>
  );
}
