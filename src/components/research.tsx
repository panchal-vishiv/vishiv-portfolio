import { ArrowUpRight, FlaskConical, Github } from "lucide-react";

const research = {
  title: "Gas Concentration Estimation from Sensor Array Time Series Data",

  type: "Master's Thesis Project",

  supervisor: "Prof. Ravindra Kumar Jha, CICPS, IIT Guwahati",

  status: "Completed",

  description:
    "Developed a lightweight Deep Learning DS TCN model for mixed gas concentration estimation using multi sensor time series data. The research focused on building an accurate and efficient model that can estimate gas concentrations while keeping the number of model parameters and model size low.",

  researchDetails:
    "The model was developed as part of my M.Tech thesis at IIT Guwahati and evaluated for Carbon Monoxide and Ethylene concentration estimation. It achieved R² scores of 0.944 for Carbon Monoxide and 0.867 for Ethylene with only 57K model parameters and a model size of 0.235 MB.",

  focus: [
    "Multi Sensor Time Series",
    "Deep Learning",
    "Gas Concentration Estimation",
    "Carbon Monoxide",
    "Ethylene",
    "Model Efficiency",
  ],

  results: [
    {
      value: "0.944",
      label: "R² Carbon Monoxide",
    },
    {
      value: "0.867",
      label: "R² Ethylene",
    },
    {
      value: "57K",
      label: "Model Parameters",
    },
    {
      value: "0.235 MB",
      label: "Model Size",
    },
  ],

  technologies: [
    "Python",
    "Deep Learning",
    "PyTorch",
    "TensorFlow",
    "NumPy",
    "Pandas",
    "Time Series Analysis",
  ],

  github: "https://github.com/Mystical-Coder",
};

export function Research() {
  return (
    <section id="research" className="border-t border-lab-border py-24">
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
            Research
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
            Research &amp; experimentation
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
            Exploring practical deep learning approaches for sensor based time
            series data and intelligent estimation systems.
          </p>
        </div>

        <FlaskConical
          size={23}
          strokeWidth={1.5}
          className="hidden text-zinc-700 sm:block"
        />
      </div>

      {/* ─────────────────────────────────────────
          Research Card
         ───────────────────────────────────────── */}

      <article
        className="
          group
          relative
          mt-10
          overflow-hidden
          rounded-2xl
          border
          border-lab-border
          bg-lab-panel/60

          transition
          duration-300

          hover:border-lab-cyan/20
          hover:bg-lab-card/60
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

        {/* ─────────────────────────────────────
            Main Research Content
           ───────────────────────────────────── */}

        <div className="p-6 sm:p-8">
          {/* Labels */}

          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span
              className="
                rounded-lg
                border
                border-lab-cyan/20
                bg-lab-cyan/[0.05]
                px-2.5
                py-1

                text-[10px]
                uppercase
                tracking-[0.12em]

                text-lab-cyan
              "
            >
              {research.type}
            </span>

            <span
              className="
                rounded-lg
                border
                border-lab-success/10
                bg-lab-success/[0.04]
                px-2.5
                py-1

                text-[10px]
                uppercase
                tracking-[0.12em]

                text-lab-success
              "
            >
              {research.status}
            </span>
          </div>

          {/* Title and GitHub */}

          <div
            className="
              flex
              flex-col
              gap-5
              md:flex-row
              md:items-start
              md:justify-between
            "
          >
            <div>
              <h3
                className="
                  max-w-4xl
                  text-xl
                  font-semibold
                  leading-snug
                  text-zinc-100
                  sm:text-2xl
                "
              >
                {research.title}
              </h3>

              <p
                className="
                  mt-3
                  text-sm
                  font-medium
                  text-lab-cyan
                "
              >
                {research.supervisor}
              </p>
            </div>

            <a
              href={research.github}
              target="_blank"
              rel="noreferrer"
              aria-label="View research repository"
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

                transition

                hover:border-lab-cyan/30
                hover:bg-lab-cyan/[0.04]
                hover:text-lab-cyan
              "
            >
              <Github size={16} />
            </a>
          </div>

          {/* Research Description */}

          <p
            className="
              mt-6
              max-w-4xl
              text-sm
              leading-7
              text-lab-muted
            "
          >
            {research.description}
          </p>

          {/* Detailed Research */}

          <div
            className="
              mt-6
              rounded-xl
              border
              border-lab-border
              bg-white/[0.012]
              p-5
            "
          >
            <p
              className="
                text-[10px]
                font-medium
                uppercase
                tracking-[0.16em]
                text-lab-mutedDark
              "
            >
              Research Overview
            </p>

            <p
              className="
                mt-3
                text-sm
                leading-7
                text-lab-muted
              "
            >
              {research.researchDetails}
            </p>
          </div>

          {/* Research Focus */}

          <div className="mt-7">
            <p
              className="
                mb-3
                text-[10px]
                uppercase
                tracking-[0.16em]
                text-lab-mutedDark
              "
            >
              Research Focus
            </p>

            <div className="flex flex-wrap gap-2">
              {research.focus.map((item) => (
                <span
                  key={item}
                  className="
                    rounded-lg

                    border
                    border-lab-border

                    bg-white/[0.015]

                    px-2.5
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
          </div>

          {/* Technologies */}

          <div className="mt-7">
            <p
              className="
                mb-3
                text-[10px]
                uppercase
                tracking-[0.16em]
                text-lab-mutedDark
              "
            >
              Technologies &amp; Methods
            </p>

            <div className="flex flex-wrap gap-2">
              {research.technologies.map((technology) => (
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

                      transition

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

        {/* ─────────────────────────────────────
            Research Results
           ───────────────────────────────────── */}

        <div
          className="
            border-t
            border-lab-border
          "
        >
          <div
            className="
              grid
              grid-cols-2
              sm:grid-cols-4
            "
          >
            {research.results.map((result, index) => (
              <div
                key={result.label}
                className={`
                    p-5
                    sm:p-6
                    ${
                      index !== research.results.length - 1
                        ? "border-r border-lab-border"
                        : ""
                    }
                  `}
              >
                <span
                  className="
                      text-xl
                      font-semibold
                      text-lab-amber
                      sm:text-2xl
                    "
                >
                  {result.value}
                </span>

                <p
                  className="
                      mt-1.5
                      text-[10px]
                      leading-4
                      text-lab-mutedDark
                    "
                >
                  {result.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ─────────────────────────────────────
            Repository Link
           ───────────────────────────────────── */}

        <a
          href={research.github}
          target="_blank"
          rel="noreferrer"
          className="
            flex
            items-center
            gap-2

            border-t
            border-lab-border

            px-6
            py-3

            text-[11px]
            text-lab-mutedDark

            transition

            hover:bg-lab-cyan/[0.02]
            hover:text-lab-cyan
          "
        >
          View research repository
          <ArrowUpRight size={13} />
        </a>

        {/* Amber detail */}

        <div
          className="
            absolute
            bottom-0
            right-0
            h-px
            w-20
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
    </section>
  );
}
