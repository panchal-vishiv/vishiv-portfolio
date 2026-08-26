import Image from "next/image";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

export function About() {
  return (
    <section
      id="about"
      className="
        grid
        min-h-[calc(100vh-5rem)]
        items-center
        gap-12
        py-12
        lg:grid-cols-[300px_1fr]
        lg:gap-16
      "
    >
      {/* ─────────────────────────────────────────
          Profile Image
         ───────────────────────────────────────── */}

      <div className="mx-auto w-full max-w-[300px]">
        <div
          className="
            group
            relative
            aspect-[4/5]
            overflow-hidden
            rounded-2xl
            border
            border-lab-cyan/20
            bg-lab-card
            shadow-cyanGlow
            transition
            duration-500
            hover:border-lab-cyan/40
            hover:shadow-cyanGlowStrong
          "
        >
          <Image
            src="/images/profile.jpg"
            alt="Vishiv Panchal"
            fill
            priority
            sizes="300px"
            className="
              object-cover
              object-center
              grayscale-[10%]
              transition
              duration-700
              group-hover:scale-[1.025]
              group-hover:grayscale-0
            "
          />

          {/* Dark overlay */}

          <div
            className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-t
              from-[#070B11]/70
              via-transparent
              to-transparent
            "
          />

          {/* Cyan ambient glow */}

          <div
            className="
              pointer-events-none
              absolute
              -right-16
              -top-16
              h-32
              w-32
              rounded-full
              bg-lab-cyan/10
              blur-3xl
            "
          />

          {/* Frame corners */}

          <div
            className="
              pointer-events-none
              absolute
              left-4
              top-4
              h-6
              w-6
              border-l
              border-t
              border-lab-cyan/70
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              right-4
              top-4
              h-6
              w-6
              border-r
              border-t
              border-lab-cyan/70
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              bottom-4
              left-4
              h-6
              w-6
              border-b
              border-l
              border-lab-cyan/70
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              bottom-4
              right-4
              h-6
              w-6
              border-b
              border-r
              border-lab-cyan/70
            "
          />

          {/* Image label */}

          <div
            className="
              absolute
              bottom-4
              left-4
              rounded-lg
              border
              border-white/10
              bg-[#070B11]/65
              px-3
              py-1.5
              font-mono
              text-[9px]
              tracking-wider
              text-zinc-400
              backdrop-blur-md
            "
          >
            SOFTWARE_ENGINEER
          </div>

          {/* Amber detail */}

          <div
            className="
              absolute
              bottom-4
              right-4
              h-1.5
              w-1.5
              rounded-full
              bg-lab-amber
              shadow-[0_0_10px_rgba(248,191,36,0.55)]
            "
          />
        </div>
      </div>

      {/* ─────────────────────────────────────────
          About Content
         ───────────────────────────────────────── */}

      <div>
        {/* Section label */}

        <p
          className="
            mb-5
            text-xs
            font-semibold
            uppercase
            tracking-[0.22em]
            text-lab-cyan
          "
        >
          About
        </p>

        {/* Name */}

        <h1
          className="
            max-w-3xl
            text-4xl
            font-semibold
            leading-[1.05]
            tracking-[-0.04em]
            text-lab-white
            sm:text-5xl
            lg:text-6xl
          "
        >
          Vishiv <span className="text-lab-cyan">Panchal</span>
        </h1>

        {/* Role */}

        <p
          className="
            mt-4
            text-xl
            font-medium
            text-zinc-300
          "
        >
          Software Engineer
        </p>

        {/* Introduction */}

        <div
          className="
            mt-8
            max-w-2xl
            space-y-5
            text-[15px]
            leading-7
            text-lab-muted
          "
        >
          <p>
            I&apos;m a Software Engineer with an{" "}
            <span className="text-zinc-200">
              M.Tech in Robotics and AI from IIT Guwahati
            </span>{" "}
            and two years of professional experience at HCLTech.
          </p>

          <p>
            My work spans{" "}
            <span className="text-zinc-200">
              backend engineering, AI and Generative AI
            </span>
            , where I have built scalable Spring Boot microservices, REST APIs,
            RAG systems and machine learning solutions.
          </p>

          <p>
            I enjoy turning complex problems into practical software, with
            experience across{" "}
            <span className="text-lab-cyan">
              Python, Spring Boot, React.js, LangGraph and PyTorch
            </span>
            . My interests include intelligent systems, agentic AI and reliable
            backend architecture.
          </p>
        </div>

        {/* ─────────────────────────────────────
            Areas of Focus
           ───────────────────────────────────── */}

        <div className="mt-8 flex flex-wrap gap-2">
          {[
            "Backend Engineering",
            "Generative AI",
            "Machine Learning",
            "Agentic AI",
          ].map((item) => (
            <span
              key={item}
              className="
                rounded-lg
                border
                border-lab-border
                bg-white/[0.015]
                px-3
                py-1.5
                text-[11px]
                text-lab-muted
                transition
                hover:border-lab-cyan/20
                hover:bg-lab-cyan/[0.03]
                hover:text-lab-cyan
              "
            >
              {item}
            </span>
          ))}
        </div>

        {/* ─────────────────────────────────────
            Actions
           ───────────────────────────────────── */}

        <div className="mt-9 flex flex-wrap items-center gap-3">
          {/* Resume */}

          <a
            href="https://drive.google.com/file/d/1Mgt59jQqLoQomTP1EQktUKHtbJszvPTM/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className="
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-lab-cyan
              px-4
              py-2.5
              text-sm
              font-semibold
              text-[#061016]
              transition-all
              hover:bg-lab-cyanLight
              hover:shadow-cyanGlowStrong
            "
          >
            View Resume
            <ArrowUpRight size={15} />
          </a>

          {/* GitHub */}

          <a
            href="https://github.com/Mystical-Coder"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              border
              border-lab-border
              text-zinc-500
              transition-all
              hover:border-lab-cyan/30
              hover:bg-lab-cyan/[0.04]
              hover:text-lab-cyan
            "
          >
            <Github size={17} />
          </a>

          {/* LinkedIn */}

          <a
            href="https://www.linkedin.com/in/vishiv-panchal-3674901b1/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              border
              border-lab-border
              text-zinc-500
              transition-all
              hover:border-lab-cyan/30
              hover:bg-lab-cyan/[0.04]
              hover:text-lab-cyan
            "
          >
            <Linkedin size={17} />
          </a>

          {/* Email */}

          <a
            href="mailto:vishiv.panchal@gmail.com"
            aria-label="Email"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              border
              border-lab-border
              text-zinc-500
              transition-all
              hover:border-lab-cyan/30
              hover:bg-lab-cyan/[0.04]
              hover:text-lab-cyan
            "
          >
            <Mail size={17} />
          </a>
        </div>

        {/* Availability */}

        <div
          className="
            mt-7
            flex
            items-center
            gap-2
            text-[11px]
            text-lab-mutedDark
          "
        >
          <span
            className="
              h-1.5
              w-1.5
              rounded-full
              bg-lab-success
              shadow-[0_0_8px_rgba(34,197,94,0.45)]
            "
          />
          Open to software engineering opportunities
        </div>
      </div>
    </section>
  );
}
