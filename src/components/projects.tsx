import {
  ArrowUpRight,
  Code2,
  Github,
  Layers3,
  ShieldCheck,
} from "lucide-react";

const projects = [
  {
    title: "AI Powered SQL Injection Security Gateway",

    icon: ShieldCheck,

    description:
      "Built a real time SQL injection detection system using a Bidirectional LSTM, achieving 98% accuracy with 10 fold CV, and integrated it with FastAPI and Spring Cloud Gateway. Added a WebFlux GlobalFilter for 100% traffic inspection with Resilience4j, Redis based IP tracking, and Caffeine caching.",

    technologies: [
      "Python",
      "PyTorch",
      "FastAPI",
      "Spring Boot",
      "Spring Cloud Gateway",
      "WebFlux",
      "Redis",
      "Caffeine",
      "Resilience4j",
    ],

    github: "https://github.com/Mystical-Coder/InjecDetect",
  },

  {
    title: "SupplyMind AI: Multi Agent Supply Chain Intelligence Platform",

    icon: Layers3,

    description:
      "Built a LangGraph based multi agent AI platform that converts natural language supply chain queries into actionable insights by intelligently routing requests across Supervisor, SQL, RAG, Analytics, and Report agents. Implemented LLM powered SQL generation with human validation, exposed workflows through REST APIs, and generated AI powered executive reports using PostgreSQL, FAISS, LangChain, and OpenRouter.",

    technologies: [
      "Python",
      "LangGraph",
      "LangChain",
      "LLMs",
      "RAG",
      "PostgreSQL",
      "FAISS",
      "REST APIs",
      "OpenRouter",
    ],

    github: "https://github.com/Mystical-Coder/supplymind-ai",
  },

  {
    title: "Urban Ride: Microservices Based Ride Hailing Platform",

    icon: Code2,

    description:
      "Implemented a microservices based backend supporting ride booking, real time driver tracking, and post ride reviews. Designed an event driven architecture using Kafka, secured endpoints with JWT, and enabled real time communication via WebSockets.",

    technologies: [
      "Java",
      "Spring Boot",
      "Microservices",
      "Apache Kafka",
      "JWT",
      "WebSockets",
      "REST APIs",
    ],

    github: "https://github.com/Mystical-Coder/urban-ride-microservices",
  },
];

export function Projects() {
  return (
    <section id="projects" className="border-t border-lab-border py-24">
      {/* ─────────────────────────────────────────
          Heading
         ───────────────────────────────────────── */}

      <div className="flex items-end justify-between gap-6">
        <div>
          <p
            className="
              text-xs
              font-semibold
              uppercase
              tracking-[0.22em]
              text-lab-cyan
            "
          >
            Projects
          </p>

          <h2
            className="
              mt-3
              text-3xl
              font-semibold
              tracking-tight
              text-lab-white
              sm:text-4xl
            "
          >
            Things I&apos;ve built
          </h2>

          <p
            className="
              mt-4
              max-w-2xl
              text-sm
              leading-7
              text-lab-muted
            "
          >
            A selection of projects covering backend systems, Generative AI,
            machine learning and distributed applications.
          </p>
        </div>

        <Code2
          size={23}
          strokeWidth={1.5}
          className="hidden text-zinc-700 sm:block"
        />
      </div>

      {/* ─────────────────────────────────────────
          Projects Grid
         ───────────────────────────────────────── */}

      <div
        className="
          mt-10
          grid
          gap-5
          lg:grid-cols-2
        "
      >
        {projects.map(
          ({ title, icon: Icon, description, technologies, github }) => (
            <article
              key={title}
              className="
                group
                relative
                flex
                flex-col
                overflow-hidden

                rounded-2xl
                border
                border-lab-border

                bg-lab-panel/60

                transition-all
                duration-300

                hover:-translate-y-1
                hover:border-lab-cyan/20
                hover:bg-lab-card/70
              "
            >
              {/* Cyan top accent */}

              <div
                className="
                  absolute
                  left-0
                  top-0
                  h-px
                  w-0
                  bg-lab-cyan
                  transition-all
                  duration-500
                  group-hover:w-full
                "
              />

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                {/* Header */}

                <div className="flex items-start justify-between gap-5">
                  <div
                    className="
                      flex
                      h-10
                      w-10
                      shrink-0
                      items-center
                      justify-center

                      rounded-xl

                      border
                      border-lab-cyan/15

                      bg-lab-cyan/[0.045]

                      text-lab-cyan

                      transition-all
                      duration-300

                      group-hover:border-lab-cyan/25
                      group-hover:bg-lab-cyan/[0.07]
                    "
                  >
                    <Icon size={18} strokeWidth={1.6} />
                  </div>

                  {/* GitHub */}

                  <a
                    href={github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${title} on GitHub`}
                    className="
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center

                      rounded-lg

                      border
                      border-lab-border

                      text-zinc-600

                      transition-all

                      hover:border-lab-cyan/30
                      hover:bg-lab-cyan/[0.04]
                      hover:text-lab-cyan
                    "
                  >
                    <Github size={16} />
                  </a>
                </div>

                {/* Title */}

                <h3
                  className="
                    mt-6
                    text-lg
                    font-semibold
                    leading-snug
                    text-zinc-100
                    sm:text-xl
                  "
                >
                  {title}
                </h3>

                {/* Description */}

                <p
                  className="
                    mt-4
                    text-sm
                    leading-7
                    text-lab-muted
                  "
                >
                  {description}
                </p>

                {/* Technologies */}

                <div className="mt-auto pt-7">
                  <p
                    className="
                      mb-3
                      text-[10px]
                      font-medium
                      uppercase
                      tracking-[0.16em]
                      text-lab-mutedDark
                    "
                  >
                    Technologies
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {technologies.map((technology) => (
                      <span
                        key={technology}
                        className="
                            rounded-lg

                            border
                            border-lab-border

                            bg-white/[0.015]

                            px-2.5
                            py-1.5

                            text-[11px]
                            text-lab-muted

                            transition-all
                            duration-200

                            hover:border-lab-cyan/20
                            hover:bg-lab-cyan/[0.03]
                            hover:text-lab-cyan
                          "
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* GitHub footer */}

              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="
                  flex
                  items-center
                  justify-between

                  border-t
                  border-lab-border

                  px-6
                  py-3.5

                  text-[11px]
                  text-lab-mutedDark

                  transition-all

                  hover:bg-lab-cyan/[0.02]
                  hover:text-lab-cyan

                  sm:px-7
                "
              >
                <span>View project on GitHub</span>

                <ArrowUpRight size={13} />
              </a>

              {/* Amber detail */}

              <div
                className="
                  absolute
                  bottom-0
                  right-0
                  h-px
                  w-16

                  bg-gradient-to-l
                  from-lab-amber/50
                  to-transparent

                  opacity-0

                  transition
                  duration-500

                  group-hover:opacity-100
                "
              />
            </article>
          ),
        )}
      </div>
    </section>
  );
}
