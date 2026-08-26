"use client";

import {
  BriefcaseBusiness,
  BrainCircuit,
  Code2,
  GraduationCap,
  FlaskConical,
  Home,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const navigation = [
  {
    label: "About",
    href: "#about",
    icon: Home,
  },
  {
    label: "Experience",
    href: "#experience",
    icon: BriefcaseBusiness,
  },
  {
    label: "Education",
    href: "#education",
    icon: GraduationCap,
  },
  {
    label: "Skills",
    href: "#skills",
    icon: BrainCircuit,
  },
  {
    label: "Projects",
    href: "#projects",
    icon: Code2,
  },
  {
    label: "Research",
    href: "#research",
    icon: FlaskConical,
  },
  {
    label: "Contact",
    href: "#contact",
    icon: Mail,
  },
];

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  const closeSidebar = () => {
    setIsOpen(false);
  };

  /* ─────────────────────────────────────────
      Track Active Section
     ───────────────────────────────────────── */

  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.querySelector(href))
      .filter((section): section is Element => section !== null);

    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleSections.length > 0) {
          const id = visibleSections[0].target.id;

          setActiveSection(id);
        }
      },
      {
        root: null,

        /*
         * The section becomes active when it enters
         * the central area of the viewport.
         */
        rootMargin: "-20% 0px -60% 0px",

        threshold: 0,
      },
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  /* ─────────────────────────────────────────
      Navigation Click
     ───────────────────────────────────────── */

  const handleNavigation = (href: string) => {
    const sectionId = href.replace("#", "");

    setActiveSection(sectionId);
    closeSidebar();
  };

  return (
    <>
      {/* ─────────────────────────────────────────
          Mobile Menu Button
         ───────────────────────────────────────── */}

      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation"
        className="
          fixed
          left-4
          top-4
          z-40

          flex
          h-10
          w-10
          items-center
          justify-center

          rounded-xl

          border
          border-lab-border

          bg-lab-panel/90

          text-zinc-400

          backdrop-blur-lg

          transition-all

          hover:border-lab-cyan/30
          hover:bg-lab-cyan/[0.04]
          hover:text-lab-cyan

          lg:hidden
        "
      >
        <Menu size={19} strokeWidth={1.8} />
      </button>

      {/* ─────────────────────────────────────────
          Mobile Overlay
         ───────────────────────────────────────── */}

      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation overlay"
          onClick={closeSidebar}
          className="
            fixed
            inset-0
            z-40

            bg-black/60

            backdrop-blur-[2px]

            lg:hidden
          "
        />
      )}

      {/* ─────────────────────────────────────────
          Sidebar
         ───────────────────────────────────────── */}

      <aside
        className={`
          ${isOpen ? "translate-x-0" : "-translate-x-full"}

          fixed
          inset-y-0
          left-0
          z-50

          flex
          w-[270px]
          flex-col

          border-r
          border-lab-border

          bg-[#070B11]/95

          p-6

          backdrop-blur-xl

          transition-transform
          duration-300

          lg:translate-x-0
        `}
      >
        {/* ─────────────────────────────────────
            Close Button
           ───────────────────────────────────── */}

        <button
          type="button"
          onClick={closeSidebar}
          aria-label="Close navigation"
          className="
            absolute
            right-4
            top-4

            flex
            h-8
            w-8
            items-center
            justify-center

            rounded-lg

            text-zinc-600

            transition

            hover:bg-lab-cyan/[0.04]
            hover:text-lab-cyan

            lg:hidden
          "
        >
          <X size={18} />
        </button>

        {/* ─────────────────────────────────────
            Profile
           ───────────────────────────────────── */}

        <div className="mb-12">
          {/* Logo */}

          <div
            className="
              mb-4

              flex
              h-11
              w-11
              items-center
              justify-center

              rounded-xl

              border
              border-lab-cyan/20

              bg-lab-cyan/[0.07]

              text-sm
              font-semibold

              text-lab-cyan

              shadow-[0_0_20px_rgba(34,211,238,0.06)]
            "
          >
            VP
          </div>

          <h1
            className="
              text-[16px]
              font-semibold
              tracking-tight
              text-zinc-100
            "
          >
            Vishiv Panchal
          </h1>

          <p
            className="
              mt-1.5
              text-[13px]
              text-zinc-600
            "
          >
            Software Engineer
          </p>
        </div>

        {/* ─────────────────────────────────────
            Navigation
           ───────────────────────────────────── */}

        <nav aria-label="Main navigation">
          <p
            className="
              mb-3
              px-3

              text-[10px]
              font-medium
              uppercase
              tracking-[0.2em]

              text-zinc-700
            "
          >
            Navigation
          </p>

          <div className="space-y-1">
            {navigation.map(({ label, href, icon: Icon }) => {
              const sectionId = href.replace("#", "");

              const isActive = activeSection === sectionId;

              return (
                <a
                  key={label}
                  href={href}
                  onClick={() => handleNavigation(href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`
                      group
                      relative

                      flex
                      items-center
                      gap-3

                      rounded-xl

                      px-3
                      py-2.5

                      text-[13px]

                      transition-all
                      duration-200

                      ${
                        isActive
                          ? `
                            bg-lab-cyan/[0.07]
                            text-zinc-100
                          `
                          : `
                            text-zinc-500
                            hover:bg-lab-cyan/[0.045]
                            hover:text-zinc-100
                          `
                      }
                    `}
                >
                  {/* Active Indicator */}

                  <span
                    className={`
                        absolute
                        left-0

                        h-5
                        w-[2px]

                        rounded-full

                        bg-lab-cyan

                        transition-all
                        duration-200

                        ${
                          isActive
                            ? "opacity-100"
                            : "opacity-0 group-hover:opacity-100"
                        }
                      `}
                  />

                  {/* Icon */}

                  <Icon
                    size={16}
                    strokeWidth={isActive ? 1.9 : 1.7}
                    className={`
                        transition-colors
                        duration-200

                        ${
                          isActive
                            ? "text-lab-cyan"
                            : "text-zinc-600 group-hover:text-lab-cyan"
                        }
                      `}
                  />

                  {/* Label */}

                  <span className={isActive ? "font-medium" : ""}>{label}</span>

                  {/* Active Dot */}

                  {isActive && (
                    <span
                      className="
                          ml-auto
                          h-1
                          w-1
                          rounded-full
                          bg-lab-cyan
                          shadow-[0_0_7px_rgba(34,211,238,0.7)]
                        "
                    />
                  )}
                </a>
              );
            })}
          </div>
        </nav>

        {/* ─────────────────────────────────────
            Bottom
           ───────────────────────────────────── */}

        <div className="mt-auto">
          <div
            className="
              mb-5
              h-px
              bg-lab-border
            "
          />

          <div
            className="
              space-y-1
              text-[11px]
              leading-5
              text-zinc-700
            "
          >
            <p>Delhi, India</p>

            <p>Open to opportunities</p>
          </div>

          {/* Availability */}

          <div className="mt-4 flex items-center gap-2">
            <span
              className="
                h-1.5
                w-1.5
                rounded-full

                bg-lab-success

                shadow-[0_0_8px_rgba(34,197,94,0.45)]
              "
            />

            <span
              className="
                text-[10px]
                uppercase
                tracking-[0.12em]
                text-zinc-600
              "
            >
              Available
            </span>
          </div>

          {/* Small Amber Accent */}

          <div
            className="
              mt-5
              h-px
              w-8

              bg-gradient-to-r
              from-lab-amber/60
              to-transparent
            "
          />
        </div>
      </aside>
    </>
  );
}
