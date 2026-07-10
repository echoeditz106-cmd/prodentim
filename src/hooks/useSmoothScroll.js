import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function useSmoothScroll() {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      ScrollTrigger.refresh();
      return undefined;
    }

    const lenis = new Lenis({
  duration: 0.9,
  smoothWheel: true,
  syncTouch: false,
  wheelMultiplier: 0.9,
  touchMultiplier: 1,
  lerp: 0.12,
  anchors: {
    offset: -80,
    duration: 1,
  },
});

    const handleScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on("scroll", handleScroll);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    // gsap.ticker.lagSmoothing(0);

    window.__PRODENTIM_LENIS__ = lenis;

    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      lenis.off("scroll", handleScroll);
      lenis.destroy();
      gsap.ticker.remove(updateLenis);

      delete window.__PRODENTIM_LENIS__;
    };
  }, [prefersReducedMotion]);
}