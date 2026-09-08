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
      </div>
    </article>
  );
}
