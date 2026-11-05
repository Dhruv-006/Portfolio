"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Project } from "@/types/content";
import { ProjectMedia } from "./ProjectMedia";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SecondaryProjectCardProps {
  project: Project;
}

export function SecondaryProjectCard({ project }: SecondaryProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!cardRef.current) return;

      if (prefersReducedMotion) {
        gsap.set(cardRef.current, { opacity: 1, y: 0 });
        return;
      }

      gsap.from(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
        },
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      });
    },
    { scope: cardRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <article
      ref={cardRef}
      className="group border border-[var(--color-border)] hover:border-[var(--color-border-strong)] transition-colors duration-300"
    >
      {/* Small image */}
      <div className="relative overflow-hidden bg-[var(--color-bg-alt)]">
        <ProjectMedia
          src={project.coverImage}
          alt={`${project.title} preview`}
          className="w-full aspect-[16/10]"
        />
      </div>

      {/* Content */}
      <div className="p-5 md:p-6 space-y-3">
        <div className="flex items-start justify-between gap-4">
          <h4 className="font-sans text-lg font-medium text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors duration-300">
            {project.title}
          </h4>
          <span className="text-mono text-[10px] text-[var(--color-ink-muted)] shrink-0 mt-1">
            {project.category}
          </span>
        </div>

        <p className="text-caption text-[var(--color-ink-secondary)] font-light line-clamp-2">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="font-sans text-[10px] tracking-wider uppercase px-2 py-0.5 bg-[var(--color-bg-alt)] text-[var(--color-ink-muted)] rounded-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.liveUrl && (
          <div className="pt-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-sans text-xs font-medium text-[var(--color-ink)] bg-transparent border border-[var(--color-border)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-alt)] px-3.5 py-1.5 rounded-md transition-all duration-300 hover:[&>svg]:translate-x-1 cursor-pointer w-fit"
            >
              <span>Live Demo</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                className="transform group-hover/btn:translate-x-1 transition-transform duration-300"
                aria-hidden="true"
              >
                <path
                  d="M2 6H10M10 6L7 3M10 6L7 9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
