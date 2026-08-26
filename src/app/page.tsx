import { Sidebar } from "@/components/sidebar";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Education } from "@/components/education";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Research } from "@/components/research";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-lab-bg text-lab-white">
      {/* Top Navigation */}

      <Sidebar />

      {/* Main Content */}

      <main className="min-h-screen">
        <div
          className="
            mx-auto
            w-full
            max-w-[1400px]
            px-5
            pt-16
            sm:px-8
            lg:px-10
          "
        >
          <About />

          <Experience />

          <Education />

          <Skills />

          <Projects />

          <Research />

          <Contact />
        </div>
      </main>
    </div>
  );
}
