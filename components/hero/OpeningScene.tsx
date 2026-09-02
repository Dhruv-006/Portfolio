"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { PortraitReveal } from "./PortraitReveal";
import { createHeroTimeline } from "@/animations/heroTimeline";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useCursorProximity } from "@/hooks/useCursorProximity";

gsap.registerPlugin(useGSAP);

export function OpeningScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shriRef = useRef<HTMLHeadingElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const identityNameRef = useRef<HTMLHeadingElement>(null);
  const identityRoleRef = useRef<HTMLParagraphElement>(null);
  const identityTaglineRef = useRef<HTMLParagraphElement>(null);
  const fragmentRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const gridRef = useRef<HTMLDivElement>(null);
  
  const prefersReducedMotion = useReducedMotion();
  useCursorProximity();

  // Create a splitting utility for Sanskrit shlokas to animate them as fragments
  const shlokas = [
    "असतो मा सद्गमय । तमसो मा ज्योतिर्गमय । मृत्योर्मा अमृतं गमय ॥",
    "विद्या ददाति विनयं विनयाद् याति पात्रताम् । पात्रत्वात् धनमाप्नोति धनात् धर्मं ततः सुखम् ॥",
    "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन । मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥",
    "ॐ सह नाववतु । सह नौ भुनक्तु । सह वीर्यं करवावहै । तेजस्वि नावधीतमस्तु मा विद्विषावहै ॥"
  ];

  useGSAP(
    () => {
      if (!containerRef.current || !shriRef.current || !portraitRef.current || !gridRef.current) return;

      createHeroTimeline(
        {
          container: containerRef.current,
          shri: shriRef.current,
          sanskritFragments: fragmentRefs.current.filter((el): el is HTMLSpanElement => el !== null),
          portrait: portraitRef.current,
          identityName: identityNameRef.current!,
          identityRole: identityRoleRef.current!,
          identityTagline: identityTaglineRef.current!,
          grid: gridRef.current,
        },
        prefersReducedMotion
      );
    },
    { scope: containerRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen bg-[var(--color-ivory)] overflow-hidden text-[var(--color-ink)] paper-texture"
    >
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center">
        {/* Background Grid - Computational System */}
        <div 
          ref={gridRef}
          className="absolute inset-0 z-0 pointer-events-none opacity-0"
          style={{
            backgroundImage: "linear-gradient(to right, var(--color-gold) 1px, transparent 1px), linear-gradient(to bottom, var(--color-gold) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            backgroundPosition: "center center",
          }}
        />

        {/* Background Sanskrit Fragments */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none flex flex-col justify-between py-8 sm:py-12 md:py-24 z-0">
          {shlokas.map((shloka, i) => (
            <div
              key={i}
              className="text-[var(--color-muted)] font-display text-lg sm:text-2xl md:text-4xl lg:text-6xl whitespace-nowrap block"
              style={{
                marginLeft: i % 2 === 0 ? "-10%" : "10%",
                opacity: 0.15,
              }}
            >
              {/* Split into words for fragmentation effect */}
              {(`${shloka} ${shloka} ${shloka}`).split(" ").map((word, wIdx) => (
                <span
                  key={wIdx}
                  ref={(el) => {
                    // Push to refs array
                    if (el) fragmentRefs.current.push(el);
                  }}
                  className="inline-block mx-2"
                >
                  {word}
                </span>
              ))}
            </div>
          ))}
        </div>

        {/* Main Shri Symbol and Quote */}
        <div
          ref={shriRef}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center select-none text-center px-4 magnetic"
          data-magnetic-strength="0.5"
          data-magnetic-radius="300"
          style={{ transformOrigin: "center center" }}
        >
          <h1 
            className="font-display leading-none text-[var(--color-ink)]"
            style={{ 
              fontSize: "clamp(100px, 25vw, 400px)",
              whiteSpace: "nowrap",
              letterSpacing: "0px",
              fontVariantLigatures: "normal"
            }}
          >
            ॥ श्री ॥
          </h1>
          <div className="flex flex-col items-center" style={{ marginTop: "clamp(-8px, -2vw, -24px)" }}>
            <span 
              className="font-display text-[var(--color-saffron)] tracking-wide mb-1 sm:mb-2 md:mb-4"
              style={{ fontSize: "clamp(1.25rem, 4vw, 3.75rem)" }}
            >
              <span className="sm:inline">कर्म एव </span>
              <span className="sm:inline">परिचयः ।</span>
            </span>
            <span 
              className="font-sans tracking-[0.3em] sm:tracking-[0.4em] uppercase text-[var(--color-ink)]/70 font-light"
              style={{ fontSize: "clamp(8px, 1.2vw, 16px)" }}
            >
              My work is my identity.
            </span>
          </div>
        </div>

        {/* Portrait Reveal */}
        <PortraitReveal
          ref={portraitRef}
          className="absolute z-20 w-[45vw] max-w-[200px] sm:max-w-[240px] md:max-w-[280px] lg:max-w-[320px] xl:max-w-[380px] opacity-0 magnetic right-[5%] sm:right-[10%] md:right-auto md:ml-[35vw] xl:ml-[40vw] bottom-[20%] md:bottom-auto md:mt-0"
          data-magnetic-strength="0.5"
        />

        {/* Identity Content */}
        <div className="absolute z-30 flex flex-col items-center text-center md:items-start md:text-left bottom-[10%] sm:bottom-auto sm:mt-0 md:mt-0 md:ml-[-30vw] xl:ml-[-40vw] px-4 sm:px-6 w-full sm:w-auto max-w-[90vw] sm:max-w-none">
          <h2
            ref={identityNameRef}
            className="font-sans font-medium tracking-tight mb-2 opacity-0 magnetic"
            data-magnetic-strength="0.6"
            style={{ fontSize: "clamp(1.75rem, 5vw, 3.75rem)" }}
          >
            Dhruv Tapaniya.
          </h2>
          <p
            ref={identityRoleRef}
            className="font-sans text-xs sm:text-sm md:text-lg text-[var(--color-muted)] tracking-wider uppercase mb-4 sm:mb-6 opacity-0 magnetic"
            data-magnetic-strength="0.4"
          >
            Software Engineer / Creative Technologist
          </p>
          <p
            ref={identityTaglineRef}
            className="font-display italic text-[var(--color-saffron)] opacity-0 magnetic"
            data-magnetic-strength="0.3"
            style={{ fontSize: "clamp(1.125rem, 3vw, 1.875rem)" }}
          >
            From Roots to Code.
          </p>
        </div>
      </div>
    </section>
  );
}
