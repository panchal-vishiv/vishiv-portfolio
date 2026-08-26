import { Sidebar } from "@/components/sidebar";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Education } from "@/components/education";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Research } from "@/components/research";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-lab-bg text-lab-white">
      {/* Sidebar */}

      <Sidebar />

      {/* Main Content */}

      <main
        className="
          min-h-screen
          lg:ml-[270px]
        "
      >
        <div
          className="
            mx-auto
            w-full
            max-w-[1200px]
            px-5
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
