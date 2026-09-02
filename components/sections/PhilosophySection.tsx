"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const buildRef = useRef<HTMLSpanElement>(null);
  const learnRef = useRef<HTMLSpanElement>(null);
  const breakRef = useRef<HTMLSpanElement>(null);
  const rebuildRef = useRef<HTMLSpanElement>(null);
  const paragraphRef = useRef<HTMLDivElement>(null);
  
  const prefersReducedMotion = useReducedMotion();

  // Helper to split text into spans for animation
  const splitText = (text: string) => {
    return text.split("").map((char, index) => (
      <span key={index} className="inline-block relative" style={{ willChange: "transform, opacity" }}>
        {char}
      </span>
    ));
  };

  useGSAP(
    () => {
      if (!sectionRef.current || !bgRef.current || !buildRef.current || !learnRef.current || !breakRef.current || !rebuildRef.current) return;

      if (prefersReducedMotion) {
        gsap.set([bgRef.current, headerRef.current, buildRef.current, learnRef.current, breakRef.current, rebuildRef.current, paragraphRef.current, bgTextRef.current], { opacity: 1, y: 0 });
        return;
      }

      // Initial setup
      const buildChars = buildRef.current.children;
      const learnChars = learnRef.current.children;
      const breakChars = breakRef.current.children;
      const rebuildChars = rebuildRef.current.children;

      gsap.set([buildChars, learnChars, breakChars, rebuildChars], { opacity: 0 });

      // Create main cinematic timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 20%", 
          pin: true,
          scrub: 1,
          end: "+=250%", // Long scroll duration for the cinematic effect
        },
      });

      // Background fade to night
      tl.from(bgRef.current, {
        opacity: 0,
        duration: 1,
        ease: "none",
      }, 0);

      // Subtle background sanskrit
      tl.from(bgTextRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: "none",
      }, 0);

      tl.from(headerRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.5,
      }, 0.5);

      // 1. BUILD: letters assemble from random positions
      Array.from(buildChars).forEach((char) => {
        const startX = (Math.random() - 0.5) * 200;
        const startY = (Math.random() - 0.5) * 200;
        tl.fromTo(char, 
          { x: startX, y: startY, opacity: 0, rotation: (Math.random() - 0.5) * 90 },
          { x: 0, y: 0, opacity: 1, rotation: 0, duration: 1, ease: "power2.out" },
          1
        );
      });

      // 2. LEARN: letters stabilize (fade in smoothly with slight y offset)
      tl.fromTo(learnChars,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power2.out" },
        2
      );

      // 3. BREAK: letters fragment / disperse outwards
      tl.fromTo(breakChars,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" },
        3
      );
      
      Array.from(breakChars).forEach((char) => {
        const endX = (Math.random() - 0.5) * 300;
        const endY = (Math.random() - 0.5) * 300;
        tl.to(char, {
          x: endX,
          y: endY,
          rotation: (Math.random() - 0.5) * 180,
          opacity: 0,
          duration: 1,
          ease: "power2.in"
        }, 3.5);
      });

      // Fade out the previous words slightly for climax
      tl.to([buildRef.current, learnRef.current], { opacity: 0.2, duration: 1 }, 4);

      // 4. REBUILD: fragments reconstruct into the final word. Strongest typographic moment.
      Array.from(rebuildChars).forEach((char) => {
        const startX = (Math.random() - 0.5) * 400;
        const startY = (Math.random() - 0.5) * 400;
        // Hardware acceleration + scale + opacity instead of expensive blur
        tl.fromTo(char,
          { x: startX, y: startY, opacity: 0, scale: 2 },
          { x: 0, y: 0, opacity: 1, scale: 1, duration: 1.5, ease: "expo.out" },
          4.5
        );
      });

      // Highlight REBUILD strongly
      tl.to(rebuildRef.current, {
        scale: 1.1,
        color: "var(--color-gold)",
        textShadow: "0px 0px 20px rgba(212, 175, 55, 0.4)",
        duration: 1,
      }, 5.5);

      // Reveal paragraph
      tl.from(paragraphRef.current, {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      }, 6);
      
      tl.to({}, { duration: 1 }); // Pad end

    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Night Background Layer */}
      <div 
        ref={bgRef}
        className="absolute inset-0 w-full h-full bg-[var(--color-night)] z-0"
        aria-hidden="true"
      />

      {/* Decorative Sanskrit Background */}
      <div 
        ref={bgTextRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 z-0 select-none overflow-hidden"
        aria-hidden="true"
      >
        <span 
          className="font-display text-[var(--color-night-text)] whitespace-nowrap"
          style={{ fontSize: "clamp(80px, 25vw, 300px)" }}
        >
          विचार
        </span>
      </div>

      <div className="relative z-10 max-w-5xl w-full px-4 sm:px-6 md:px-12 lg:px-24 flex flex-col items-center text-center space-y-8 sm:space-y-12">
        
        <div className="flex flex-col items-center space-y-6 sm:space-y-8">
          <div ref={headerRef} className="flex flex-col space-y-2 mb-4 sm:mb-8">
            <span className="font-sans text-xs tracking-[0.2em] uppercase text-[var(--color-gold)]">
              06 / 08 — Philosophy
            </span>
          </div>

          {/* Build. Learn. Break. Rebuild. — fluid typography */}
          <h2 
            className="font-display text-[var(--color-night-text)] leading-tight tracking-tight flex flex-col items-center sm:block"
            style={{ fontSize: "clamp(2rem, 8vw, 6rem)" }}
          >
            <span ref={buildRef} className="inline-block mr-0 sm:mr-4">{splitText("Build.")}</span>
            <span ref={learnRef} className="inline-block mr-0 sm:mr-4">{splitText("Learn.")}</span>
            <span ref={breakRef} className="inline-block mr-0 sm:mr-4">{splitText("Break.")}</span>
            <span ref={rebuildRef} className="inline-block">{splitText("Rebuild.")}</span>
          </h2>

          <div ref={paragraphRef} className="max-w-2xl font-sans text-base sm:text-lg md:text-xl font-light text-[var(--color-night-text)]/70 leading-relaxed pt-6 sm:pt-8 border-t border-[var(--color-gold)]/20">
            <p>
              I believe in iteration. Technology is shaped by curiosity, refined through experimentation, and perfected by learning from what breaks. 
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
