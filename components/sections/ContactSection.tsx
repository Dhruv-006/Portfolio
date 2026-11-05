"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { profile } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { Mail } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!sectionRef.current || !contentRef.current) return;

      if (prefersReducedMotion) {
        gsap.set(contentRef.current.children, { opacity: 1, y: 0 });
        return;
      }

      gsap.from(contentRef.current.children, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          once: true,
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="w-full bg-[var(--color-bg)] section-gap border-t border-[var(--color-border)]"
    >
      <div className="container-wide">
        <div
          ref={contentRef}
          className="max-w-2xl mx-auto text-center space-y-8"
        >
          {/* Heading */}
          <h2 className="text-display-lg text-[var(--color-ink)]">
            Let&apos;s build something useful.
          </h2>

          {/* Supporting text */}
          <p className="text-body-lg text-[var(--color-ink-secondary)] font-light">
            Have an interesting idea, internship opportunity, or project in
            mind? I&apos;d love to hear about it.
          </p>

          {/* Primary CTA */}
          {profile.email && (
            <div className="pt-4">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 font-sans text-sm font-medium tracking-wide uppercase px-8 py-4 bg-[var(--color-ink)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] min-h-[48px]"
              >
                <Mail className="w-4 h-4" />
                Email Me
              </a>
            </div>
          )}

          {/* Social links */}
          <div className="flex items-center justify-center gap-6 pt-4">
            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans text-sm text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-sm p-1"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            )}
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans text-sm text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-sm p-1"
                aria-label="GitHub"
              >
                <FaGithub className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
