import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger, Flip);

export interface HeroRefs {
  container: HTMLElement;
  shri: HTMLElement;
  sanskritFragments: HTMLElement[];
  portrait: HTMLElement;
  identityName: HTMLElement;
  identityRole: HTMLElement;
  identityTagline: HTMLElement;
  grid: HTMLElement;
}

export function createHeroTimeline(
  refs: HeroRefs,
  prefersReducedMotion: boolean
) {
  const {
    container,
    shri,
    sanskritFragments,
    portrait,
    identityName,
    identityRole,
    identityTagline,
    grid,
  } = refs;

  const mm = gsap.matchMedia();

  mm.add({
    isMobile: "(max-width: 768px)",
    isDesktop: "(min-width: 769px)"
  }, (context) => {
    const { isMobile, isDesktop } = context.conditions as { isMobile: boolean, isDesktop: boolean };

    if (prefersReducedMotion) {
      // Reduced motion fallback
      const tl = gsap.timeline();
      gsap.set([portrait, identityName, identityRole, identityTagline], {
        opacity: 0,
        y: 20
      });
      gsap.set(shri, { opacity: 0.2, scale: isMobile ? 0.8 : 0.5, y: isMobile ? -100 : 0 });
      gsap.set(sanskritFragments, { opacity: 0 });

      tl.to([portrait, identityName, identityRole, identityTagline], {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
      });

      return;
    }

    const scrollEnd = isMobile ? "+=150%" : "+=300%";

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: scrollEnd,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    });

    // The portrait container stays in place, hidden by clip-path
    gsap.set(portrait, {
      opacity: 1,
      clipPath: "inset(100% 0 0 0)",
      willChange: "clip-path"
    });
    
    // Slight scale effect on the image during reveal
    const portraitImg = portrait.querySelector("img");
    if (portraitImg) {
      gsap.set(portraitImg, {
        scale: 1.2,
        willChange: "transform"
      });
    }

    gsap.set([identityName, identityRole, identityTagline], {
      opacity: 0,
      y: 30
    });

    // 1. Shri begins scaling and moving up
    tl.to(shri, {
      scale: isMobile ? 0.4 : 0.5,
      y: isMobile ? -150 : -80,
      opacity: 0.1,
      duration: 3,
      ease: "power2.inOut"
    }, 0);

    // 2. Sanskrit glyphs separate into visual fragments (geometric behavior)
    sanskritFragments.forEach((fragment) => {
      // Randomize movement for a fragmented, computational feel
      const dirX = (Math.random() - 0.5) * (isMobile ? 100 : 300);
      const dirY = (Math.random() - 0.5) * (isMobile ? 100 : 300);
      const rot = (Math.random() - 0.5) * 90;

      tl.to(fragment, {
        x: dirX,
        y: dirY,
        rotation: rot,
        opacity: 0,
        scale: 0.5,
        duration: 2.5,
        ease: "power3.inOut"
      }, 0);
    });

    // 3. Particles organize into a subtle computational grid
    tl.to(grid, {
      opacity: 0.05,
      scale: 1,
      duration: 2,
      ease: "power2.out"
    }, 1.5);

    // 5. Personal information and Portrait emerge
    const staggerDuration = 1.5;

    // Container reveals from bottom to top using clip-path
    tl.to(portrait, {
      clipPath: "inset(0% 0 0 0)",
      duration: staggerDuration * 2,
      ease: "power2.out"
    }, 3);

    // Image scales down to normal size as it reveals
    if (portraitImg) {
      tl.to(portraitImg, {
        scale: 1,
        duration: staggerDuration * 2,
        ease: "power2.out"
      }, 3);
    }

    tl.to(identityName, {
      opacity: 1,
      y: 0,
      duration: staggerDuration,
      ease: "power3.out"
    }, 3.5)
      .to(identityRole, {
        opacity: 1,
        y: 0,
        duration: staggerDuration,
        ease: "power3.out"
      }, 4)
      .to(identityTagline, {
        opacity: 1,
        y: 0,
        duration: staggerDuration,
        ease: "power3.out"
      }, 4.5);

    // Pad end of animation so there's a short pause before next section
    tl.to({}, { duration: 0.5 });

  });

  return mm;
}
