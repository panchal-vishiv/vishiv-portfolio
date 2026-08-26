import {
  ArrowUpRight,
  BriefcaseBusiness,
} from "lucide-react";

const experiences = [
  {
    company: "HCLTech",
    role: "Software Engineer",
    period: "Sep 2022 to Aug 2024",
    location: "Noida, India",

    description:
      "Worked across backend engineering, AI and machine learning, building production ready solutions for document processing, intelligent support systems, anomaly detection and enterprise applications.",

   responsibilities: [
  "Engineered and maintained microservices and RESTful APIs using Spring Boot for Western Union’s enterprise scale international money transfer platform, applying SOLID principles and design patterns to improve backend scalability, maintainability, and service performance.",

  "Improved API performance by integrating Redis caching and optimizing Cassandra data models, reducing average response time by ~30% and improving the performance of high throughput backend services.",

  "Deployed an OCR pipeline for invoice processing using PaddleOCR and OpenCV, implementing adaptive thresholding, noise removal, and layout detection to achieve 97% accuracy versus 74% with Tesseract, while improving text extraction and field validation across diverse invoice formats.",

  "Built a RAG system using Azure OpenAI, GPT 3.5, LangChain, and Pinecone for IT helpdesk automation, optimizing chunking, hybrid retrieval, metadata filtering, and prompt grounding to increase grounded answer accuracy from 78% to 90% across 500+ validated queries.",

  "Developed an LSTM based anomaly detection model using PyTorch and TensorFlow for network traffic monitoring, applying time series feature engineering and dynamic threshold tuning to achieve 91% detection accuracy and reduce false positives by 28%.",
],

    technologies: [
      "Java",
      "Spring Boot",
      "Python",
      "PyTorch",
      "TensorFlow",
      "PaddleOCR",
      "OpenCV",
      "Azure OpenAI",
      "LangChain",
      "Pinecone",
      "Splunk",
      "Prometheus",
      "Grafana",
    ],
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-lab-border py-24"
    >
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
            Experience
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
            Where I&apos;ve worked
          </h2>
        </div>

        <BriefcaseBusiness
          size={23}
          strokeWidth={1.5}
          className="hidden text-zinc-700 sm:block"
        />
      </div>

      {/* ─────────────────────────────────────────
          Experience Card
         ───────────────────────────────────────── */}

      <div className="mt-10">
        {experiences.map((experience) => (
          <article
            key={`${experience.company}-${experience.role}`}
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

              hover:border-lab-cyan/20
              hover:bg-lab-card/60

              sm:p-8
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

            {/* ─────────────────────────────────
                Header
               ───────────────────────────────── */}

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
                <div className="flex items-center gap-3">
                  <h3
                    className="
                      text-xl
                      font-semibold
                      text-zinc-100
                    "
                  >
                    {experience.role}
                  </h3>

                  <ArrowUpRight
                    size={17}
                    className="
                      text-zinc-700
                      transition
                      group-hover:text-lab-cyan
                    "
                  />
                </div>

                <p
                  className="
                    mt-2
                    text-sm
                    font-medium
                    text-lab-cyan
                  "
                >
                  {experience.company}
                </p>

                <p
                  className="
                    mt-1
                    text-xs
                    text-lab-mutedDark
                  "
                >
                  {experience.location}
                </p>
              </div>

              {/* Period */}

              <div
                className="
                  rounded-lg
                  border
                  border-lab-border
                  bg-white/[0.015]
                  px-3
                  py-2

                  font-mono
                  text-[10px]
                  text-lab-mutedDark
                "
              >
                {experience.period}
              </div>
            </div>

            {/* ─────────────────────────────────
                Description
               ───────────────────────────────── */}

            <p
              className="
                mt-7
                max-w-3xl
                text-sm
                leading-7
                text-lab-muted
              "
            >
              {experience.description}
            </p>

            {/* ─────────────────────────────────
                Key Contributions
               ───────────────────────────────── */}

            <div className="mt-8">
              <p
                className="
                  mb-4
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.16em]
                  text-lab-mutedDark
                "
              >
                Key Contributions
              </p>

              <ul className="grid gap-4">
                {experience.responsibilities.map(
                  (item) => (
                    <li
                      key={item}
                      className="
                        flex
                        gap-3
                        text-sm
                        leading-7
                        text-lab-muted
                      "
                    >
                      <span
                        className="
                          mt-[11px]
                          h-1.5
                          w-1.5
                          shrink-0
                          rounded-full
                          bg-lab-cyan/70
                          shadow-[0_0_7px_rgba(6,182,212,0.25)]
                        "
                      />

                      <span>{item}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* ─────────────────────────────────
                Technologies
               ───────────────────────────────── */}

            <div
              className="
                mt-8
                flex
                flex-wrap
                gap-2
                border-t
                border-lab-border
                pt-6
              "
            >
              {experience.technologies.map(
                (technology) => (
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
                )
              )}
            </div>

            {/* Subtle amber detail */}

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
        ))}
      </div>
    </section>
  );
}