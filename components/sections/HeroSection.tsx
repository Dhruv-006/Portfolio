"use client";

import { useRef, useCallback } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import { profile } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(useGSAP);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const supportRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  
  // Parallax elements
  const geometryRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const accentRef = useRef<HTMLDivElement>(null);
  const metadataRef = useRef<HTMLDivElement>(null);

  // Color reveal refs
  const colorLayerRef = useRef<HTMLDivElement>(null);
  const portraitWrapperRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const prefersReducedMotion = useReducedMotion();

  // Color reveal handlers — all pointer math is done via CSS variables on the DOM,
  // so React never re-renders during mousemove.
  const handlePortraitMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const el = portraitWrapperRef.current;
    const colorEl = colorLayerRef.current;
    if (!el || !colorEl) return;

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      colorEl.style.setProperty("--reveal-x", `${x}px`);
      colorEl.style.setProperty("--reveal-y", `${y}px`);
    });
  }, [prefersReducedMotion]);

  const handlePortraitMouseEnter = useCallback(() => {
    if (prefersReducedMotion) return;
    const colorEl = colorLayerRef.current;
    if (!colorEl) return;
    gsap.to(colorEl, { opacity: 1, duration: 0.2, ease: "power2.out" });
  }, [prefersReducedMotion]);

  const handlePortraitMouseLeave = useCallback(() => {
    if (prefersReducedMotion) return;
    const colorEl = colorLayerRef.current;
    if (!colorEl) return;
    gsap.to(colorEl, { opacity: 0, duration: 0.4, ease: "power2.inOut" });
  }, [prefersReducedMotion]);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const elements = [
        eyebrowRef.current,
        nameRef.current,
        statementRef.current,
        supportRef.current,
        ctaRef.current,
        socialRef.current,
      ].filter(Boolean);

      if (prefersReducedMotion) {
        gsap.set(elements, { opacity: 1, y: 0 });
        if (portraitWrapperRef.current) gsap.set(portraitWrapperRef.current, { opacity: 1, y: 0 });
        if (geometryRef.current) gsap.set(geometryRef.current, { opacity: 1 });
        if (accentRef.current) gsap.set(accentRef.current, { opacity: 1 });
        if (metadataRef.current) gsap.set(metadataRef.current, { opacity: 1 });
        return;
      }

      // Set initial states
      gsap.set(elements, { opacity: 0, y: 15 });

      // Premium fast intro sequence
      const tl = gsap.timeline({ delay: 0.1 });

      tl.to(elements, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
      });

      if (portraitWrapperRef.current) {
        gsap.set(portraitWrapperRef.current, { opacity: 0, y: 20 });
        tl.to(
          portraitWrapperRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.4"
        );
      }

      if (geometryRef.current && accentRef.current && metadataRef.current) {
        gsap.set([geometryRef.current, accentRef.current, metadataRef.current], { opacity: 0 });
        tl.to(
          [geometryRef.current, metadataRef.current, accentRef.current],
          {
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
          },
          "-=0.6"
        );
      }

      // Parallax interaction setup
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      let handleMouseMove: ((e: MouseEvent) => void) | null = null;
      
      if (!isTouch) {
        handleMouseMove = (e: MouseEvent) => {
          if (!sectionRef.current) return;
          const { clientX, clientY } = e;
          const { left, top, width, height } = sectionRef.current.getBoundingClientRect();
          
          // Normalized from -1 to 1
          const x = (clientX - left) / width - 0.5;
          const y = (clientY - top) / height - 0.5;

          if (accentRef.current) {
            gsap.to(accentRef.current, { x: x * 12, y: y * 12, duration: 1, ease: "power2.out" });
          }
          if (portraitWrapperRef.current) {
            gsap.to(portraitWrapperRef.current, { x: -x * 6, y: -y * 6, duration: 1, ease: "power2.out" });
          }
          if (gridRef.current) {
            gsap.to(gridRef.current, { x: x * 4, y: y * 4, duration: 1, ease: "power2.out" });
          }
          if (ringRef.current) {
            gsap.to(ringRef.current, { x: x * 4, y: y * 4, duration: 1, ease: "power2.out" });
          }
        };

        window.addEventListener("mousemove", handleMouseMove);
      }

      return () => {
        if (handleMouseMove) {
          window.removeEventListener("mousemove", handleMouseMove);
        }
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
        }
      };
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative w-full bg-[var(--color-bg)] overflow-hidden"
    >
      <div className="container-wide w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center pt-[100px] lg:pt-[120px] pb-16 lg:pb-24 min-h-[85vh]">
        
        {/* Left: Content (Spans 7 columns on desktop = approx 55%) */}
        <div className="flex flex-col max-w-xl lg:col-span-7">
          
          {/* Eyebrow */}
          <span
            ref={eyebrowRef}
            className="font-devanagari text-sm text-[var(--color-accent)] tracking-wide mb-4 block"
          >
            ॥ श्री ॥
          </span>

          {/* Name */}
          <h1
            ref={nameRef}
            className="font-display text-[var(--color-ink)] tracking-tight mb-6"
            style={{ fontSize: "clamp(3rem, 6.5vw, 4.5rem)", lineHeight: "0.95" }}
          >
            {profile.name.split(' ').map((part, i) => (
              <span key={i} className="block">{part}</span>
            ))}
          </h1>

          {/* Main statement */}
          <p
            ref={statementRef}
            className="font-sans text-xl sm:text-2xl md:text-[1.75rem] text-[var(--color-ink)] font-light leading-[1.3] mb-5 max-w-md"
          >
            I build <span className="font-medium text-[var(--color-ink)]">mobile &amp; AI-powered</span> products.
          </p>

          {/* Supporting text */}
          <p
            ref={supportRef}
            className="text-body-lg text-[var(--color-ink-muted)] font-light max-w-[420px] leading-relaxed mb-8 md:mb-10"
          >
            Computer Engineering student building practical mobile applications and AI-powered products.
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-wrap items-center gap-6 mb-6 md:mb-8">
            <a
              href="#work"
              className="inline-flex items-center gap-2 font-sans text-sm font-medium tracking-wide uppercase px-8 py-4 bg-[var(--color-ink)] text-[var(--color-bg)] transition-colors duration-300 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] min-h-[48px] hover:bg-black"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#work")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              View My Work
              <svg width="14" height="14" viewBox="0 0 12 12" fill="none" className="transform group-hover:translate-x-1 transition-transform" aria-hidden="true">
                <path d="M2 6H10M10 6L7 3M10 6L7 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href={profile.resumeUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-sans text-sm font-medium tracking-wide uppercase px-2 py-4 text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors duration-300 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] min-h-[48px]"
            >
              Resume
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className="opacity-70 transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true">
                <path d="M3.5 2H10V8.5M10 2L2 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          {/* Social links */}
          <div ref={socialRef} className="flex items-center gap-6">
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-[11px] font-semibold tracking-[0.15em] uppercase text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors duration-300"
              >
                GitHub
              </a>
            )}
            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-[11px] font-semibold tracking-[0.15em] uppercase text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors duration-300"
              >
                LinkedIn
              </a>
            )}
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="font-sans text-[11px] font-semibold tracking-[0.15em] uppercase text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors duration-300"
              >
                Email
              </a>
            )}
          </div>
        </div>

        {/* Right: Editorial Portrait Visual (Spans 5 columns on desktop = approx 45%) */}
        <div
          className="lg:col-span-5 relative w-full h-[400px] md:h-[500px] lg:h-[550px] mt-16 lg:mt-0 flex items-center justify-center lg:justify-end"
        >
          {/* Container for the editorial composition - Portrait orientation */}
          <div className="relative w-full max-w-[340px] lg:max-w-[380px] aspect-[3/4] flex flex-col justify-end">
            
            {/* Background geometry wrapper */}
            <div ref={geometryRef} className="absolute -inset-4 md:-inset-8 flex items-center justify-center pointer-events-none">
              <div ref={gridRef} className="absolute inset-0 grid grid-cols-3 grid-rows-4 border-[0.5px] border-[var(--color-border)] opacity-[0.15]">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="border-[0.5px] border-[var(--color-border)]" />
                ))}
              </div>

              {/* Single Thin Architectural Circle */}
              <div 
                ref={ringRef}
                className="absolute w-[80%] aspect-square rounded-full border-[0.5px] border-[var(--color-ink)] opacity-[0.12]" 
              />
            </div>

            {/* The Portrait Wrapper — interactive area for color reveal */}
            <div 
              ref={portraitWrapperRef}
              onMouseMove={handlePortraitMouseMove}
              onMouseEnter={handlePortraitMouseEnter}
              onMouseLeave={handlePortraitMouseLeave}
              className="relative w-full h-full overflow-hidden border-[0.5px] border-[var(--color-border)] bg-[var(--color-bg-alt)] z-10"
            >
              {/* Layer 1: Grayscale portrait (always visible) */}
              <Image 
                src="/images/profile/portrait_image.png"
                alt="Dhruv Tapaniya"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                priority
                className="object-cover object-center grayscale contrast-[1.05] brightness-95"
              />

              {/* Layer 2: Full-color portrait (masked by radial gradient around cursor) */}
              <div
                ref={colorLayerRef}
                className="absolute inset-0 opacity-0 pointer-events-none"
                style={{
                  "--reveal-x": "50%",
                  "--reveal-y": "50%",
                  WebkitMaskImage: "radial-gradient(circle 120px at var(--reveal-x) var(--reveal-y), black 40%, transparent 100%)",
                  maskImage: "radial-gradient(circle 120px at var(--reveal-x) var(--reveal-y), black 40%, transparent 100%)",
                } as React.CSSProperties}
              >
                <Image 
                  src="/images/profile/portrait_image.png"
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover object-center contrast-[1.05] brightness-95"
                  aria-hidden="true"
                />
              </div>

              {/* Subtle warm overlay on the grayscale layer */}
              <div className="absolute inset-0 bg-[#e65100] mix-blend-color opacity-[0.03] z-10 pointer-events-none" />
            </div>

            {/* Saffron Accent Point */}
            <div 
              ref={accentRef}
              className="absolute top-[20%] -right-3 w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shadow-[0_0_8px_rgba(230,81,0,0.4)] z-20" 
            />

            {/* Tiny Metadata positioned outside/under the portrait */}
            <div ref={metadataRef} className="absolute -bottom-12 left-0 flex flex-col pointer-events-none">
              <span className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--color-ink)] opacity-90 mb-1.5">
                Dhruv Tapaniya
              </span>
              <span className="font-sans text-[8.5px] font-medium tracking-[0.15em] uppercase text-[var(--color-ink-muted)] mb-0.5">
                Computer Engineering
              </span>
              <span className="font-sans text-[8.5px] font-medium tracking-[0.15em] uppercase text-[var(--color-ink-muted)]">
                Mobile · AI · Software
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

