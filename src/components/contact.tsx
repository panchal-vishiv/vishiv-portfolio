import { ArrowUpRight, Github, Linkedin, Mail, Send } from "lucide-react";

const contactLinks = [
  {
    label: "Email",
    value: "vishiv.panchal@gmail.com",
    href: "mailto:vishiv.panchal@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/vishiv-panchal",
    href: "https://www.linkedin.com/in/vishiv-panchal-3674901b1/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "github.com/Mystical-Coder",
    href: "https://github.com/Mystical-Coder",
    icon: Github,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="
        border-t
        border-lab-border
        py-24
      "
    >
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
          Contact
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
          Let&apos;s build something useful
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
          I&apos;m open to software engineering opportunities, backend
          development, AI and Generative AI projects, and conversations around
          interesting technical problems.
        </p>
      </div>

      {/* ─────────────────────────────────────────
          Contact Layout
         ───────────────────────────────────────── */}

      <div
        className="
          mt-10
          grid
          gap-5
          lg:grid-cols-[1.2fr_0.8fr]
        "
      >
        {/* ─────────────────────────────────────
            Main Contact Card
           ───────────────────────────────────── */}

        <article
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

          <div
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              border
              border-lab-cyan/20
              bg-lab-cyan/[0.05]
              text-lab-cyan
            "
          >
            <Send size={18} strokeWidth={1.6} />
          </div>

          <h3
            className="
              mt-6
              text-xl
              font-semibold
              text-zinc-100
            "
          >
            Have an opportunity or idea?
          </h3>

          <p
            className="
              mt-3
              max-w-xl
              text-sm
              leading-7
              text-lab-muted
            "
          >
            Whether you are hiring for a software engineering role, working on
            an AI product, or simply want to discuss technology, feel free to
            reach out.
          </p>

          {/* Email CTA */}

          <a
            href="mailto:vishiv.panchal@gmail.com"
            className="
              mt-7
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
            Get in touch
            <ArrowUpRight size={15} />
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

        {/* ─────────────────────────────────────
            Contact Links
           ───────────────────────────────────── */}

        <div className="grid gap-3">
          {contactLinks.map(({ label, value, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={label === "Email" ? undefined : "_blank"}
              rel={label === "Email" ? undefined : "noreferrer"}
              className="
                  group
                  flex
                  items-center
                  gap-4
                  rounded-2xl
                  border
                  border-lab-border
                  bg-lab-panel/60
                  p-4

                  transition-all
                  duration-300

                  hover:border-lab-cyan/20
                  hover:bg-lab-cyan/[0.025]
                "
            >
              {/* Icon */}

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
                    border-lab-border

                    bg-white/[0.02]

                    text-zinc-600

                    transition-all

                    group-hover:border-lab-cyan/20
                    group-hover:bg-lab-cyan/[0.05]
                    group-hover:text-lab-cyan
                  "
              >
                <Icon size={17} strokeWidth={1.6} />
              </div>

              {/* Text */}

              <div className="min-w-0">
                <p
                  className="
                      text-[10px]
                      font-medium
                      uppercase
                      tracking-[0.14em]
                      text-lab-mutedDark
                    "
                >
                  {label}
                </p>

                <p
                  className="
                      mt-1
                      truncate
                      text-xs
                      text-lab-muted
                      transition
                      group-hover:text-zinc-200
                    "
                >
                  {value}
                </p>
              </div>

              <ArrowUpRight
                size={14}
                className="
                    ml-auto
                    shrink-0
                    text-zinc-700
                    transition

                    group-hover:text-lab-cyan
                  "
              />
            </a>
          ))}
        </div>
      </div>

      {/* ─────────────────────────────────────────
          Resume
         ───────────────────────────────────────── */}

      <div
        className="
          mt-5
          flex
          flex-col
          gap-4
          rounded-2xl
          border
          border-lab-border
          bg-lab-panel/40
          p-5

          sm:flex-row
          sm:items-center
          sm:justify-between
          sm:p-6
        "
      >
        <div>
          <p
            className="
              text-sm
              font-medium
              text-zinc-200
            "
          >
            Want to know more about my work?
          </p>

          <p
            className="
              mt-1
              text-xs
              leading-6
              text-lab-mutedDark
            "
          >
            You can view my resume for my complete professional and academic
            background.
          </p>
        </div>

        <a
          href="https://drive.google.com/file/d/1Mgt59jQqLoQomTP1EQktUKHtbJszvPTM/view?usp=sharing"
          target="_blank"
          rel="noreferrer"
          className="
            inline-flex
            shrink-0
            items-center
            justify-center
            gap-2

            rounded-xl

            border
            border-lab-cyan/20

            bg-lab-cyan/[0.05]

            px-4
            py-2.5

            text-sm
            font-medium
            text-lab-cyan

            transition-all

            hover:border-lab-cyan/40
            hover:bg-lab-cyan/[0.08]
          "
        >
          View Resume
          <ArrowUpRight size={15} />
        </a>
      </div>

      {/* ─────────────────────────────────────────
          Footer Status
         ───────────────────────────────────────── */}

      <div
        className="
          mt-8
          flex
          items-center
          justify-center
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
    </section>
  );
}
