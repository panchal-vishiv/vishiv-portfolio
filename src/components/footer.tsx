import { Github, Linkedin, Mail } from "lucide-react";

const footerLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Mystical-Coder",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vishiv-panchal-3674901b1/",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:vishiv.panchal@gmail.com",
    icon: Mail,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-lab-border py-10">
      <div
        className="
          flex
          flex-col
          gap-7
          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >
        {/* ─────────────────────────────────────
            Identity
           ───────────────────────────────────── */}

        <div>
          <p
            className="
              text-sm
              font-semibold
              tracking-tight
              text-zinc-200
            "
          >
            Vishiv Panchal
          </p>

          <p
            className="
              mt-1
              text-xs
              text-lab-mutedDark
            "
          >
            Software Engineer
          </p>

          <p
            className="
              mt-3
              text-[11px]
              text-lab-mutedDark
            "
          >
            Backend Engineering · AI · Generative AI
          </p>
        </div>

        {/* ─────────────────────────────────────
            Social Links
           ───────────────────────────────────── */}

        <div className="flex items-center gap-2">
          {footerLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={label === "Email" ? undefined : "_blank"}
              rel={label === "Email" ? undefined : "noreferrer"}
              aria-label={label}
              className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center

                  rounded-lg

                  border
                  border-lab-border

                  text-zinc-600

                  transition-all
                  duration-200

                  hover:border-lab-cyan/30
                  hover:bg-lab-cyan/[0.04]
                  hover:text-lab-cyan
                "
            >
              <Icon size={15} strokeWidth={1.7} />
            </a>
          ))}
        </div>
      </div>

      {/* ─────────────────────────────────────────
          Copyright
         ───────────────────────────────────────── */}

      <div
        className="
          mt-8
          flex
          flex-col
          gap-2
          border-t
          border-lab-border
          pt-5

          text-[10px]
          text-lab-mutedDark

          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >
        <p>© 2026 Vishiv Panchal</p>

        <p>Built with Next.js and React</p>
      </div>
    </footer>
  );
}
