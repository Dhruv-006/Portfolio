"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { projects } from "@/data/projects";
import { FeaturedProjectCard } from "@/components/projects/FeaturedProjectCard";
import { SecondaryProjectCard } from "@/components/projects/SecondaryProjectCard";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const secondaryHeaderRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const featuredProjects = projects
    .filter((p) => p.featured)
    .sort((a, b) => a.order - b.order);

  const secondaryProjects = projects
    .filter((p) => !p.featured)
    .sort((a, b) => a.order - b.order);

  useGSAP(
    () => {
      if (!sectionRef.current || !headerRef.current) return;

      if (prefersReducedMotion) {
        gsap.set(headerRef.current, { opacity: 1, y: 0 });
        if (secondaryHeaderRef.current)
          gsap.set(secondaryHeaderRef.current, { opacity: 1, y: 0 });
        return;
      }

      gsap.from(headerRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      if (secondaryHeaderRef.current) {
        gsap.from(secondaryHeaderRef.current, {
          scrollTrigger: {
            trigger: secondaryHeaderRef.current,
            start: "top 85%",
          },
          y: 20,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        });
      }
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="w-full bg-[var(--color-bg)] section-gap"
    >
      <div className="container-wide">
        {/* Section Header */}
        <div ref={headerRef} className="mb-10 md:mb-16">
          <h2 className="text-display-lg text-[var(--color-ink)] mb-3">
            Selected Work
          </h2>
          <p className="text-body-lg text-[var(--color-ink-secondary)] font-light">
            A few products I&apos;ve designed and built.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="flex flex-col">
          {featuredProjects.map((project, index) => (
            <FeaturedProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* Secondary Projects */}
        {secondaryProjects.length > 0 && (
          <div className="mt-14 md:mt-20">
            <div ref={secondaryHeaderRef} className="mb-8 md:mb-12">
              <h3 className="text-heading text-[var(--color-ink)] mb-2">
                Other Work
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
              {secondaryProjects.map((project) => (
                <SecondaryProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
