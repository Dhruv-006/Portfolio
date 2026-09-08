"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { profile } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const factsRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const elements = [
        contentRef.current,
        factsRef.current,
        skillsRef.current,
        portraitRef.current,
      ].filter(Boolean);

      if (prefersReducedMotion) {
        gsap.set(elements, { opacity: 1, y: 0 });
        return;
      }

      gsap.from(elements, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  // Split aboutBody by newlines into paragraphs
  const paragraphs = profile.aboutBody.split("\n\n").filter(Boolean);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="w-full bg-[var(--color-bg)] section-gap border-t border-[var(--color-border)]"
    >
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left: Content */}
          <div className="lg:col-span-7 space-y-10 md:space-y-14">
            {/* Header + Copy */}
            <div ref={contentRef} className="space-y-6">
              <h2 className="text-display-lg text-[var(--color-ink)]">
                About
              </h2>

              <div className="space-y-4">
                {paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="text-body-lg text-[var(--color-ink-secondary)] font-light"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* Facts strip */}
            <div
              ref={factsRef}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 pt-8 border-t border-[var(--color-border)]"
            >
              {profile.facts.map((fact) => (
                <div key={fact.label}>
                  <span className="text-mono text-[var(--color-ink-muted)] block mb-2">
                    {fact.label}
                  </span>
                  <span className="font-sans text-sm text-[var(--color-ink)] font-medium">
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Skills by category */}
            <div
              ref={skillsRef}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 pt-8 border-t border-[var(--color-border)]"
            >
              {profile.skillCategories.map((category) => (
                <div key={category.label}>
                  <span className="text-mono text-[var(--color-ink-muted)] block mb-3">
                    {category.label}
                  </span>
                  <ul className="space-y-1.5">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="font-sans text-sm text-[var(--color-ink-secondary)]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Portrait */}
          <div
            ref={portraitRef}
            className="lg:col-span-5 flex justify-center lg:justify-end lg:sticky lg:top-32"
          >
            <div className="relative w-full max-w-[320px] md:max-w-[380px]">
              {/* Subtle frame offset */}
              <div className="absolute top-4 left-4 w-full h-full border border-[var(--color-accent)]/15 -z-10" />

              {profile.portraitSrc ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={profile.portraitSrc}
                  alt={`Portrait of ${profile.name}`}
                  className="w-full h-auto aspect-[3/4] object-cover border border-[var(--color-border)]"
                />
              ) : (
                <div className="flex items-center justify-center aspect-[3/4] w-full border border-[var(--color-border)] bg-[var(--color-bg-alt)]">
                  <span className="text-mono text-[var(--color-ink-muted)]">
                    [Portrait]
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
