"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const directions = [
  "Exploring Artificial Intelligence integration in consumer products.",
  "Building toward scalable, robust Software Engineering architectures.",
  "Experimenting with modern interaction design and human-computer interfaces.",
];

export function FutureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Generate deterministic random positions for 20 particles
  const particles = Array.from({ length: 20 }).map((_, i) => {
    // Basic pseudo-random based on index to avoid hydration mismatch
    const x = ((i * 137.5) % 100);
    const y = ((i * 101.1) % 100);
    const size = ((i * 11.3) % 3) + 1;
    return { id: i, x, y, size };
  });

  useGSAP(
    () => {
      if (!sectionRef.current || !textRef.current || !listRef.current || !particlesRef.current) return;

      if (prefersReducedMotion) {
        gsap.set([...textRef.current.children, ...listRef.current.children, particlesRef.current], { opacity: 1, y: 0 });
        return;
      }

      // Forward moving field on scroll
      const scrubTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        }
      });

      // Move particles forward (scale and opacity)
      scrubTl.fromTo(particlesRef.current.children, 
        { scale: 0.2, opacity: 0, z: -500 },
        { 
          scale: (i) => 1.5 + (i % 3) * 0.5, 
          opacity: 0.6, 
          z: 200, 
          stagger: 0.1, 
          ease: "none" 
        }
      );

      // Normal entrance animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
      });

      tl.from(textRef.current.children, {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power2.out",
      })
      .from(listRef.current.children, {
        x: -30,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out",
      }, "-=0.8");
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      id="future"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[var(--color-night-soft)] flex items-center justify-center py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      {/* Particle Field */}
      <div 
        ref={particlesRef}
        className="absolute inset-0 pointer-events-none z-0"
        style={{ perspective: "1000px" }}
      >
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-[var(--color-gold)]"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: 0, // Starts invisible, animated by GSAP
              willChange: "transform, opacity",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 lg:gap-24">
        
        {/* Left Column */}
        <div ref={textRef} className="md:col-span-5 flex flex-col space-y-4 sm:space-y-6">
          <div className="flex flex-col space-y-2">
            <span className="font-display text-[var(--color-saffron)] text-xl sm:text-2xl tracking-wide">
              भविष्य <span className="font-sans text-lg sm:text-xl opacity-70 tracking-normal">(Future)</span>
            </span>
            <span className="font-sans text-xs tracking-[0.2em] uppercase text-[var(--color-night-text)]/50">
              07 / 08 — Future
            </span>
          </div>

          <h2 className="font-sans text-2xl sm:text-3xl md:text-5xl text-[var(--color-night-text)] font-medium leading-tight">
            Current<br/> Direction.
          </h2>

          <p className="font-sans text-sm sm:text-base text-[var(--color-night-text)]/70 font-light leading-relaxed">
            I am constantly learning, adapting, and looking ahead. The goal is not just to write code, but to solve meaningful problems at the intersection of technology and human experience.
          </p>
        </div>

        {/* Right Column: Directions */}
        <div className="md:col-span-7 flex items-center">
          <ul ref={listRef} className="flex flex-col space-y-6 sm:space-y-8 border-l border-[var(--color-gold)]/20 pl-6 sm:pl-8 md:pl-12">
            {directions.map((text, idx) => (
              <li key={idx} className="relative group magnetic" data-magnetic-strength="0.15" data-magnetic-radius="200">
                <div className="absolute -left-[25px] sm:-left-[33px] md:-left-[49px] top-2 w-1.5 h-1.5 rounded-full bg-[var(--color-gold)]/50 group-hover:bg-[var(--color-gold)] transition-colors group-hover:scale-150 duration-500" />
                <p className="font-sans text-base sm:text-lg md:text-xl text-[var(--color-night-text)] font-light leading-relaxed group-hover:text-white transition-colors duration-500">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
