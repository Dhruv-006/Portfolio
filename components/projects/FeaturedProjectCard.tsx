"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Project } from "@/types/content";
import { ProjectMedia } from "./ProjectMedia";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface FeaturedProjectCardProps {
  project: Project;
  index: number;
}

export function FeaturedProjectCard({
  project,
  index,
}: FeaturedProjectCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const elements = [
        numberRef.current,
        titleRef.current,
        mediaRef.current,
        contentRef.current,
      ].filter(Boolean);

      if (prefersReducedMotion) {
        gsap.set(elements, { opacity: 1, y: 0 });
        return;
      }

      gsap.from(elements, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });
    },
    { scope: containerRef, dependencies: [prefersReducedMotion] }
  );

  const formattedNumber = String(index + 1).padStart(2, "0");

  return (
    <article
      ref={containerRef}
      className="w-full py-10 md:py-16 border-b border-[var(--color-border)] last:border-b-0 group"
    >
      {/* Number */}
      <span
        ref={numberRef}
        className="text-mono text-[var(--color-ink-muted)] mb-6 block"
      >
        {formattedNumber}
      </span>

      {/* Title + One-liner */}
      <div className="mb-8 md:mb-12">
        <h3
          ref={titleRef}
          className="text-display-lg text-[var(--color-ink)] mb-3 group-hover:text-[var(--color-accent)] transition-colors duration-500"
        >
          {project.title}
        </h3>
        <p className="text-body-lg text-[var(--color-ink-secondary)] font-light max-w-2xl">
          {project.shortDescription}
        </p>
      </div>

      {/* Large visual */}
      <div ref={mediaRef} className="mb-10 md:mb-14">
        <div className="relative overflow-hidden bg-[var(--color-bg-alt)] border border-[var(--color-border)]">
          <ProjectMedia
            src={project.coverImage}
            alt={`${project.title} — product screenshot`}
            className="w-full aspect-[16/10] md:aspect-[16/9]"
            priority={index === 0}
          />
        </div>
      </div>

      {/* Details grid */}
      <div
        ref={contentRef}
        className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12"
      >
        {/* Tech stack */}
        <div className="md:col-span-3">
          <span className="text-mono text-[var(--color-ink-muted)] block mb-3">
            Stack
          </span>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="font-sans text-xs px-2.5 py-1 border border-[var(--color-border)] text-[var(--color-ink-secondary)] rounded-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Problem */}
        <div className="md:col-span-3">
          <span className="text-mono text-[var(--color-ink-muted)] block mb-3">
            Problem
          </span>
          <p className="text-body text-[var(--color-ink-secondary)] font-light">
            {project.problem}
          </p>
        </div>

        {/* Solution */}
        <div className="md:col-span-3">
          <span className="text-mono text-[var(--color-ink-muted)] block mb-3">
            Solution
          </span>
          <p className="text-body text-[var(--color-ink-secondary)] font-light">
            {project.solution}
          </p>
        </div>

        {/* Role + Actions */}
        <div className="md:col-span-3">
          <span className="text-mono text-[var(--color-ink-muted)] block mb-3">
            My Role
          </span>
          <p className="text-body text-[var(--color-ink-secondary)] font-light mb-6">
            {project.role}
          </p>

          {/* CTAs */}
          <div className="flex flex-col gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans text-sm text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors duration-300 group/link"
              >
                GitHub
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 12 12"
                  fill="none"
                  className="transform group-hover/link:translate-x-0.5 transition-transform"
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
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans text-sm font-medium text-[var(--color-ink)] bg-transparent border border-[var(--color-border)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-alt)] px-4 py-2 rounded-md transition-all duration-300 hover:[&>svg]:translate-x-1 cursor-pointer w-fit"
              >
                <span>Live Demo</span>
                <svg
                  width="14"
                  height="14"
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
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
