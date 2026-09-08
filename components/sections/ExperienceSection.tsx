"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { experience } from "@/data/experience";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const workItems = experience.filter((e) => e.type === "work").sort((a, b) => a.order - b.order);
  const educationItems = experience.filter((e) => e.type === "education").sort((a, b) => a.order - b.order);

  useGSAP(
    () => {
      if (!sectionRef.current || !headerRef.current) return;
      const items = itemsRef.current.filter(Boolean);

      if (prefersReducedMotion) {
        gsap.set([headerRef.current, ...items], { opacity: 1, y: 0 });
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

      gsap.from(items, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
        },
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  let refIndex = 0;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="w-full bg-[var(--color-night)] text-[var(--color-night-text)] section-gap"
    >
      <div className="container-wide">
        {/* Header */}
        <div ref={headerRef} className="mb-10 md:mb-16">
          <h2 className="text-display-lg text-[var(--color-night-text)] mb-3">
            Experience
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Work experience */}
          <div className="lg:col-span-7 space-y-0">
            {workItems.map((item) => {
              const idx = refIndex++;
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    itemsRef.current[idx] = el;
                  }}
                  className="py-8 border-b border-[var(--color-night-border)] first:pt-0 last:border-b-0"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-sans text-lg font-medium text-[var(--color-night-text)]">
                        {item.title}
                      </h3>
                      <p className="font-sans text-sm text-[var(--color-night-muted)]">
                        {item.organization}
                      </p>
                    </div>
                    <span className="text-mono text-[11px] text-[var(--color-night-muted)] shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-body text-[var(--color-night-muted)] font-light mb-4">
                    {item.description}
                  </p>

                  {item.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="font-sans text-[10px] tracking-wider uppercase px-2 py-0.5 border border-[var(--color-night-border)] text-[var(--color-night-muted)] rounded-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Education */}
          <div className="lg:col-span-5">
            {educationItems.map((item) => {
              const idx = refIndex++;
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    itemsRef.current[idx] = el;
                  }}
                  className="p-6 md:p-8 border border-[var(--color-night-border)]"
                >
                  <span className="text-mono text-[var(--color-accent)] block mb-4">
                    Education
                  </span>
                  <h3 className="font-sans text-lg font-medium text-[var(--color-night-text)] mb-2">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm text-[var(--color-night-muted)] mb-1">
                    {item.organization}
                  </p>
                  <p className="font-sans text-sm text-[var(--color-night-muted)]">
                    {item.period}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
