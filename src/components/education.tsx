import { GraduationCap, MapPin, Award } from "lucide-react";

const education = [
  {
    degree: "M.Tech in Robotics and AI",
    institute: "Indian Institute of Technology Guwahati",
    shortName: "IIT Guwahati",
    period: "2024 — 2026",
    grade: "CGPA: 7.33",
    location: "Guwahati, India",

    description:
      "Focused on artificial intelligence, robotics, machine learning and deep-learning based systems, with research involving multi-sensor time-series data.",

    highlights: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Robotics",
    ],
  },

  {
    degree: "B.Tech in Computer Science and Engineering",
    institute: "Guru Gobind Singh Indraprastha University",
    shortName: "GGSIPU",
    period: "2019 — 2022",
    grade: "CGPA: 9.15",
    location: "Delhi, India",

    description:
      "Built a strong foundation in computer science, software development, algorithms, databases and system design.",

    highlights: [
      "Data Structures & Algorithms",
      "Database Systems",
      "Software Engineering",
      "Computer Networks",
    ],
  },
];

export function Education() {
  return (
    <section id="education" className="border-t border-lab-border py-24">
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
            Education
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
            Academic background
          </h2>
        </div>

        <GraduationCap
          size={23}
          strokeWidth={1.5}
          className="hidden text-zinc-700 sm:block"
        />
      </div>

      {/* ─────────────────────────────────────────
          Education Cards
         ───────────────────────────────────────── */}

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {education.map((item) => (
          <article
            key={item.degree}
            className="
              group
              relative
              overflow-hidden
              rounded-2xl
              border
              border-lab-border
              bg-lab-panel/60
              p-6

              transition
              duration-300

              hover:-translate-y-1
              hover:border-lab-cyan/20

              sm:p-7
            "
          >
            {/* Cyan accent line */}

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

            {/* ─────────────────────────────────
                Period + Grade
               ───────────────────────────────── */}

            <div className="flex items-center justify-between gap-4">
              <span
                className="
                  rounded-lg
                  border
                  border-lab-border
                  bg-white/[0.02]
                  px-2.5
                  py-1.5
                  font-mono
                  text-[10px]
                  text-lab-mutedDark
                "
              >
                {item.period}
              </span>

              <div
                className="
                  flex
                  items-center
                  gap-1.5
                  text-xs
                  text-lab-mutedDark
                "
              >
                <Award size={13} strokeWidth={1.6} className="text-lab-amber" />

                <span>{item.grade}</span>
              </div>
            </div>

            {/* ─────────────────────────────────
                Degree
               ───────────────────────────────── */}

            <h3
              className="
                mt-7
                text-xl
                font-semibold
                leading-snug
                text-zinc-100
              "
            >
              {item.degree}
            </h3>

            {/* Institute */}

            <p
              className="
                mt-3
                text-sm
                font-medium
                text-lab-cyan
              "
            >
              {item.institute}
            </p>

            {/* Location */}

            <div
              className="
                mt-3
                flex
                items-center
                gap-1.5
                text-xs
                text-lab-mutedDark
              "
            >
              <MapPin
                size={13}
                strokeWidth={1.6}
                className="text-lab-cyan/60"
              />

              {item.location}
            </div>

            {/* Description */}

            <p
              className="
                mt-6
                text-sm
                leading-7
                text-lab-muted
              "
            >
              {item.description}
            </p>

            {/* Highlights */}

            <div className="mt-7">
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
                Focus Areas
              </p>

              <div className="flex flex-wrap gap-2">
                {item.highlights.map((highlight) => (
                  <span
                    key={highlight}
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
                    {highlight}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer */}

            <div
              className="
                mt-7
                border-t
                border-lab-border
                pt-5
              "
            >
              <div className="flex items-center justify-between">
                <span
                  className="
                    text-[10px]
                    uppercase
                    tracking-[0.15em]
                    text-lab-mutedDark
                  "
                >
                  {item.shortName}
                </span>

                {/* Small amber accent */}

                <span
                  className="
                    h-1
                    w-1
                    rounded-full
                    bg-lab-amber
                  "
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
