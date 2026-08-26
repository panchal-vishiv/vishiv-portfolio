import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Layers3,
  Monitor,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Python", "Java", "SQL", "JavaScript", "TypeScript"],
  },

  {
    title: "Backend Engineering",
    icon: Layers3,
    skills: [
      "Spring Boot",
      "FastAPI",
      "RESTful APIs",
      "Microservices",
      "Apache Kafka",
    ],
  },

  {
    title: "GenAI & Machine Learning",
    icon: BrainCircuit,
    skills: [
      "LLMs",
      "Transformers",
      "RAG",
      "Prompt Engineering",
      "Agentic AI",
      "Multi Agent Systems",
      "Tool Calling",
      "MCP",
      "Agent Skills",
      "LangGraph",
      "LangChain",
      "FAISS",
      "Pinecone",
      "NLP",
      "PyTorch",
      "TensorFlow",
      "Scikit learn",
      "MLflow",
    ],
  },

  {
    title: "Frontend",
    icon: Monitor,
    skills: ["React.js", "Tailwind CSS", "HTML", "CSS"],
  },

  {
    title: "Databases",
    icon: Database,
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },

  {
    title: "Tools & DevOps",
    icon: Cloud,
    skills: [
      "Git",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Prometheus",
      "Grafana",
      "Splunk",
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="border-t border-lab-border py-24">
      {/* ─────────────────────────────────────────
          Heading
         ───────────────────────────────────────── */}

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
          Skills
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
          Technologies I work with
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
          My technical experience spans backend engineering, artificial
          intelligence, Generative AI, machine learning and modern software
          development.
        </p>
      </div>

      {/* ─────────────────────────────────────────
          Skills Grid
         ───────────────────────────────────────── */}

      <div
        className="
          mt-10
          grid
          gap-4
          sm:grid-cols-2
          lg:grid-cols-3
        "
      >
        {skillGroups.map(({ title, icon: Icon, skills }) => (
          <article
            key={title}
            className="
                group
                relative
                overflow-hidden
                rounded-2xl
                border
                border-lab-border
                bg-lab-panel/60
                p-5

                transition
                duration-300

                hover:-translate-y-0.5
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

            {/* Category header */}

            <div className="flex items-center gap-3">
              <div
                className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-lg

                    border
                    border-lab-border

                    bg-white/[0.02]

                    text-zinc-600

                    transition-all
                    duration-300

                    group-hover:border-lab-cyan/20
                    group-hover:bg-lab-cyan/[0.05]
                    group-hover:text-lab-cyan
                  "
              >
                <Icon size={17} strokeWidth={1.6} />
              </div>

              <h3
                className="
                    text-sm
                    font-medium
                    text-zinc-200
                  "
              >
                {title}
              </h3>
            </div>

            {/* Technologies */}

            <div className="mt-5 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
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
                  {skill}
                </span>
              ))}
            </div>

            {/* Amber detail */}

            <span
              className="
                  absolute
                  bottom-4
                  right-4

                  h-1
                  w-1

                  rounded-full
                  bg-lab-amber/60

                  opacity-0

                  transition
                  duration-300

                  group-hover:opacity-100
                "
            />
          </article>
        ))}
      </div>
    </section>
  );
}
